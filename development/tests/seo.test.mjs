import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizedUrl,resolvedMetadata} from '../assets/seo.js';
test('normalization keeps different content and removes URL aliases',()=>{
 const o={page:'archive',categoryKeys:['assets'],total:27};
 assert.equal(normalizedUrl('https://example.com/archive/index.html?page=01&v=old&utm_source=x#article-list',o).href,'https://example.com/archive/');
 assert.equal(normalizedUrl('https://example.com/archive?category=assets&q=%20家族%20&page=99&updated=1',o).href,'https://example.com/archive/?q=%E5%AE%B6%E6%97%8F&category=assets&page=3');
 assert.equal(normalizedUrl('https://example.com/tags/?tag=教育&page=-1',{page:'tags',total:4}).search,'?tag=%E6%95%99%E8%82%B2');
 assert.equal(normalizedUrl('https://example.com/search/?q=none&page=9',{page:'search',total:0}).search,'?q=none');
});

test('keyword pages only keep terms available in the visible articles',()=>{
 const url='https://example.com/tags/?tag=人生設計';
 assert.equal(normalizedUrl(url,{page:'tags',keywords:[]}).search,'');
 assert.equal(normalizedUrl(url,{page:'tags',keywords:['人生設計']}).searchParams.get('tag'),'人生設計');
});
test('keyword, search and pagination use distinct metadata without HTML interpolation',()=>{
 assert.equal(resolvedMetadata({page:'tags',url:'https://example.com/tags/?tag=人生設計'}).title,'人生設計の記事｜事業・資産・家族の未来｜K2 Family Office');
 assert.match(resolvedMetadata({page:'search',url:'https://example.com/search/?q=家族',total:0}).description,/一致する記事は見つかりませんでした/);
 assert.equal(resolvedMetadata({page:'search',url:'https://example.com/search/?q=家族&page=2',total:20}).title,'『家族』の検索結果 2ページ目｜K2 Family Office');
 assert.equal(resolvedMetadata({page:'category',key:'assets',categoryName:'資産戦略',url:'https://example.com/category/assets/?page=2',total:20}).title,'資産戦略の記事一覧 2ページ目｜K2 Family Office');
});
