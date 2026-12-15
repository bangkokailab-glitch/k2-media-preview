import test from 'node:test';
import assert from 'node:assert/strict';
import {articles} from '../assets/articles.js';
import {displayArticles,keywordsForArticles,publicationDate,titleParts,filterArticles} from '../assets/article-listing.js';

test('production keywords and counts use only visible articles',()=>{
 const source=[
  {title:'海外の教育',category:'family-legacy',intro:'家族',tags:['教育','人生設計','比較表示用','']},
  {title:'比較',comparisonOnly:true,tags:['比較表示用','仮配置']},
  {title:'下書き',status:'draft',tags:['未公開']},
  {title:'資産の計画',category:'assets',intro:'',tags:['人生設計','資産運用']}
 ];
 const visible=displayArticles(source);
 assert.equal(visible.length,2);
 assert.deepEqual(keywordsForArticles(visible),['教育','人生設計','資産運用']);
 assert.equal(visible.filter(a=>a.tags.includes('人生設計')).length,2);
 assert.equal(filterArticles(visible,{q:'教育',category:'family-legacy'}).length,1);
 assert.equal(filterArticles(visible,{q:'教育',category:'assets'}).length,0);
 assert.equal(displayArticles(source,{preview:true}).length,4);
 assert.ok(keywordsForArticles(displayArticles(source,{preview:true}),{preview:true}).includes('比較表示用'));
 assert.deepEqual(keywordsForArticles([]),[]);
});

test('only real, valid supplied publication dates are rendered',()=>{
 assert.equal(publicationDate({publishedAt:'2026-12-14'}),'<time class="date" datetime="2026-12-14">2026.12.14</time>');
 for(const publishedAt of [undefined,'','2026-02-30','2026-13-01','2026-1-2','<script>']) assert.equal(publicationDate({publishedAt}),'');
 assert.ok(publicationDate({publishedAt:'2024-02-29'}).includes('2024.02.29'));
});

test('title wrapping preserves every original character',()=>{
 for(const article of articles) assert.equal(titleParts(article.title).map(p=>p.text).join(''),article.title);
 const phrase=titleParts('ファミリーオフィスの人生設計');
 assert.ok(phrase.some(p=>p.text==='ファミリーオフィス'&&p.keep));
 assert.ok(phrase.some(p=>p.text==='人生設計'&&p.keep));
});
