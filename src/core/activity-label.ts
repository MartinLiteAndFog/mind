// Display only human-readable, factual activity categories; raw tool logs stay in diagnostics.
export function activityLabel(raw:string|undefined, lang:'de'|'en'='de'):string{
  const t=(de:string,en:string)=>lang==='en'?en:de;
  const s=(raw??'').replace(/^\[[^\]]+\]\s*/,'').trim();
  if(!s)return t('Arbeitet …','Working …');
  if(/^(?:denkt nach|thinking)/i.test(s))return t('Denkt nach …','Thinking …');
  if(/^(?:liest|reads|read_file|read\b)/i.test(s))return t('Liest Unterlagen …','Reading documents …');
  if(/^(?:schreibt|bearbeitet|writes|edits|write_file|edit_file)/i.test(s))return t('Bearbeitet Dateien …','Editing files …');
  if(/^(?:sucht dateien|durchsucht|finds files|searches for|glob\b|grep\b|list_files)/i.test(s))return t('Sucht Informationen …','Finding information …');
  if(/^(?:websearch|webfetch|web_search|web_fetch|search_web|fetch_url)/i.test(s))return t('Recherchiert …','Researching …');
  if(/^\$|^bash\b|^command\b|^exec\b/i.test(s))return t('Führt einen Arbeitsschritt aus …','Carrying out a task …');
  return t('Arbeitet …','Working …');
}
export function activityPrompt(raw:string|undefined):string{
  return (raw??'').replace(/\n\[(?:Gesprächsmodus|Gesprächsstil):[^\]]*\]\s*$/,'').trim();
}
