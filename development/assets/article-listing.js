// Categories express the reader's purpose; tags cross categories by specialty.
export function filterArticles(items,{q='',category=''}={},searchText=a=>[a.title,a.intro,...(a.tags || [])]) {
 const terms=q.normalize('NFKC').toLocaleLowerCase('ja').split(/\s+/).filter(Boolean);
 return items.filter(a=>(!category||a.category===category)&&terms.every(t=>searchText(a).join(' ').normalize('NFKC').toLocaleLowerCase('ja').includes(t)));
}
export function publicationDate(article,{preview=false,detail=false}={}) {
 // Only the test site can show the date that a sample first appeared.
 const sample=preview&&!article.publishedAt;
 const value=sample?article.previewPublishedAt:article.publishedAt;
 if (!value) return '';
 if (!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value+'T00:00:00Z'))||new Date(value+'T00:00:00Z').toISOString().slice(0,10)!==value) return '';
 const label=sample?'テスト掲載日':'公開日';
 const time=`<time class="date" datetime="${value}"${sample?' title="テスト掲載日"':''}>${value.replaceAll('-','.')}</time>`;
 return detail?`<p class="entry-date">${label} ${time}</p>`:time;
}

// Both listing counts and keyword lists use the same visible article collection.
function isVisible(article,preview) {
 return preview||(!article.comparisonOnly&&article.status!=='draft');
}
function articleKeywords(article,preview) {
 const tags=Array.isArray(article.tags)?article.tags:[];
 return [...new Set(tags.filter(t=>typeof t==='string').map(t=>t.trim())
  .filter(t=>t&&(preview||t!=='比較表示用')))];
}
export function displayArticles(items,{preview=false}={}) {
 return items.filter(a=>isVisible(a,preview)).map(a=>({...a,tags:articleKeywords(a,preview)}));
}
export function keywordsForArticles(items,{preview=false}={}) {
 return [...new Set(items.filter(a=>isVisible(a,preview)).flatMap(a=>articleKeywords(a,preview)))];
}

// Keep meaningful words together without imposing fixed line breaks at any width.
const titleTerms=['K2 Family Office','ファミリーオフィス','ファミリーガバナンス','プライベートバンク','資産管理会社','人生設計','事業承継','海外移住','海外留学','海外教育','資産戦略','資産運用','資産管理','資産保全','資産承継','会社売却','次世代','選択肢','経営者','事業家','投資家','資本家','自社株','子ども','資産形成','全体像','専門家','タイミング','自社以外','働き方','一覧表','立ち止まって','残したい','移すべき','揃えたい','M&A'];
const titleTermSet=new Set(titleTerms);
const titleTermPattern=new RegExp('('+titleTerms.sort((a,b)=>b.length-a.length).join('|')+')','g');
const wordSegmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'word'}):null;
export function titleParts(text) {
 return text.split(titleTermPattern).filter(Boolean).flatMap(part=>titleTermSet.has(part)
  ? [{text:part,keep:true}]
  : wordSegmenter?[...wordSegmenter.segment(part)].map(({segment,isWordLike})=>({text:segment,keep:isWordLike})):[{text:part,keep:false}]);
}

// Keep particles and closing punctuation with the preceding word, also in Safari.
const attachedPart=/^(?:[をのはがにでとへもやか]|から|まで|という|だけ|では|する|した|して|し|て|たい|ない|べき|って|[、。，．・！？：）」』】]+)$/u;
export function titlePhrases(title) {
 const phrases=[];
 for (const part of titleParts(title)) {
  const prev=phrases.at(-1);
  if (prev?.keep && (attachedPart.test(part.text) || (/^[年代]$/.test(part.text) && /[0-9０-９]$/.test(prev.text)))) {
   prev.text+=part.text;
  } else {
   phrases.push(part);
  }
 }
 return phrases;
}
