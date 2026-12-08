import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';

const formats: Record<string,string> = { '.mp3':'audio/mpeg', '.m4a':'audio/mp4', '.mp4':'audio/mp4', '.wav':'audio/wav', '.ogg':'audio/ogg', '.opus':'audio/ogg', '.flac':'audio/flac', '.aac':'audio/aac', '.webm':'audio/webm', '.aiff':'audio/aiff' };
const header = '| Nr. | Titel | Länge | Datei | Klang | Code |\n|---|---|---|---|---|---|';
const separator = /^\|\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)+\|[ \t]*$/m;
const fileType = (name:string) => formats[extname(name).toLowerCase()];
const validFile = (name:string) => !!name && basename(name)===name && !/[\\|`\r\n]/.test(name) && !name.startsWith('.') && !!fileType(name);
const titleFromFile = (name:string) => name.replace(/^[a-f0-9]{12}-/, '').replace(/\.[^.]+$/, '').replace(/[-_]+/g,' ').replace(/^./, c=>c.toUpperCase());
const problem = (status:number, message:string) => Object.assign(new Error(message), { status });
type Row = { file:string; title:string; length:string; raw:string };
function catalog(dir:string) {
  const path = join(dir,'playlist.md');
  if (existsSync(path) && !lstatSync(path).isFile()) throw problem(409,'Ungültige Playlist-Datei.');
  const source = existsSync(path) ? readFileSync(path,'utf8') : '# Playlist\n\n'+header+'\n';
  const sep = separator.exec(source);
  if (!sep) throw problem(409,'Die Titeltabelle in playlist.md fehlt.');
  const start = sep.index + sep[0].length;
  const block = source.slice(start).match(/^(?:\r?\n\|[^\n]*)*/)?.[0] ?? '';
  const rows: Row[] = block.trim().split(/\r?\n/).filter(Boolean).map(raw=>{
    const cells=raw.trim().split('|').slice(1,-1).map(s=>s.trim());
    const file=cells[3]?.replace(/^`|`$/g,'') ?? '';
    if (!validFile(file) || !/^\d+$/.test(cells[0])) throw problem(409,'Unbekanntes Format in der Titeltabelle.');
    return { file, title:cells[1].replace(/^\*\*|\*\*$/g,''), length:cells[2], raw };
  });
  const library = existsSync(dir) ? readdirSync(dir,{withFileTypes:true}).filter(e=>e.isFile() && validFile(e.name)).map(e=>e.name).sort() : [];
  function save() {
    mkdirSync(dir,{recursive:true});
    const table=rows.map((r,i)=>'\n'+r.raw.replace(/^\|\s*\d+\s*\|/, '| '+(i+1)+' |')).join('');
    const tmp=join(dir,'.playlist-'+randomUUID()+'.tmp');
    writeFileSync(tmp,source.slice(0,start)+table+source.slice(start+block.length));
    renameSync(tmp,path);
  }
  return { rows,library,save };
}
async function payload(req:IncomingMessage,max:number) {
  const parts:Buffer[]=[]; let size=0;
  for await (const chunk of req) {
    size+=chunk.length;
    if (size>max) throw problem(413,'Datei zu groß.');
    parts.push(chunk);
  }
  return Buffer.concat(parts);
}
export async function playlistApi(req:IncomingMessage,res:ServerResponse,url:URL,dir:string) {
  const json=(status:number,obj:unknown)=>{res.writeHead(status,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify(obj));};
  try {
    if(url.pathname==='/api/playlist/media' && (req.method==='GET'||req.method==='HEAD')) {
      const file=url.searchParams.get('file') ?? '';
      if(!validFile(file)) throw problem(400,'Ungültige Audiodatei.');
      const path=join(dir,file);
      if(!existsSync(path)||!lstatSync(path).isFile()) throw problem(404,'Aufnahme fehlt.');
      const size=lstatSync(path).size;
      let start=0,end=size-1;
      const range=req.headers.range;
      if(range) {
        const match=/^bytes=(\d*)-(\d*)$/.exec(range);
        if(match && (match[1]||match[2])) {
          start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
          end=match[1]&&match[2]?Math.min(end,Number(match[2])):end;
        } else start=size;
        if(start>end||start>=size) {res.writeHead(416,{'content-range':'bytes */'+size});res.end();return;}
        res.setHeader('content-range',`bytes ${start}-${end}/${size}`);
      }
      res.writeHead(range?206:200,{'content-type':fileType(file),'content-length':Math.max(0,end-start+1),'accept-ranges':'bytes','x-content-type-options':'nosniff'});
      if(req.method==='HEAD'||!size) {res.end();return;}
      const stream=createReadStream(path,{start,end});
      stream.on('error',()=>res.destroy()); res.on('close',()=>stream.destroy()); stream.pipe(res);return;
    }
    if(url.pathname!=='/api/playlist') throw problem(404,'Unbekannter Pfad.');
    if(req.method==='GET') {
      const {rows,library}=catalog(dir);
      return json(200,{tracks:rows.map(({file,title,length})=>({file,title,length})),available:library.filter(f=>!rows.some(r=>r.file===f)).map(file=>({file,title:titleFromFile(file)}))});
    }
    if(req.method!=='POST') throw problem(405,'Methode nicht erlaubt.');
    if(req.headers.origin!=='http://'+req.headers.host) throw problem(403,'Nur lokal in Mind verfügbar.');
    const upload=url.searchParams.get('upload');
    let action:string,file:string,title:string|undefined;
    if(upload!==null) {
      if(!fileType(upload)||basename(upload)!==upload) throw problem(400,'Audioformat wird nicht unterstützt.');
      const data=await payload(req,256*1024*1024);
      if(!data.length) throw problem(400,'Leere Audiodatei.');
      title=upload.slice(0,-extname(upload).length).replace(/[|\r\n`*]/g,' ').trim()||'Audio';
      const clean=title.replace(/[^\p{L}\p{N} _.-]/gu,'_').slice(0,100);
      file=createHash('sha256').update(data).digest('hex').slice(0,12)+'-'+clean+extname(upload).toLowerCase();
      mkdirSync(dir,{recursive:true});
      const dest=join(dir,file);
      if(!existsSync(dest)) writeFileSync(dest,data,{flag:'wx'});
      action='add';
    } else {
      const input=JSON.parse((await payload(req,8192)).toString());
      action=input.action; file=input.file;
    }
    if(typeof file!=='string'||!validFile(file)) throw problem(400,'Ungültiger Titel.');
    const {rows,library,save}=catalog(dir);
    const i=rows.findIndex(r=>r.file===file);
    if(action==='add') {
      if(!library.includes(file)) throw problem(404,'Aufnahme fehlt.');
      if(i<0){title??=titleFromFile(file);rows.push({file,title,length:'',raw:'| 0 | **'+title+'** |  | `'+file+'` |  |  |'});}
    } else if(action==='remove') {
      if(i>=0) rows.splice(i,1);
    } else if(action==='up'||action==='down') {
      if(i<0) throw problem(409,'Der Titel wurde bereits entfernt.');
      const j=i+(action==='up'?-1:1);
      if(j>=0 && j<rows.length) [rows[i],rows[j]]=[rows[j],rows[i]];
    } else throw problem(400,'Unbekannte Aktion.');
    save();json(200,{ok:true});
  } catch(e) {const err=e as Error & {status?:number};json(err.status??500,{error:err.status?err.message:'Playlist konnte nicht verarbeitet werden.'});}
}
