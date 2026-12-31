import {Component,computed,input,signal} from '@angular/core';
import {RecordData,displayName,sections} from './api';

const illustrations:Record<string,string>={
 home:'ciudad',vehicles:'vehiculos',makes:'vehiculos',weapons:'equipamiento',missions:'calles',places:'costa',
 characters:'personajes',gangs:'calles',animals:'fauna',items:'colecciones',clothing:'ropa',outfits:'ropa',
 radio:'radio',collectibles:'colecciones',collections:'colecciones','where-to-find':'mapa',regions:'costa',
 streets:'calles',interiors:'propiedades',properties:'propiedades',shops:'tiendas',stores:'tiendas',
 tattoos:'peluqueria',hair:'peluqueria',brands:'tiendas',podcasts:'podcast',news:'noticias',map:'mapa'
};
export function illustrationFor(section:string):string{
 return 'assets/illustrations/'+(illustrations[section]||'ciudad')+'.jpg';
}
export function markerArt(category:string):string{
 const value=category.toLowerCase().replace(/[_-]/g,' ');
 if(/vehicle|car |car$|boat|motorcycle|bicycle|aircraft|race|helicopter|parking/.test(value))return 'vehicles';
 if(/animal|fish|bird|wildlife|alligator|shark/.test(value))return 'animals';
 if(/collect|card|flamingo|treasure|package|souvenir|coin/.test(value))return 'collectibles';
 if(/weapon|ammo|gun|rifle/.test(value))return 'weapons';
 if(/tattoo|barber|hair/.test(value))return 'hair';
 if(/clothing|fashion|outfit/.test(value))return 'clothing';
 if(/shop|store|restaurant|bar |hotel|business|mall/.test(value))return 'shops';
 if(/house|property|garage|interior|apartment/.test(value))return 'properties';
 if(/radio|podcast/.test(value))return 'radio';
 if(/street|jump|atm|mission|robbery/.test(value))return 'streets';
 if(/beach|water|island|bridge|park|region/.test(value))return 'places';
 return 'map';
}
// Admitimos las formas documentadas y variantes de imagen que entregan los proveedores.
// No se usa un campo url general como imagen: puede ser un enlace a una ficha.
export function candidateImages(item:RecordData|null):string[]{
 if(!item)return [];
 const found=new Set<string>();
 const keys=['image','images','image_url','imageUrl','photo','photos','picture','pictures','portrait','logo','thumbnail','thumb','render','renders','cover','cover_image','artwork','default','src','url','front','configurations','variants','colours','colors','colours_images','color_images','media'];
 function add(value:any,depth=0){
  if(found.size>=12||!value||depth>5)return;
  if(typeof value==='string'){
   const raw=value.trim();
   if(!raw||(!/^https?:\/\//i.test(raw)&&!/^\/[^/]/.test(raw)))return;
   try{const u=new URL(raw,'https://vice.city');if(u.protocol==='https:')found.add(u.href);}catch{}
   return;
  }
  if(Array.isArray(value)){for(const entry of value.slice(0,20))add(entry,depth+1);return;}
  if(typeof value==='object')for(const key of keys)if(Object.hasOwn(value,key))add(value[key],depth+1);
 }
 for(const key of keys.filter(k=>!['url','default','src','front'].includes(k)))if(Object.hasOwn(item,key))add(item[key]);
 return [...found];
}
@Component({
 selector:'app-art',
 standalone:true,
 template:`<div class="art-frame">
 @if(primary();as url){<img class="art-real" [src]="url" [alt]="alt()" [attr.loading]="priority()?'eager':'lazy'" decoding="async" (error)="failed(url)">}
 @else {<img class="art-illustration" [src]="fallback()" [alt]="decorative()?'':illustrationAlt()" [attr.loading]="priority()?'eager':'lazy'" decoding="async">
 @if(!decorative()){<span class="art-badge">Imagen ilustrativa</span>}}
 </div>`,
 host:{class:'art-host'}
})
export class ArtComponent{
 section=input.required<string>();
 item=input<RecordData|null>(null);
 label=input('');
 decorative=input(false);
 priority=input(false);
 failedUrls=signal<string[]>([]);
 primary=computed(()=>candidateImages(this.item()).find(x=>!this.failedUrls().includes(x))||'');
 fallback=computed(()=>illustrationFor(this.section()));
 sectionLabel=computed(()=>sections.find(s=>s.id===this.section())?.label||(this.section()==='map'?'Mapa':'Leonida'));
 alt=computed(()=>this.decorative()?'':this.label()||(this.item()?displayName(this.item()!):this.sectionLabel()));
 illustrationAlt=computed(()=> 'Imagen de ambientación para '+this.sectionLabel()+'. No representa un elemento exacto del juego.');
 failed(url:string){if(!this.failedUrls().includes(url))this.failedUrls.update(v=>[...v,url]);}
}
