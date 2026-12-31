const collections=new Set('status news vehicles makes collections weapons missions collectibles places where-to-find regions streets interiors properties map characters gangs animals items shops clothing outfits tattoos hair stores brands radio podcasts'.split(' '));
const detail=new Set('vehicles collections weapons collectibles places where-to-find streets interiors characters animals items shops radio'.split(' '));
const params=new Set('limit offset q class make sort group family type category area kind place gang role set shop character style tag'.split(' '));
export function routeUpstream(url){
 if(url.pathname==='/api/map/open')return {url:'https://gta6.gg/wp-json/gta6gg-map/v1/open',auth:false};
 if(url.pathname==='/api/map/markers')return {url:'https://gta6.gg/wp-json/gta6gg-map/v1/open/markers',auth:false};
 const match=url.pathname.match(/^\/api\/vice\/([a-z-]+)(?:\/([a-zA-Z0-9_-]+))?\/?$/);
 if(!match||!collections.has(match[1])||(match[2]&&!detail.has(match[1])))return null;
 const upstream=new URL('https://vice.city/api/v1/'+match[1]+'/'+(match[2]?match[2]+'/':''));
 for(const [k,v] of url.searchParams)if(params.has(k))upstream.searchParams.set(k,v.slice(0,200));
 return {url:upstream.href,auth:!['status','news'].includes(match[1])};
}
