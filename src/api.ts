export type RecordData = Record<string, any>;
export interface ApiList {data:RecordData[];meta?:{total:number;offset:number;limit:number;next:string|null}}
export interface Section {id:string;label:string;icon:string;group:string;detail?:boolean;sort?:string[];filter?:string;}
export const sections:Section[]=[
 {id:'vehicles',label:'Vehículos',icon:'◈',group:'Enciclopedia',detail:true,sort:['name','top_speed','accel_0_60','price','rating'],filter:'class'},
 {id:'weapons',label:'Armas',icon:'⌖',group:'Enciclopedia',detail:true,sort:['name','damage','range','price'],filter:'class'},
 {id:'missions',label:'Misiones y actividades',icon:'⚑',group:'Exploración',filter:'type'},
 {id:'places',label:'Lugares',icon:'◎',group:'Exploración',detail:true,sort:['name','area'],filter:'category'},
 {id:'characters',label:'Personajes',icon:'♟',group:'Enciclopedia',detail:true,filter:'role'},
 {id:'animals',label:'Animales',icon:'✳',group:'Enciclopedia',detail:true,sort:['name','value'],filter:'kind'},
 {id:'items',label:'Objetos',icon:'◫',group:'Personalización',detail:true,sort:['name','price','sell_value'],filter:'kind'},
 {id:'clothing',label:'Ropa',icon:'◇',group:'Personalización',sort:['name','price'],filter:'category'},
 {id:'radio',label:'Radio',icon:'♫',group:'Multimedia',detail:true},
 {id:'collectibles',label:'Coleccionables',icon:'✦',group:'Exploración',detail:true},
 {id:'collections',label:'Colecciones',icon:'▤',group:'Exploración',detail:true,filter:'group'},
 {id:'where-to-find',label:'Dónde encontrar',icon:'⌕',group:'Exploración',detail:true,filter:'kind'},
 {id:'regions',label:'Regiones',icon:'◉',group:'Exploración',filter:'kind'},
 {id:'streets',label:'Calles',icon:'↗',group:'Exploración',detail:true,sort:['name','length']},
 {id:'interiors',label:'Interiores',icon:'▣',group:'Exploración',detail:true,filter:'place'},
 {id:'properties',label:'Propiedades',icon:'⌂',group:'Exploración',sort:['name','price'],filter:'kind'},
 {id:'makes',label:'Fabricantes',icon:'◈',group:'Enciclopedia',sort:['name','vehicles']},
 {id:'gangs',label:'Bandas',icon:'♟',group:'Enciclopedia'},
 {id:'shops',label:'Tiendas',icon:'▧',group:'Personalización',detail:true,filter:'kind'},
 {id:'outfits',label:'Conjuntos',icon:'◇',group:'Personalización',filter:'character'},
 {id:'tattoos',label:'Tatuajes',icon:'✴',group:'Personalización',sort:['name','price'],filter:'style'},
 {id:'hair',label:'Peluquería',icon:'✂',group:'Personalización',filter:'type'},
 {id:'stores',label:'Tiendas de ropa',icon:'▤',group:'Personalización'},
 {id:'brands',label:'Marcas',icon:'◈',group:'Enciclopedia',filter:'group'},
 {id:'podcasts',label:'Podcasts',icon:'◌',group:'Multimedia'},
 {id:'news',label:'Noticias',icon:'▤',group:'Multimedia'}
];
export async function getJson<T=any>(path:string):Promise<T>{
 const res=await fetch('/api/'+path,{signal:AbortSignal.timeout(35000)});
 const json=await res.json();
 if(!res.ok)throw new Error(json?.error?.message||('Error '+res.status));
 return json;
}
export function displayName(r:RecordData){return String(r['full_name']||r['name']||r['title']||r['slug']||'Sin nombre')}
export function imageUrl(r:RecordData):string{
 const value=r['image']||r['portrait']||r['logo']||r['photo']||r['images']?.default;
 return safeUrl(typeof value==='string'?value:'');
}
export function safeUrl(value:any):string{try{const u=new URL(String(value),'https://vice.city'); return u.protocol==='https:'&&value?u.href:''}catch{return ''}}
export function recordId(section:string,r:RecordData){return section+':'+String(r['slug']??r['id']??displayName(r))}
export function readStore<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem('leonida:'+key)||'null')??fallback}catch{return fallback}}
export function saveStore(key:string,value:unknown){try{localStorage.setItem('leonida:'+key,JSON.stringify(value))}catch{}}
