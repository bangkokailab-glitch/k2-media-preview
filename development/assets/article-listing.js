// Categories express the reader's purpose; tags cross categories by specialty.
export function filterArticles(items,{q='',category=''}={},searchText=a=>[a.title,a.intro,...a.tags]) {
 const terms=q.normalize('NFKC').toLocaleLowerCase('ja').split(/\s+/).filter(Boolean);
 return items.filter(a=>(!category||a.category===category)&&terms.every(t=>searchText(a).join(' ').normalize('NFKC').toLocaleLowerCase('ja').includes(t)));
}
export function publicationDate(article) {
 const value=article.publishedAt;
 if (!value) return '';
 if (!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value+'T00:00:00Z'))||new Date(value+'T00:00:00Z').toISOString().slice(0,10)!==value) return '';
 return `<time class="date" datetime="${value}">${value.replaceAll('-','.')}</time>`;
}

// Both listing counts and keyword lists use the same visible article collection.
export function displayArticles(items,{preview=false}={}) {
 return items.filter(a=>preview||(!a.comparisonOnly&&a.status!=='draft'));
}
export function keywordsForArticles(items,{preview=false}={}) {
 return [...new Set(items.flatMap(a=>a.tags||[]).filter(t=>typeof t==='string'&&t.trim()&&(preview||t!=='比較表示用')))];
}

// Keep meaningful words together without imposing fixed line breaks at any width.
const titleTerms=['K2 Family Office','ファミリーオフィス','ファミリーガバナンス','プライベートバンク','資産管理会社','人生設計','事業承継','海外移住','海外留学','海外教育','資産戦略','資産運用','資産管理','資産保全','資産承継','会社売却','次世代','選択肢','M&A'];
const titleTermSet=new Set(titleTerms);
const titleTermPattern=new RegExp('('+titleTerms.sort((a,b)=>b.length-a.length).join('|')+')','g');
const wordSegmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'word'}):null;
export function titleParts(text) {
 return text.split(titleTermPattern).filter(Boolean).flatMap(part=>titleTermSet.has(part)
  ? [{text:part,keep:true}]
  : wordSegmenter?[...wordSegmenter.segment(part)].map(({segment,isWordLike})=>({text:segment,keep:isWordLike})):[{text:part,keep:false}]);
}
