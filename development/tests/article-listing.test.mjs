import test from 'node:test';
import assert from 'node:assert/strict';
import {articles} from '../assets/articles.js';
import {renderEditorialContent} from '../assets/editorial-components.js';
import {categories} from '../assets/categories.js';
import {displayArticles,keywordsForArticles,publicationDate,titleParts,titlePhrases,filterArticles} from '../assets/article-listing.js';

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

test('empty or hidden keywords cannot add a link or a search result',()=>{
 const source=[
  {title:'A',tags:[' 教育 ','教育',null,'','比較表示用 ']},
  {title:'B'},
  {title:'C',status:'draft',tags:['下書き限定']},
  {title:'D',comparisonOnly:true,tags:['比較限定']}
 ];
 const visible=displayArticles(source);
 assert.deepEqual(keywordsForArticles(source),['教育']);
 assert.deepEqual(visible.map(a=>a.tags),[['教育'],[]]);
 assert.equal(filterArticles(visible,{q:'比較表示用'}).length,0);
 assert.deepEqual(keywordsForArticles(source.slice(1)),[]);
 assert.ok(keywordsForArticles(source,{preview:true}).includes('比較表示用'));
});

test('line breaks keep Japanese words and closing punctuation together',()=>{
 for (const a of articles) {
  const parts=titlePhrases(a.title);
  assert.equal(parts.map(p=>p.text).join(''),a.title);
  assert.ok(!parts.some(p=>/^[、。・]/u.test(p.text)));
 }
 const phrases=titlePhrases('経営者が、家族で揃えたい視点').map(p=>p.text);
 assert.ok(phrases.includes('経営者が、'));
 assert.ok(phrases.includes('揃えたい'));
});

test('test publication dates are isolated from the public feed',()=>{
 const args={preview:true,detail:true};
 for(const article of articles){
  if(article.publishedAt)continue;
  assert.match(article.previewPublishedAt,/^\d{4}-\d{2}-\d{2}$/);
  assert.equal(publicationDate(article),'');
  assert.equal(publicationDate(article,{detail:true}),'');
  assert.ok(publicationDate(article,args).includes('テスト掲載日'));
  assert.ok(publicationDate(article,{preview:true}).includes('datetime="'+article.previewPublishedAt+'"'));
 }
 const draft={previewPublishedAt:'2026-10-23',publishedAt:'2026-12-14'};
 assert.equal(publicationDate(draft,args),'<p class="entry-date">公開日 <time class="date" datetime="2026-12-14">2026.12.14</time></p>');
 assert.equal(publicationDate(draft,{detail:true}),publicationDate(draft,args));
 assert.equal(publicationDate({previewPublishedAt:'2026-02-29'},args),'');
 assert.equal(publicationDate({previewPublishedAt:'2026-10-23',publishedAt:'invalid'},args),'');
});

test('editorial headers use the same category and date rules as ordinary articles',()=>{
 const article=articles.find(a=>a.layout==='editorial');
 const category=categories.find(c=>c.slug===article.category);
 const preview=renderEditorialContent(article,{category,preview:true});
 assert.ok(preview.includes(category.en.toUpperCase()+' / '+category.name));
 assert.ok(preview.includes(publicationDate(article,{preview:true,detail:true})));
 assert.ok(!renderEditorialContent(article,{category}).includes('テスト掲載日'));
 const published=renderEditorialContent({...article,publishedAt:'2026-12-14'},{category});
 assert.match(published,/公開日 <time class="date" datetime="2026-12-14">2026\.12\.14/);
});
