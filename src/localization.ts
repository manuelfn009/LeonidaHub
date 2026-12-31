import {signal} from '@angular/core';

// Las claves de API nunca se modifican. Este módulo solo traduce su representación.
const glossary:Record<string,string>={
 'name':'Nombre','full name':'Nombre completo','title':'Título','description':'Descripción','excerpt':'Resumen','summary':'Resumen','note':'Nota','notes':'Notas','slug':'Identificador','id':'Identificador','url':'Enlace','image':'Imagen','photo':'Foto','portrait':'Retrato','logo':'Logotipo','category':'Categoría','class':'Clase','class name':'Clase','type':'Tipo','kind':'Tipo','group':'Grupo','family':'Familia','make':'Fabricante','model':'Modelo','brand':'Marca','role':'Rol','area':'Zona','region':'Región','position':'Posición','coordinates':'Coordenadas','price':'Precio','prices':'Precios','buy':'Compra','sell':'Venta','sell value':'Valor de venta','sell min':'Venta mínima','sell max':'Venta máxima','rating':'Puntuación','ratings':'Puntuaciones','value':'Valor','performance':'Rendimiento','handling':'Manejo','top speed':'Velocidad máxima','top speed mph':'Velocidad máxima (mph)','top speed kmh':'Velocidad máxima (km/h)','accel 0 60':'Aceleración 0–60','accel 0 60 s':'Aceleración 0–60 mph (s)','accel 0 20 s':'Aceleración 0–20 mph (s)','braking 60 0 m':'Frenada 60–0 mph (m)','brakes':'Frenos','speed':'Velocidad','acceleration':'Aceleración','damage':'Daño','range':'Alcance','range m':'Alcance (m)','headshot range m':'Alcance de disparo a la cabeza (m)','fire rate rpm':'Cadencia (disparos/min)','bullet speed ms':'Velocidad de proyectil (m/s)','clip size':'Tamaño del cargador','magazine sizes':'Capacidad de cargadores','rounds':'Cartuchos','attachment slots':'Ranuras de accesorios','attachments':'Accesorios','magazines':'Cargadores','falloff':'Pérdida de daño','distance m':'Distancia (m)','multiplier':'Multiplicador','penetration':'Penetración','drive':'Tracción','gears':'Marchas','gear ratios':'Relaciones de cambio','mass kg':'Masa (kg)','fuel tank l':'Depósito (l)','front drive bias':'Reparto de tracción delantera','turn radius m':'Radio de giro (m)','lateral g':'Aceleración lateral (g)','take off speed mph':'Velocidad de despegue (mph)','strength':'Resistencia','offroad':'Todoterreno','overall':'Total','customisation':'Personalización','customization':'Personalización','parts':'Piezas','slot':'Ranura','liveries':'Diseños de pintura','versions':'Versiones','edition':'Edición','configurations':'Configuraciones','images':'Imágenes','default':'Predeterminado','colour':'Color','color':'Color','colors':'Colores','colours':'Colores','tags':'Etiquetas','published at':'Fecha de publicación','updated at':'Última actualización','authors':'Autores','featured':'Destacado','where to find':'Dónde encontrar','spawn spots':'Puntos de aparición','car park spaces':'Plazas de aparcamiento','traffic areas':'Zonas de tráfico','habitat':'Hábitat','members':'Miembros','allies':'Aliados','gang':'Banda','entries':'Elementos','unnamed entries':'Elementos sin nombre','vehicle':'Vehículo','animal':'Animal','weapon':'Arma','shop':'Tienda','character':'Personaje','set':'Conjunto','style':'Estilo','length':'Longitud','length m':'Longitud (m)','floors':'Plantas','rooms':'Habitaciones','episodes':'Episodios','tracks':'Canciones','track list':'Lista de canciones','artist':'Artista','album':'Álbum','year':'Año','duration':'Duración','station':'Emisora','frequency':'Frecuencia','chapter':'Capítulo','mission':'Misión','missions':'Misiones','side missions':'Misiones secundarias','reward':'Recompensa','rewards':'Recompensas','objective':'Objetivo','objectives':'Objetivos','requirements':'Requisitos','location':'Ubicación','locations':'Ubicaciones','collectible':'Coleccionable','collectibles':'Coleccionables','missable':'Se puede perder','yes':'Sí','no':'No','true':'Sí','false':'No','unknown':'Desconocido','none':'Ninguno','sin categoría':'Sin categoría',
 'vehicles':'Vehículos','cars':'Coches','car':'Coche','boats':'Embarcaciones','boat':'Embarcación','motorcycles':'Motocicletas','motorcycle':'Motocicleta','bikes':'Bicicletas y motos','bicycles':'Bicicletas','aircraft':'Aeronaves','helicopters':'Helicópteros','helicopter':'Helicóptero','planes':'Aviones','plane':'Avión','sports':'Deportivos','sports classics':'Deportivos clásicos','super':'Superdeportivos','super cars':'Superdeportivos','supercars':'Superdeportivos','muscle':'Muscle cars','muscle cars':'Coches de gran potencia','sedans':'Berlinas','sedan':'Berlina','coupes':'Cupés','coupe':'Cupé','suvs':'SUV','suv':'SUV','compacts':'Compactos','compact':'Compacto','vans':'Furgonetas','van':'Furgoneta','commercial':'Comerciales','industrial':'Industriales','utility':'Utilitarios','service':'Servicios','emergency':'Emergencias','military':'Militares','off road':'Todoterreno','open wheel':'Monoplazas','front wheel drive':'Tracción delantera','rear wheel drive':'Tracción trasera','all wheel drive':'Tracción total','four wheel drive':'Tracción a las cuatro ruedas',
 'weapons':'Armas','pistols':'Pistolas','pistol':'Pistola','handguns':'Armas cortas','rifles':'Fusiles','assault rifles':'Fusiles de asalto','shotguns':'Escopetas','shotgun':'Escopeta','smgs':'Subfusiles','machine guns':'Ametralladoras','snipers':'Francotiradores','heavy':'Armas pesadas','melee':'Cuerpo a cuerpo','throwables':'Arrojadizas','ammo':'Munición','explosives':'Explosivos',
 'story':'Historia','story missions':'Misiones principales','story mission':'Misión principal','main mission':'Misión principal','side mission':'Misión secundaria','side':'Secundaria','activities':'Actividades','activity':'Actividad','robbery':'Atraco','robberies':'Atracos','random events':'Eventos aleatorios','random event':'Evento aleatorio','strangers':'Desconocidos','strangers and freaks':'Extraños y excéntricos','races':'Carreras','race':'Carrera',
 'characters':'Personajes','protagonist':'Protagonista','supporting':'Secundario','antagonist':'Antagonista','police':'Policía','police station':'Comisaría','police stations':'Comisarías','hospital':'Hospital','hospitals':'Hospitales','fire station':'Parque de bomberos','fire stations':'Parques de bomberos','gas station':'Gasolinera','gas stations':'Gasolineras','petrol stations':'Gasolineras','car wash':'Lavado de coches','parking':'Aparcamiento','parking lot':'Aparcamiento','airport':'Aeropuerto','airports':'Aeropuertos','train station':'Estación de tren','bus stop':'Parada de autobús','bus stops':'Paradas de autobús','restaurant':'Restaurante','restaurants':'Restaurantes','bar':'Bar','bars':'Bares','nightclub':'Discoteca','nightclubs':'Discotecas','hotel':'Hotel','hotels':'Hoteles','motel':'Motel','motels':'Moteles','beach':'Playa','beaches':'Playas','park':'Parque','parks':'Parques','bridge':'Puente','bridges':'Puentes','lake':'Lago','lakes':'Lagos','river':'Río','rivers':'Ríos','landmark':'Lugar emblemático','landmarks':'Lugares emblemáticos','point of interest':'Punto de interés','points of interest':'Puntos de interés','poi':'Punto de interés','places':'Lugares','regions':'Regiones','streets':'Calles','interiors':'Interiores','interior':'Interior','properties':'Propiedades','property':'Propiedad','safehouse':'Refugio','safehouses':'Refugios','garage':'Garaje','garages':'Garajes','shops':'Tiendas','stores':'Tiendas','store':'Tienda','shopping':'Compras','clothing store':'Tienda de ropa','clothing stores':'Tiendas de ropa','weapon shop':'Armería','gun store':'Armería','tattoo shop':'Estudio de tatuajes','barber shop':'Peluquería','convenience store':'Tienda de conveniencia','supermarket':'Supermercado','liquor store':'Tienda de bebidas','pawn shop':'Casa de empeños',
 'animals':'Animales','fish':'Peces','fishing':'Pesca','birds':'Aves','mammals':'Mamíferos','reptiles':'Reptiles','insects':'Insectos','wildlife':'Fauna','alligator':'Caimán','alligators':'Caimanes','shark':'Tiburón','sharks':'Tiburones','pelts':'Pieles','pelt':'Piel','carcass':'Cadáver de animal','items':'Objetos','food':'Comida','drinks':'Bebidas','valuables':'Objetos de valor','clothing':'Ropa','outfits':'Conjuntos','tops':'Partes de arriba','shirts':'Camisas','t shirts':'Camisetas','jackets':'Chaquetas','pants':'Pantalones','trousers':'Pantalones','shorts':'Pantalones cortos','shoes':'Zapatos','boots':'Botas','hats':'Sombreros','caps':'Gorras','glasses':'Gafas','sunglasses':'Gafas de sol','accessories':'Accesorios','jewelry':'Joyería','watches':'Relojes','tattoos':'Tatuajes','hair':'Pelo','hair styles':'Peinados','hairstyles':'Peinados','facial hair':'Vello facial','cosmetics':'Cosméticos','radio':'Radio','podcasts':'Podcasts','news':'Noticias',
 'map':'Mapa','map marker':'Marcador','map markers':'Marcadores','marker':'Marcador','markers':'Marcadores','collectible cards':'Cartas coleccionables','collectible card':'Carta coleccionable','playing cards':'Cartas de juego','cocaine flamingos':'Flamencos de cocaína','cocaine flamingo':'Flamenco de cocaína','stunt jump':'Salto acrobático','stunt jumps':'Saltos acrobáticos','safe':'Caja fuerte','safes':'Cajas fuertes','vehicle spawn':'Aparición de vehículo','vehicle spawns':'Apariciones de vehículos','spawn':'Aparición','spawns':'Apariciones','atm':'Cajero automático','atms':'Cajeros automáticos','towable atm':'Cajero automático remolcable','towable atms':'Cajeros automáticos remolcables','hidden package':'Paquete oculto','hidden packages':'Paquetes ocultos','treasure':'Tesoro','treasures':'Tesoros','treasure hunt':'Búsqueda del tesoro','photo opportunity':'Oportunidad fotográfica','photo opportunities':'Oportunidades fotográficas','graffiti':'Grafitis','billboard':'Valla publicitaria','billboards':'Vallas publicitarias','easter egg':'Referencia oculta','easter eggs':'Referencias ocultas','business':'Negocio','businesses':'Negocios','collectible sets':'Conjuntos de coleccionables','gear':'Equipamiento','tools':'Herramientas','misc':'Varios','other':'Otros','general':'General'
};
function keyOf(text:string){return text.replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim().toLowerCase();}
export function clean(text:string){return text.replace(/_/g,' ').replace(/\s+/g,' ').trim();}
function capital(text:string){return text.charAt(0).toUpperCase()+text.slice(1)}
function getGlossary(text:string){const key=keyOf(text);return Object.hasOwn(glossary,key)?glossary[key]:undefined}
export const translationState=signal<'idle'|'loading'|'ready'|'unsupported'|'error'>('idle');
export const translationNotice=signal('Activa la traducción de las descripciones y contenidos nuevos.');
const rev=signal(0);
const cache=new Map<string,string>();
const observed=new Map<string,string>();
const attempted=new Set<string>();
const queue:string[]=[];
let translator:{translate(text:string):Promise<string>}|undefined;
let running=false;
let refresh:ReturnType<typeof setTimeout>|undefined;
function changed(){if(refresh)return;refresh=setTimeout(()=>{refresh=undefined;rev.update(v=>v+1)},60)}
function supportedText(text:string){return text.length>=2&&text.length<=6000&&/[a-zA-Z]/.test(text)&&!/^https?:\/\//i.test(text)&&!/^#[\da-f]{3,8}$/i.test(text)&&!/^[0-9 .,%+:/-]+$/.test(text)}
async function drain(){
 if(running||!translator)return;
 running=true;
 try{
  while(queue.length&&translator){
   const text=queue.shift()!;
   try{const result=await translator.translate(text);if(result?.trim())cache.set(text,clean(result));}
   catch{translationNotice.set('Algunos textos no se pudieron traducir. Puedes volver a activar el traductor.');}
   changed();
  }
 }finally{running=false}
}
export async function activateTranslation(){
 if(translationState()==='loading')return;
 if(translator){attempted.clear();translationState.set('ready');translationNotice.set('Traducción automática activa.');changed();return}
 const factory=(globalThis as any).Translator;
 if(!factory?.create){translationState.set('unsupported');translationNotice.set('Usa Chrome actualizado para traducir automáticamente todo el contenido. El diccionario español sigue activo.');return}
 translationState.set('loading');translationNotice.set('Preparando el traductor inglés → español…');
 try{
  // create se invoca directamente tras el clic, para conservar la activación del usuario.
  translator=await factory.create({sourceLanguage:'en',targetLanguage:'es',monitor:(monitor:any)=>monitor.addEventListener('downloadprogress',(event:any)=>translationNotice.set('Descargando modelo de traducción: '+Math.round(event.loaded*100)+' %'))});
  translationState.set('ready');translationNotice.set('Traducción automática activa. Los textos nuevos se traducen progresivamente.');changed();
 }catch{translationState.set('error');translationNotice.set('No se pudo iniciar el traductor. Comprueba Chrome, el espacio disponible y la conexión.')}
}
export function localize(value:any, request=true):string{
 if(value===null||value===undefined||value==='')return '—';
 if(typeof value==='boolean')return value?'Sí':'No';
 if(typeof value==='number')return value.toLocaleString('es-ES',{maximumFractionDigits:2});
 const raw=String(value);
 if(/^https?:\/\//i.test(raw))return raw;
 const text=clean(raw);
 const known=getGlossary(text);if(known){if(known.toLowerCase()!==text.toLowerCase())observed.set(known.toLocaleLowerCase('es'),raw);return known;}
 rev();translationState();
 if(cache.has(text)){const translated=cache.get(text)!;observed.set(translated.toLocaleLowerCase('es'),raw);return translated;}
 if(request&&translator&&supportedText(text)&&!attempted.has(text)&&queue.length<2000){
  attempted.add(text);queue.push(text);queueMicrotask(()=>void drain());
 }
 return capital(text);
}
export function localizeKey(value:string){return localize(clean(value))}
export function localizeName(value:string,section?:string){
 // Se conserva la marca/nombre propio de vehículos, personas, fabricantes y emisoras.
 if(section&&['vehicles','characters','makes','brands','gangs','radio','podcasts'].includes(section))return clean(value);
 return localize(value);
}
export function originalFilter(value:string):string{
 const input=value.trim();if(!input)return ''; const seen=observed.get(input.toLocaleLowerCase('es'));if(seen)return seen;
 for(const [original,spanish] of cache)if(spanish.localeCompare(input,'es',{sensitivity:'base'})===0)return original;
 for(const [original,spanish] of Object.entries(glossary))if(spanish.localeCompare(input,'es',{sensitivity:'base'})===0)return original;
 return input;
}
export function displayValue(value:any):string{
 if(value===null||value===undefined)return '—';
 if(typeof value==='object'){
  const formatted=(v:any):any=>{
   if(Array.isArray(v))return v.map(formatted);
   if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,val])=>[localizeKey(k),formatted(val)]));
   if(typeof v==='string'||typeof v==='boolean')return localize(v);
   return v;
  };
  return JSON.stringify(formatted(value),null,2);
 }
 return localize(value);
}
