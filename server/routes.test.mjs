import test from 'node:test';
import assert from 'node:assert/strict';
import {routeUpstream} from './routes.mjs';
const route=path=>routeUpstream(new URL(path,'http://localhost'));
test('list and detail use documented base and trailing slash',()=>{
 assert.deepEqual(route('/api/vice/vehicles?q=car&limit=24'),{url:'https://vice.city/api/v1/vehicles/?q=car&limit=24',auth:true});
 assert.equal(route('/api/vice/vehicles/test-slug').url,'https://vice.city/api/v1/vehicles/test-slug/');
});
test('public endpoints do not receive a key',()=>{
 assert.equal(route('/api/vice/news').auth,false);
 assert.equal(route('/api/map/markers').auth,false);
});
test('unknown paths, arbitrary URL and unsupported query rejected or ignored',()=>{
 assert.equal(route('/api/vice/unknown'),null);
 assert.equal(route('/api/vice/vehicles/https://other.example'),null);
 assert.equal(route('/api/vice/missions/test'),null);
 assert.equal(route('/api/vice/vehicles?url=https://other.example').url,'https://vice.city/api/v1/vehicles/');
});
