import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {buildSync} from 'esbuild';
const source=fs.readFileSync('src/main.jsx','utf8');
test('production authentication, login and inventory remain unchanged; product catalog save flows are preserved',()=>{
 const spans=JSON.parse(fs.readFileSync('tests/original-unchanged.json','utf8'));
 for(const [name,{start,end,sha256}] of Object.entries(spans)){
  if(name==='products')continue; // ProductForm is the explicitly approved UI change in this release.
  const section=source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
  assert.equal(crypto.createHash('sha256').update(section).digest('hex'),sha256,name);
 }
 const managerStart=source.indexOf('function ProductManager(');
 const managerEnd=source.indexOf('function ProductForm(',managerStart);
 const manager=source.slice(managerStart,managerEnd);
 for(const invariant of ['admin_product_catalog_currency','admin_save_product_with_barcodes','admin_delete_pharmacy_product','admin_set_product_visibility','admin_get_product_barcodes','sale_currency'])assert.ok(manager.includes(invariant),invariant);
 const formStart=source.indexOf('function ProductForm(');
 const formEnd=source.indexOf('\nfunction ProductCard(',formStart);
 const productForm=source.slice(formStart,formEnd);
 assert.ok(productForm.includes("supabase.rpc('admin_product_catalog_currency'"));
 assert.ok(productForm.includes('p_sort:field'));
 assert.ok(productForm.includes('p_limit:120'));
 assert.ok(productForm.includes('suggestionCache'),'autocomplete should reuse recent field-query results');
 assert.ok(productForm.includes('},90);'),'autocomplete should debounce briefly and render local matches before the remote lookup');
 assert.ok(!productForm.includes('p_offset:offset'),'autocomplete should avoid serial page fetches for dropdown suggestions');
 assert.ok(!productForm.includes("supabase.from('products').select(field)"),'autocomplete must use the admin-scoped RPC, not bypass product RLS');

 assert.ok(!source.includes('supplierFullPreviewClient'));assert.ok(!source.includes('vpjxdsprfcpqclnhbeoh'));assert.ok(!source.includes('VITE_ORIGINAL_AUTH'));
});
test('original admin navigation and supplier-ledger root still render',()=>{
 const body=source.slice(0,source.lastIndexOf("createRoot(document.getElementById('root'))"))+'\nexport {Admin,SupplierDebts};';
 const compiled=buildSync({stdin:{contents:body,resolveDir:path.resolve('src'),sourcefile:'main.jsx',loader:'jsx'},bundle:true,write:false,platform:'node',format:'cjs',external:['react','react-dom','react-dom/client'],loader:{'.css':'empty'},define:{'import.meta.env':'{}'}});
 const module={exports:{}};vm.runInNewContext(compiled.outputFiles[0].text,{module,exports:module.exports,require:createRequire(import.meta.url),console,crypto,URL,URLSearchParams,TextEncoder,TextDecoder,Blob,location:{search:'',pathname:'/',href:'https://pharmacy-abdulhadi.vercel.app/',hash:'',origin:'https://pharmacy-abdulhadi.vercel.app',hostname:'pharmacy-abdulhadi.vercel.app'},window:{location:{search:'',pathname:'/',href:'https://pharmacy-abdulhadi.vercel.app/',hash:'',origin:'https://pharmacy-abdulhadi.vercel.app',hostname:'pharmacy-abdulhadi.vercel.app'},addEventListener:()=>{},removeEventListener:()=>{},localStorage:{getItem:()=>null,setItem:()=>{}},matchMedia:()=>({matches:false,addEventListener:()=>{},removeEventListener:()=>{}})},Headers,Request,Response,AbortController,WebSocket,fetch,setTimeout,clearTimeout,setInterval,clearInterval,process,Buffer});
 const html=renderToStaticMarkup(React.createElement(module.exports.Admin,{onLogout:()=>{}}));
 for(const label of ['نقطة البيع','المشتريات','الموردون','ديون الموردين','الصندوق','التقارير','الأمان والتدقيق'])assert.ok(html.includes(label),label);
 assert.ok(renderToStaticMarkup(React.createElement(module.exports.SupplierDebts)).includes('ديون الموردين'));
 assert.match(source,/admin_record_supplier_payment_advance_v3/);assert.match(source,/إجمالي الدفعة الأصلية/);
});
