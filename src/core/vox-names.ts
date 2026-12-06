// Display vocabulary, separate from UI language and internal API/function names.
export type VoxChoice = 'census'|'edictum'|'legatio';
export type VoxVocabulary = 'latin'|'public';
const KEY='mind-vox-vocabulary';
const labels={latin:{census:'Census',edictum:'Edictum',legatio:'Legatio'},public:{census:'Thinking',edictum:'Acting',legatio:'Finding'}} as const;
export function voxVocabulary():VoxVocabulary{
  try{return localStorage.getItem(KEY)==='public'?'public':'latin';}catch{return 'latin';}
}
export function setVoxVocabulary(value:VoxVocabulary){try{localStorage.setItem(KEY,value);}catch{}}
export function voxName(choice:VoxChoice, vocabulary=voxVocabulary()){return labels[vocabulary][choice];}
export function voxText(text:string,vocabulary=voxVocabulary()):string{
  if(vocabulary==='latin')return text.replace(/Census · Denken/g,'Census').replace(/Edictum · Handeln/g,'Edictum').replace(/Legatio · Finden/g,'Legatio');
  return voxText(text,'latin').replace(/Census|Edictum|Legatio/g,word=>({Census:'Thinking',Edictum:'Acting',Legatio:'Finding'} as Record<string,string>)[word]??word);
}
