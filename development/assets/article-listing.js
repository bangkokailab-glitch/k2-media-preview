// Categories express the reader's purpose; tags cross categories by specialty.
export function filterArticles(items,{q='',category=''}={},searchText=a=>[a.title,a.intro,...a.tags]) {
 const terms=q.normalize('NFKC').toLocaleLowerCase('ja').split(/\s+/).filter(Boolean);
 return items.filter(a=>(!category||a.category===category)&&terms.every(t=>searchText(a).join(' ').normalize('NFKC').toLocaleLowerCase('ja').includes(t)));
}
export function publicationDate(article) {
 const value=article.publishedAt;
 if (!value) return '<span class="date">YYYY.MM.DD</span>';
 if (!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value+'T00:00:00Z'))||new Date(value+'T00:00:00Z').toISOString().slice(0,10)!==value) return '';
 return `<time class="date" datetime="${value}">${value.replaceAll('-','.')}</time>`;
}
