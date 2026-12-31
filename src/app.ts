import {Component,computed,signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MapComponent} from './map';
import {ArtComponent,illustrationFor} from './art';
import {ApiList,RecordData,Section,sections,getJson,displayName,imageUrl,safeUrl,recordId,readStore,saveStore} from './api';
import {activateTranslation,translationState,translationNotice,localize,localizeKey,localizeName,displayValue,originalFilter} from './localization';

type Saved={section:string;item:RecordData};
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule,MapComponent,ArtComponent],templateUrl:'./app.html'})
export class AppComponent {
 illustrationFor=illustrationFor; sections=sections; groups=['Exploración','Enciclopedia','Personalización','Multimedia'];
 view=signal('home'); status=signal<RecordData|null>(null); statusError=signal('');
 current=computed(()=>sections.find(s=>s.id===this.view()));
 items=signal<RecordData[]>([]); total=signal(0); offset=signal(0); limit=24;
 busy=signal(false); error=signal(''); query=''; sort=''; filter=''; direction=''; request=0;
 detail=signal<Saved|null>(null); detailBusy=signal(false); detailError=signal(''); detailRequest=0;
 favourites=signal<Saved[]>(readStore('favourites',[])); completed=signal<string[]>(readStore('completed',[]));
 compare=signal<Saved[]>(readStore('compare',[])); compareNote=signal(''); menu=signal(false);
 translationState=translationState; translationNotice=translationNotice; activateTranslation=activateTranslation;
 displayName(r:RecordData,section?:string){return localizeName(displayName(r),section)}
 imageUrl=imageUrl; safeUrl=safeUrl;
 labels:Record<string,string>={price:'Precio',top_speed_mph:'Velocidad (mph)',top_speed_kmh:'Velocidad (km/h)',accel_0_60_s:'0–60 mph (s)',rating:'Puntuación',damage:'Daño en juego',range_m:'Alcance (m)',class:'Clase',make:'Fabricante',type:'Tipo',category:'Categoría',area:'Zona',kind:'Tipo',role:'Rol',value:'Valor',description:'Descripción',published_at:'Publicado',name:'Nombre',full_name:'Nombre completo',performance:'Rendimiento',handling:'Manejo',prices:'Precios',ratings:'Puntuaciones'};
 constructor(){void this.loadStatus();const hash=location.hash.slice(1);if(hash&&['home','map','saved','compare',...sections.map(s=>s.id)].includes(hash))this.go(hash);}
 async loadStatus(){try{const r=await getJson('vice/status');this.status.set(r.data);this.statusError.set('')}catch(e){this.statusError.set(this.message(e))}}
 message(e:unknown){return e instanceof Error?localize(e.message):'Error inesperado'}
 go(id:string){this.view.set(id);location.hash=id;this.menu.set(false);this.closeDetail();this.query='';this.sort='';this.filter='';this.direction='';this.offset.set(0);this.items.set([]);this.total.set(0);this.error.set('');this.request++;this.busy.set(false);if(this.current())void this.load();window.scrollTo({top:0,behavior:'smooth'});}
 async load(){const section=this.current();if(!section)return;const req=++this.request;this.busy.set(true);this.error.set('');
 const p=new URLSearchParams({limit:String(this.limit),offset:String(this.offset())});
 if(this.query.trim()&&!['news','gangs'].includes(section.id))p.set('q',this.query.trim());
 if(this.sort)p.set('sort',this.direction+this.sort);
 if(section.filter&&this.filter.trim())p.set(section.filter,originalFilter(this.filter));
 try{const res=await getJson<ApiList>('vice/'+section.id+'?'+p);if(req!==this.request)return;if(!Array.isArray(res.data))throw new Error('Respuesta inesperada de vice.city');this.items.set(res.data);this.total.set(res.meta?.total??res.data.length);}
 catch(e){if(req===this.request){this.error.set(this.message(e));this.items.set([]);this.total.set(0);}}finally{if(req===this.request)this.busy.set(false)}
 }
 search(){this.offset.set(0);void this.load();}
 page(delta:number){this.offset.set(Math.max(0,this.offset()+delta*this.limit));void this.load();}
 sectionName(id:string){return sections.find(s=>s.id===id)?.label||id}
 symbol(id:string){return sections.find(s=>s.id===id)?.icon||'✦'}
 saved(section:string,r:RecordData){return this.favourites().some(x=>recordId(x.section,x.item)===recordId(section,r))}
 done(section:string,r:RecordData){return this.completed().includes(recordId(section,r))}
 toggleSave(section:string,item:RecordData){const key=recordId(section,item);const next=this.saved(section,item)?this.favourites().filter(x=>recordId(x.section,x.item)!==key):[...this.favourites(),{section,item}];this.favourites.set(next);saveStore('favourites',next);}
 toggleDone(section:string,item:RecordData){const key=recordId(section,item);const next=this.done(section,item)?this.completed().filter(x=>x!==key):[...this.completed(),key];this.completed.set(next);saveStore('completed',next);}
 comparing(item:RecordData){return this.compare().some(x=>recordId('vehicles',x.item)===recordId('vehicles',item))}
 toggleCompare(item:RecordData){let next=this.compare();this.compareNote.set('');if(this.comparing(item))next=next.filter(x=>recordId('vehicles',x.item)!==recordId('vehicles',item));else if(next.length>=3){this.compareNote.set('Puedes comparar hasta tres vehículos.');return}else next=[...next,{section:'vehicles',item}];this.compare.set(next);saveStore('compare',next);}
 async open(section:string,item:RecordData){const req=++this.detailRequest;this.detail.set({section,item});this.detailError.set('');this.detailBusy.set(false);if(!sections.find(s=>s.id===section)?.detail||!item['slug'])return;this.detailBusy.set(true);try{const res=await getJson('vice/'+section+'/'+encodeURIComponent(item['slug']));if(req===this.detailRequest)this.detail.set({section,item:{...item,...res.data}})}catch(e){if(req===this.detailRequest)this.detailError.set(this.message(e))}finally{if(req===this.detailRequest)this.detailBusy.set(false)}}
 closeDetail(){this.detailRequest++;this.detail.set(null);this.detailBusy.set(false);}
 label(key:string){return this.labels[key]||localizeKey(key)}
 visibleFields(item:RecordData){return Object.entries(item).filter(([k,v])=>!['slug','name','full_name','url','image','photo','portrait','logo','images'].includes(k)&&v!==null&&v!==undefined&&v!=='');}
 summary(item:RecordData){return Object.entries(item).filter(([k,v])=>['make','class','type','category','area','kind','role','price','top_speed_mph','accel_0_60_s','rating'].includes(k)&&v!==null&&['string','number'].includes(typeof v)).slice(0,4);}
 value(v:any){return displayValue(v)}
 isObject(v:any){return typeof v==='object'&&v!==null}
 count(id:string){return this.status()?.['counts']?.[id]??'—'}
}
