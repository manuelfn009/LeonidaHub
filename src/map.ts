import {AfterViewInit,Component,ElementRef,OnDestroy,ViewChild,computed,signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import * as L from 'leaflet';
import {getJson,readStore,saveStore} from './api';
import {localize} from './localization';
import {ArtComponent,markerArt} from './art';

interface Marker {id:string;name:string;category:string;group:string;x:number;y:number;z?:number;collectible:boolean;note:string}
function finite(v:any):number|undefined{if(v===null||v===undefined||v==='')return undefined;const n=Number(v);return Number.isFinite(n)?n:undefined}
export function normalizeMarkers(payload:any):Marker[]{
 const results:Marker[]=[];const seen=new Set<string>();
 const visit=(v:any,key='',depth=0)=>{
 if(!v||typeof v!=='object'||depth>6)return;
 if(Array.isArray(v)){v.forEach((m,i)=>visit(m,key+'/'+i,depth+1));return}
 const p=v.position??v.coordinates??v.coords??v;
 let x=finite(p.x??v.x),y=finite(p.y??v.y);
 const geo=v.lnglat??v.lngLat??v.geometry?.coordinates;
 if(x===undefined||y===undefined){
 const lng=finite(v.lng??v.lon??geo?.lng??geo?.[0]),lat=finite(v.lat??geo?.lat??geo?.[1]);
 if(lng!==undefined&&lat!==undefined&&Math.abs(lat)<85.1){const u=(lng+180)/360;const vv=(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2;x=(256*u-127)*24576-15872;y=13312-(256*vv-127)*24576;}
 }
 if(x!==undefined&&y!==undefined){
 const id=String(v.key??v.id??key);if(seen.has(id))return;seen.add(id);
 results.push({id,name:String(v.name_en??v.name?.en??v.name??v.title??v.label??v.category??id),category:String(v.category?.name??v.category??'Sin categoría'),group:String(v.group??''),x,y,z:finite(p.z??v.z),collectible:v.collectible===true||v.collectible===1||v.is_collectible===true,note:String(v.note??v.notes??'')});return;
 }
 for(const [k,val] of Object.entries(v))if(typeof val==='object')visit(val,key+'/'+k,depth+1);
 };
 visit(payload);return results;
}
@Component({selector:'app-map',standalone:true,imports:[FormsModule,ArtComponent],templateUrl:'./map.html'})
export class MapComponent implements AfterViewInit,OnDestroy {
 @ViewChild('mapHost',{static:true}) host!:ElementRef<HTMLDivElement>;
 markers=signal<Marker[]>([]); category=signal(''); query=signal(''); onlyCollectibles=signal(false); hideVisited=signal(false);
 visited=signal<string[]>(readStore('mapVisited',[])); route=signal<Marker[]>(readStore('route',[]));
 selected=signal<Marker|null>(null); loading=signal(true); error=signal(''); baseNotice=signal(''); version=signal('');
 markerArt=markerArt;
 categoryLabel(value:string){return localize(value)}
 markerName(value:string){return localize(value)}
 text(value:string){return localize(value)}
 categories=computed(()=>[...new Set(this.markers().map(m=>m.category))].sort((a,b)=>this.categoryLabel(a).localeCompare(this.categoryLabel(b),'es')));
 filtered=computed(()=>{
  const q=this.query().toLocaleLowerCase('es').trim(),c=this.category(),only=this.onlyCollectibles(),hide=this.hideVisited(),done=new Set(this.visited());
  const normalize=(text:string)=>text.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const search=normalize(q);
  const localizedCategories=new Map<string,string>();
  return this.markers().filter(m=>{
   if(c&&m.category!==c||only&&!m.collectible||hide&&done.has(m.id))return false;
   if(!search)return true;
   if(!localizedCategories.has(m.category))localizedCategories.set(m.category,localize(m.category,false));
   return normalize([m.name,m.category,m.group,localizedCategories.get(m.category),localize(m.name,false)].join(' ')).includes(search);
  });
 });
 routeDistance=computed(()=>this.route().reduce((sum,m,i,all)=>i?sum+Math.hypot(m.x-all[i-1].x,m.y-all[i-1].y):sum,0));
 map?:L.Map; points?:L.LayerGroup; routeLayer?:L.LayerGroup; renderer?:L.Canvas; destroyed=false; maxDraw=1800; shown=signal(0);
 async ngAfterViewInit(){await this.load()}
 ngOnDestroy(){this.destroyed=true;this.map?.remove()}
 async load(){
 this.loading.set(true);this.error.set('');this.baseNotice.set('');this.map?.remove();this.map=undefined;
 const [base,markers,index]=await Promise.allSettled([getJson('vice/map'),getJson('map/markers'),getJson('map/open')]);if(this.destroyed)return;
 if(index.status==='fulfilled')this.version.set(String(index.value?.version??index.value?.data_version??index.value?.data?.version??''));
 if(markers.status==='fulfilled'){const result=normalizeMarkers(markers.value);this.markers.set(result);if(!result.length)this.error.set('No se encontraron coordenadas en la respuesta de gta6.gg.');}
 else {this.markers.set([]);this.error.set('No se pudieron cargar los marcadores de gta6.gg. '+(markers.reason?.message??''));}
 let crs=L.CRS.Simple, minZoom=-7,maxZoom=4;let m:any=base.status==='fulfilled'?base.value?.data:null;
 const b=m?.bounds,t=m?.tiles;
 if(b&&t&&[b.west,b.north,b.east,b.south,t.max_zoom,t.tile_size].every(v=>Number.isFinite(Number(v)))&&typeof t.url==='string'&&t.url.startsWith('https://')){
 const max=Number(t.max_zoom);maxZoom=max;minZoom=0;
 crs=Object.assign(Object.create(L.CRS.Simple),{transformation:new L.Transformation(1,-Number(b.west),-1,Number(b.north)),scale:(z:number)=>2**(z-max),zoom:(s:number)=>Math.log2(s)+max});
 }else{m=null;this.baseNotice.set('Mapa base no disponible. Se muestran coordenadas de juego sobre una cuadrícula, sin calles.');}
 this.map=L.map(this.host.nativeElement,{crs,minZoom,maxZoom,zoomControl:true,preferCanvas:true,attributionControl:true});
 this.map.attributionControl.setPrefix(false);
 this.map.attributionControl.addAttribution('<a href="https://gta6.gg/apis/">gta6.gg · CC BY 4.0</a>');
 this.renderer=L.canvas({padding:0.3});this.points=L.layerGroup().addTo(this.map);this.routeLayer=L.layerGroup().addTo(this.map);
 if(m){const bounds=L.latLngBounds([+b.south,+b.west],[+b.north,+b.east]);this.host.nativeElement.style.background=m.sea_colour||'#15283e';L.tileLayer(t.url,{tileSize:+t.tile_size,noWrap:true,bounds, minZoom:0,maxZoom,attribution:'<a href="https://vice.city">Data from vice.city</a>'}).on('tileerror',()=>this.baseNotice.set('Algunas teselas no se han podido cargar. Los marcadores siguen accesibles.')).addTo(this.map);this.map.fitBounds(bounds);}
 else if(this.markers().length){const bounds=L.latLngBounds(this.markers().map(p=>L.latLng(p.y,p.x)));this.map.fitBounds(bounds.pad(.05),{maxZoom:0});}
 else this.map.setView([0,0],-2);
 this.map.on('moveend',()=>this.draw());this.draw();this.drawRoute();this.loading.set(false);
 setTimeout(()=>{if(!this.destroyed)this.map?.invalidateSize()},100);
 }
 update(){this.draw()}
 draw(){if(!this.map||!this.points)return;this.points.clearLayers();const bounds=this.map.getBounds();const list=this.filtered().filter(p=>bounds.contains([p.y,p.x])).slice(0,this.maxDraw);const done=new Set(this.visited());this.shown.set(list.length);
 for(const p of list){const colour=done.has(p.id)?'#7de9c2':p.collectible?'#ffbf72':'#fa70af';L.circleMarker([p.y,p.x],{radius:5,weight:1,color:'#121525',fillColor:colour,fillOpacity:.9,renderer:this.renderer}).on('click',()=>this.selected.set(p)).addTo(this.points)}
 }
 focus(p:Marker){this.selected.set(p);if(this.map)this.map.setView([p.y,p.x],Math.min(this.map.getMaxZoom(),Math.max(this.map.getZoom(),this.map.getMaxZoom()-2)));}
 toggleVisited(p:Marker){const next=this.visited().includes(p.id)?this.visited().filter(x=>x!==p.id):[...this.visited(),p.id];this.visited.set(next);saveStore('mapVisited',next);this.draw()}
 addRoute(p:Marker){if(!this.route().some(x=>x.id===p.id)){this.route.set([...this.route(),p]);this.persistRoute()}}
 removeRoute(id:string){this.route.set(this.route().filter(p=>p.id!==id));this.persistRoute()}
 moveRoute(i:number,delta:number){const a=[...this.route()],j=i+delta;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];this.route.set(a);this.persistRoute()}
 clearRoute(){this.route.set([]);this.persistRoute()}
 persistRoute(){saveStore('route',this.route());this.drawRoute()}
 drawRoute(){if(!this.routeLayer)return;this.routeLayer.clearLayers();const r=this.route();if(r.length>1)L.polyline(r.map(p=>[p.y,p.x]),{color:'#70f3d9',weight:3,dashArray:'8 8'}).addTo(this.routeLayer);
 r.forEach((p,i)=>{const icon=L.divIcon({className:'route-pin',html:String(i+1),iconSize:[24,24]});L.marker([p.y,p.x],{icon}).on('click',()=>this.selected.set(p)).addTo(this.routeLayer!)})}
}
