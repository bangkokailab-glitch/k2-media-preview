import {applySeo,normalizedUrl} from './seo.js?v=media-list-2';
import {categories} from './categories.js?v=20261215';
import {filterArticles, publicationDate, displayArticles, keywordsForArticles, titlePhrases} from './article-listing.js?v=dates-1';
import {initLoginNotice} from './login-notice.js?v=20261215';
import {ARTICLE_PREVIEW_URL} from './review-destination.js?v=20261111-unified-article';
import {initArticleDiscovery} from './article-discovery.js?v=20261105-window';
import {heroSlides,initHeroSlideshow} from './hero-originals.js?v=20261113-mobile-face-approved';
import {articles as articleData} from './articles.js?v=dates-1';
const preview=document.body.dataset.preview==='true';
const articles=displayArticles(articleData,{preview});
import {renderEditorialContent,editorialSearchText} from './editorial-components.js?v=dates-1';
import {renderAuthorCard} from './author-cards.js?v=20261209-profile-link';
import {staticPages} from './content-static.js?v=20261215-refinements';
const ROOT=new URL('../',import.meta.url), ASSETS=new URL('./media/',import.meta.url), PHOTOS=new URL('./photos/',import.meta.url);
// Responsive derivatives preserve the approved photographs and framing.
const siteAsset=name=>new URL(name,ASSETS).href;
const imageSizes={regular:'(max-width:600px) calc(100vw - 40px), (max-width:900px) 45vw, (max-width:1500px) 25vw, 380px',pair:'(max-width:600px) calc(100vw - 40px), (max-width:1500px) 40vw, 580px',compact:'(max-width:600px) 100px, (max-width:900px) 45vw, (max-width:1500px) 25vw, 380px',lead:'(max-width:600px) calc(100vw - 40px), (max-width:1500px) 40vw, 600px',cover:'(max-width:652px) calc(100vw - 32px), 620px'};
function photoAttrs(name,sizes=imageSizes.regular){
 if (/\.(?:jpg|jpeg|avif)$/i.test(name)||name.includes('/')) return `src="${esc(new URL(name,PHOTOS).href)}" decoding="async"`;

 const stem=name.replace(/\.(png|webp)$/,''),max=['campus','hero-c'].includes(stem)?1280:1254;
 const url=w=>new URL('photos/'+stem+'-'+w+'w.webp',import.meta.url).href;
 return `src="${url(640)}" srcset="${[360,640,960,max].map(w=>url(w)+' '+w+'w').join(', ')}" sizes="${sizes}" decoding="async"`;
}
function articlePhotoAttrs(article,sizes) {
 return article.coverImage?`src="${esc(new URL(article.coverImage,PHOTOS).href)}" decoding="async"`:photoAttrs(article.image,sizes);
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const path=(p='',query={})=>{const u=new URL(p,ROOT);Object.entries(query).forEach(([k,v])=>{if(v!==''&&v!=null)u.searchParams.set(k,v)});return u.href};
const page=document.body.dataset.page||'home', key=document.body.dataset.key||'', params=new URLSearchParams(location.search);
const isEditorial=page==='article'&&articles.some(a=>a.slug===key&&a.layout==='editorial');
if(isEditorial)document.body.dataset.articleLayout='editorial';
// The approved C author card is shared by all development articles.
const authorVariant=page==='article'?'card-c':null;
if(authorVariant){
 document.body.dataset.authorDesign=authorVariant;
 const style=document.createElement('link');style.rel='stylesheet';style.href=new URL('author-cards.css?v=20261026-template3',import.meta.url).href;document.head.append(style);
}
function authorProposal(place){return renderAuthorCard('card-c',place,{photoUrl:new URL('photos/kei-kawai-preview.png',import.meta.url).href,interactive:true,profileUrl:path('profile/')})}

const cat=slug=>categories.find(c=>c.slug===slug)||categories[0];
const articleUrl=a=>path('articles/'+a.slug+'/');
const tagUrl=t=>path('tags/',{tag:t});
const destinations={guide:'https://bangkokailab-glitch.github.io/k2-guide01-preview/real-copy/guide01-editorial-20261125/guide01-refined-20261204.html',service:'https://bangkokailab-glitch.github.io/k2-family-office-preview/v13/'};
const destinationLink=(label,destination,cls='')=>`<a class="${cls}" href="${esc(destinations[destination])}">${label}</a>`;
function searchForm(value='',place='header',category='',archive=false){return `<form class="search-form search-${place}" action="${path(archive?'archive/':'search/')}" role="search">${category?`<input type="hidden" name="category" value="${esc(category)}">`:""}<label class="sr-only" for="search-${place}">記事をキーワードで検索</label><input type="search" name="q" id="search-${place}" placeholder="キーワード検索" value="${esc(value)}" maxlength="100"><button type="submit" aria-label="記事を検索する">検索</button></form>`}
function searchTools(value='',showKeywords=true){return `<div class="search-tools">${searchForm(value,'results')}${showKeywords?`<a class="text-link keyword-index-link" href="${path('tags/')}">キーワード一覧へ</a>`:''}</div>`}
function articleTitle(title){return titlePhrases(title).map(part=>part.keep?`<span class="article-title-word">${esc(part.text)}</span>`:esc(part.text)).join('')}
function navLabel(en,ja){return `<span class="nav-en" lang="en">${en}</span><span class="nav-ja">${ja}</span>`}
function editorialHeader(home=false){return `<header class="header${home?'':' inner-header'}"><div class="header-inner"><a class="brand" href="${path()}" aria-label="K2 Family Office メディアトップ"><img src="${siteAsset('k2-lp-logo.svg')}" alt="K2 Family Office" width="1330" height="235"></a><button class="menu-toggle" type="button" aria-label="メニューを開く" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button><nav class="nav" id="main-nav" aria-label="メインナビゲーション"><p class="menu-brand-label" lang="en">K2 Family Office</p><div class="future-login" aria-label="MY FAMILY OFFICE LOGIN 準備中"><small>MY FAMILY OFFICE</small><strong>LOGIN</strong></div><span class="menu-divider" aria-hidden="true"></span><a class="nav-item" href="${path()}">${navLabel('Media','記事を読む')}</a>${destinationLink(navLabel('Guide','ファミリーオフィスを知る'),'guide','nav-item')}${destinationLink(navLabel('Family Office','ファミリーオフィス設計'),'service','nav-item service')}</nav></div></header>`}
function editorialFooter(){return `<footer class="site-footer"><div class="wrap"><div class="footer-top"><a class="brand" href="${path()}"><img class="brand-logo" src="${siteAsset('k2-lp-logo.svg')}" alt="K2 Family Office" width="1330" height="235"></a><nav class="footer-major" aria-label="フッターナビゲーション"><a class="nav-item" href="${path()}">${navLabel('Media','記事を読む')}</a>${destinationLink(navLabel('Guide','ファミリーオフィスを知る'),'guide','nav-item')}${destinationLink(navLabel('Family Office','ファミリーオフィス設計'),'service','nav-item')}</nav></div><div class="footer-bottom"><small>© 2026 K2 Holdings</small><nav aria-label="サイト情報"><a href="${path('profile/')}">著者情報</a><a href="${path('company/')}">会社概要</a><a href="${path('privacy/')}">プライバシーポリシー</a><a href="${path('terms/')}">利用規約</a>${['company','privacy','terms'].includes(page)?'':`<a href="${path('contact/')}">一般お問い合わせ</a>`}</nav></div></div></footer>`}
function header(home=false){return editorialHeader(home)}
function hero(){return `<section class="hero" aria-label="K2 Family Office メディア">${heroSlides(siteAsset)}<div class="film"></div><div class="hero-copy"><h1>経営も、資産も、家族も。<br>その先の人生を設計する。</h1></div></section>`}
function categoryNav(active=''){return `<nav class="wrap categories" aria-label="記事カテゴリー"><span class="eyebrow">CATEGORY</span>${categories.map(c=>`<a href="${path('category/'+c.slug+'/')}" ${active===c.slug?'aria-current="page"':''}>${esc(c.name)}</a>`).join('')}</nav>`}
function card(a,variant="regular"){return `<article class="article-card"><a class="article-card-link" href="${articleUrl(a)}" aria-label="${esc(a.title)}"><div class="article-image"><img ${articlePhotoAttrs(a,imageSizes[variant]||imageSizes.regular)} alt="" loading="lazy" width="660" height="400"></div><div class="article-info">${preview&&a.comparisonOnly?'<p class="comparison-story-note">比較表示用の仮記事</p>':''}<div class="article-meta"><span>${cat(a.category).name}</span>${publicationDate(a,{preview})}</div><h3>${articleTitle(a.title)}</h3><p class="article-excerpt">${esc(a.intro)}</p></div></a></article>`}
function pagination(total,current,extra={}){const count=Math.ceil(total/9);if(count<2)return '';return `<nav class="pagination" aria-label="記事一覧のページ送り">${current>1?`<a class="next" href="${listUrl(current-1,extra)}">前へ</a>`:''}${Array.from({length:count},(_,i)=>i+1).map(n=>n===current?`<span aria-current="page">${n}</span>`:`<a href="${listUrl(n,extra)}" aria-label="${n}ページ目">${n}</a>`).join('')}${current<count?`<a class="next" href="${listUrl(current+1,extra)}">次へ</a>`:''}</nav>`}
function listUrl(n,extra){const u=new URL(location.href);u.searchParams.delete('rev');u.searchParams.set('page',n);Object.entries(extra).forEach(([k,v])=>u.searchParams.set(k,v));u.hash='';return normalizedUrl(u.href,{page,key,total:listingCount,categoryKeys:categories.map(c=>c.slug)}).href}
let listingCount=0;
function listing(items,extra={}){listingCount=items.length;const n=Math.max(1,Math.min(Math.ceil(items.length/9)||1,Number.parseInt(params.get('page'))||1));return `<div class="article-grid" id="article-list">${items.slice((n-1)*9,n*9).map(a=>card(a)).join('')}</div>${pagination(items.length,n,extra)}`}
function banner(){return `<section class="guide-banner layout-center" aria-labelledby="guide-copy"><img class="guide-backdrop" src="${new URL('photos/hero-c.webp',import.meta.url).href}" decoding="async" alt="夜景を望む落ち着いたオフィス" loading="eager" fetchpriority="low"><div class="guide-veil"></div><div class="wrap guide-content"><div class="guide-message"><p class="eyebrow">FAMILY OFFICE GUIDE</p><h2 id="guide-copy"><span>最後に行き着くのは、</span><span>ファミリーオフィスという思想。</span></h2>${destinationLink('<span>ファミリーオフィスを知る</span>','guide','guide-cta')}</div></div></section>`}
function footer(){return editorialFooter()}
function crumbs(parts){return `<nav class="breadcrumbs wrap" aria-label="パンくず"><ol><li><a href="${path()}">Media</a></li>${parts.map(([label,url])=>`<li>${url?`<a href="${url}">${esc(label)}</a>`:`<span aria-current="page">${esc(label)}</span>`}</li>`).join('')}</ol></nav>`}
function intro(en,title,lead=''){return `<header class="page-heading"><p class="eyebrow">${esc(en)}</p><h1>${esc(title)}</h1>${lead?`<p class="page-lead">${esc(lead)}</p>`:''}</header>`}
function tags(items){return `<ul class="tag-list">${items.filter(t=>allTags.includes(t)).map(t=>`<li><a href="${tagUrl(t)}">${esc(t)}</a></li>`).join('')}</ul>`}
// The data source supplies newest-first entries; emphasis depends only on feed position.
function latestLead(a){return `<article class="featured-article latest-lead"><a class="featured-card-link" href="${articleUrl(a)}" aria-label="${esc(a.title)}"><div class="featured-image"><img ${articlePhotoAttrs(a,imageSizes.lead)} alt="" loading="eager" fetchpriority="high" width="990" height="600"></div><div class="featured-copy"><div class="article-meta"><span>${cat(a.category).name}</span>${publicationDate(a,{preview})}</div><h3>${esc(a.title)}</h3><p class="featured-excerpt">${esc(a.intro)}</p></div></a></article>`}
// Groups preserve the newest-first order supplied by the article feed.
// A story may appear in Latest and its category; the layout does not curate or deduplicate it.
function newsroomCard(a,index,{latest=false,large=false}={}){
 const sizes=large?'(max-width:1100px) 44vw, (max-width:1500px) 43vw, 625px':'(max-width:1100px) 44vw, 160px';
 return `<article class="article-card newsroom-card${large?' newsroom-card-large':''}" data-story-slug="${esc(a.slug)}"><a class="article-card-link" href="${articleUrl(a)}" aria-label="${esc(a.title)}"><div class="article-image"><img ${articlePhotoAttrs(a,sizes)} alt="" loading="lazy" width="660" height="400"></div><div class="article-info">${preview&&a.comparisonOnly?'<p class="comparison-story-note">比較表示用の仮記事</p>':''}${latest?`<p class="latest-position">${String(index+1).padStart(2,'0')} / LATEST</p>`:''}<div class="article-meta"><span>${cat(a.category).name}</span>${publicationDate(a,{preview})}</div><h3>${articleTitle(a.title)}</h3>${large?`<p class="article-excerpt">${esc(a.intro)}</p>`:''}</div></a></article>`;
}
function newsroomGroup({items,id,title,en,index=0,latest=false,url=''}){
 const reverse=index%2===1;
 return `<section class="newsroom-group${latest?' newsroom-latest':''}" aria-labelledby="${id}-title" data-category="${latest?'latest':id}"><div class="newsroom-heading"><div><p class="eyebrow">${String(index+1).padStart(2,'0')} / ${esc(en)}</p><h2 id="${id}-title">${title}</h2></div>${url?`<a class="newsroom-view-all" href="${url}">すべて見る</a>`:''}</div><div class="newsroom-trio${reverse?' newsroom-reverse':''}">${items.slice(0,4).map((a,i)=>newsroomCard(a,i,{latest,large:i===0})).join('')}</div></section>`;
}
function mobileGuideBreak(){return `<aside class="mobile-guide-break" aria-label="ファミリーオフィスガイド"><a class="mobile-guide-link" href="${esc(destinations.guide)}"><span class="guide-eyebrow" lang="en">FAMILY OFFICE GUIDE</span><span class="mobile-guide-title">ファミリーオフィスを知る</span><span class="mobile-guide-action">ガイドを読む</span></a></aside>`;}
function homeFeed(){
 return `<div id="article-list" class="newsroom-feed">${newsroomGroup({items:articles,id:'latest',title:'新着記事',en:'LATEST STORIES',latest:true})}${mobileGuideBreak()}${categories.map((c,i)=>newsroomGroup({items:articles.filter(a=>a.category===c.slug),id:c.slug,title:c.name,en:c.en,index:i+1,url:path('category/'+c.slug+'/')})).join('')}<div class="newsroom-all"><a class="newsroom-view-all" href="${path('archive/')}">記事一覧を見る</a></div></div>`;
}
function home(){return `${header(true)}${hero()}<main id="main-content"><section class="reading-region">${categoryNav()}<div class="wrap newsroom-wrap">${homeFeed()}</div></section>${banner()}</main>`}
function matchingArticles(q,category=''){
 return filterArticles(articles,{q,category},a=>[...editorialSearchText(a),...a.tags,cat(a.category).name]);
}
function archive(){
 const q=(params.get('q')||'').trim().slice(0,100);
 const selected=categories.some(c=>c.slug===params.get('category'))?params.get('category'):'';
 const matches=matchingArticles(q,selected);
 const filters=[{slug:'',name:'すべて'},...categories].map(c=>`<li><a href="${path('archive/',{q,category:c.slug})}" ${selected===c.slug?'aria-current="page"':''}>${esc(c.name)}</a></li>`).join('');
 return `${header()}<main id="main-content">${crumbs([['記事一覧']])}<section class="wrap listing-area search-page">${intro('ALL ARTICLES','記事一覧')}${searchForm(q,'results',selected,true)}<nav aria-label="記事をカテゴリーで絞り込む"><ul class="tag-list">${filters}</ul></nav><p role="status">${matches.length}件の記事${selected?' / '+esc(cat(selected).name):''}</p>${matches.length?listing(matches,{q,category:selected}):`<div class="empty-state"><h2>該当する記事が見つかりませんでした。</h2><p>カテゴリーやキーワードを変更してお試しください。</p><a class="text-link" href="${path('archive/')}">条件を解除する</a></div>`}</section>${banner()}</main>`;
}
function category(){const c=cat(key),items=articles.filter(a=>a.category===c.slug);return `${header()}<main id="main-content">${crumbs([[c.name]])}<section class="category-hero wrap"><div>${intro(c.en,c.name,c.description)}</div><img ${photoAttrs(c.image,imageSizes.lead)} alt="" width="600" height="360"></section>${categoryNav(c.slug)}<section class="wrap listing-area search-page" aria-label="${c.name}の記事">${searchForm('','results')}${listing(items)}</section>${banner()}</main>`}
const allTags=keywordsForArticles(articles,{preview});
function authorPortrait(){return `<figure class="author-portrait"><img src="${new URL('photos/kei-kawai-preview.png',import.meta.url).href}" alt="河合 圭（著者写真・仮配置）" width="300" height="300" loading="lazy" decoding="async"></figure>`}
function discovery(){return `<aside class="discovery-sidebar" aria-label="関連記事を探す"><div class="discovery-sticky"><section class="discovery-categories"><p class="eyebrow">CATEGORY</p><h2>カテゴリーから探す</h2><nav>${categories.map(c=>`<a href="${path('category/'+c.slug+'/')}">${esc(c.name)}</a>`).join('')}</nav></section><section class="discovery-keywords"><p class="eyebrow">KEYWORDS</p><h2>キーワードから探す</h2>${searchForm('','sidebar')}${tags(allTags.slice(0,12))}<a class="text-link" href="${path('tags/')}">すべてのキーワードを見る</a></section><div class="discovery-end">${articleGuideBanner('sidebar')}${authorProposal('sidebar')}</div></div></aside>`}
function articleActions(){return `<nav class="article-mobile-actions" aria-label="ファミリーオフィスへのご案内">${destinationLink('<span class="action-en" lang="en">Guide</span><span class="action-ja">思想を知る</span>','guide','article-mobile-action')}${destinationLink('<span class="action-en" lang="en">Family Office</span><span class="action-ja">ファミリーオフィス設計</span>','service','article-mobile-action')}</nav>`}
function author(){if(authorVariant)return authorProposal('after');return `<section class="author-block" aria-labelledby="author-title">${authorPortrait()}<div class="author-identity"><p class="eyebrow">AUTHOR</p><h2 class="author-name" id="author-title"><a href="${path('profile/')}" rel="author">河合 圭</a></h2><p class="author-role">K2 Family Office</p></div><p class="author-bio">事業・資産・家族をつなぎ、経営者のこれからを考える視点をお届けします。</p><a class="author-profile-link" href="${path('profile/')}" rel="author">プロフィールを見る</a><p class="portrait-preview-note">写真は仮配置です。</p></section>`}
function articleGuideBanner(place='inline'){
 const sidebar=place==='sidebar';
 return `<aside class="article-guide-banner${sidebar?' sidebar-guide-banner':''}" aria-label="ファミリーオフィスガイド"><a class="article-guide-quiet" href="${esc(destinations.guide)}" data-guide-page="01"><span class="guide-eyebrow" lang="en">FAMILY OFFICE GUIDE</span><span class="article-guide-title">${sidebar?'<span>ファミリーオフィスを</span><span>知る</span>':'ファミリーオフィスを知る'}</span><span class="article-guide-action">ガイドを読む</span></a></aside>`;
}
function editorialArticle(a){
 const coverStem=a.image.replace(/\.(png|webp)$/,'');
 const coverUrl=w=>new URL('photos/'+coverStem+'-'+w+'w.webp',import.meta.url).href;
 const cover={src:coverUrl(640),srcset:[360,640,960,1254].map(w=>coverUrl(w)+' '+w+'w').join(', '),sizes:imageSizes.cover,alt:a.alt,width:1254,height:1254};
 const guideBannerHTML=''; // The guide entry is now in the desktop sidebar / mobile fixed navigation.
 const related=articles.filter(x=>x.slug!==a.slug).sort((x,y)=>Number(y.category===a.category)-Number(x.category===a.category)).slice(0,3);
 return `${header()}<main id="main-content">${crumbs([[cat(a.category).name,path('category/'+a.category+'/')],['記事詳細']])}<div class="article-layout wrap"><article class="entry editorial-entry">${renderEditorialContent(a,{category:cat(a.category),preview,logoUrl:siteAsset('k2-fo-stacked.svg'),cover,guideBannerHTML})}</article>${discovery()}<div class="article-after"><hr class="article-end-divider">${articleGuideBanner()}${author()}<section class="related-articles"><div class="section-heading"><div><p class="eyebrow">RELATED ARTICLES</p><h2>あわせて読みたい記事</h2></div></div><div class="article-grid">${related.map(a=>card(a,"compact")).join('')}</div><a class="text-link category-return" href="${path('category/'+a.category+'/')}">${cat(a.category).name}の記事一覧</a></section></div></div>${banner()}</main>`;
}
function article(){const a=articles.find(a=>a.slug===key);if(!a)return notFound();if(a.layout==='editorial')return editorialArticle(a);const related=articles.filter(x=>x.slug!==a.slug).sort((x,y)=>Number(y.category===a.category)-Number(x.category===a.category)).slice(0,3);return `${header()}<main id="main-content">${crumbs([[cat(a.category).name,path('category/'+a.category+'/')],['記事詳細']])}<div class="article-layout wrap"><article class="entry"><header class="entry-header"><a class="eyebrow" href="${path('category/'+a.category+'/')}">${cat(a.category).name}</a><h1>${esc(a.title)}</h1>${publicationDate(a,{preview,detail:true})}${tags(a.tags)}</header><img class="entry-cover" ${articlePhotoAttrs(a,imageSizes.cover)} alt="${esc(a.alt)}" width="1100" height="667"><div class="article-prose">${preview?'<p class="sample-note">この記事はページの見え方を確認するための仮原稿です。公開前に正式な記事・日付・著者情報へ差し替えます。</p>':''}<p class="entry-intro">${esc(a.intro)}</p><nav class="contents" aria-label="記事の目次"><p>この記事の内容</p><ol>${a.sections.map(s=>`<li><a href="#${esc(s.id)}">${esc(s.title)}</a></li>`).join('')}<li><a href="#summary">この記事のポイント</a></li></ol></nav>${a.sections.map((s,i)=>`<section id="${esc(s.id)}"><h2>${esc(s.title)}</h2>${s.paragraphs.map((p,j)=>`${s.subheading&&j===1?`<h3>${esc(s.subheading)}</h3>`:''}<p>${esc(p)}</p>`).join('')}${i===1?`<figure class="entry-figure"><img ${photoAttrs('notebook.png',imageSizes.cover)} alt="考えを整理するために開いたノート" loading="lazy" width="1000" height="650"><figcaption>考えたいことを、ひとつずつ言葉にする。</figcaption></figure>`:''}</section>`).join('')}<section class="entry-summary" id="summary"><h2>この記事のポイント</h2><ul>${a.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></section></div></article>${discovery()}<div class="article-after">${author()}<section class="related-articles"><div class="section-heading"><div><p class="eyebrow">RELATED ARTICLES</p><h2>あわせて読みたい記事</h2></div></div><div class="article-grid">${related.map(a=>card(a,"compact")).join('')}</div><a class="text-link category-return" href="${path('category/'+a.category+'/')}">${cat(a.category).name}の記事一覧</a></section></div></div>${banner()}</main>`}
function search(){const q=(params.get('q')||'').trim().slice(0,100);const matches=q?matchingArticles(q):[];return `${header()}<main id="main-content">${crumbs([['検索結果']])}<section class="wrap listing-area search-page">${intro('SEARCH',q?'「'+q+'」の検索結果':'記事を検索する',q?matches.length+'件の記事が見つかりました。':'気になるテーマや言葉から、記事を探せます。')}${searchTools(q)}${q?(matches.length?listing(matches,{q}):`<div class="empty-state"><h2>該当する記事が見つかりませんでした。</h2><p>別のキーワードでお試しください。</p><a class="text-link" href="${path('archive/')}">記事一覧を見る</a></div>`):`<section class="search-suggestions"><h2>キーワードから探す</h2>${tags(allTags)}</section>`}</section></main>`}
function tagPage(){
 const keyword=(params.get('tag')||'').trim().slice(0,100);
 const t=allTags.includes(keyword)?keyword:'';
 const items=t?articles.filter(a=>a.tags.includes(t)):[];
 return `${header()}<main id="main-content">${crumbs([['キーワード一覧',t?path('tags/'):null],...(t?[[t]]:[])])}<section class="wrap listing-area search-page">${intro('KEYWORDS',t?t:'キーワードから探す',t?'『'+t+'』に関する記事（'+items.length+'件）':'関心のあるキーワードから、記事をお探しいただけます。')}${searchTools('',Boolean(t))}${t?listing(items,{tag:t}):tags(allTags)}</section></main>`}
function basicBlocks(section){
 const blocks=section.blocks||section.paragraphs?.map(text=>({type:'paragraph',text}))||[];
 return blocks.map(block=>block.type==='list'
  ? `<ul>${block.items.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`
  : `<p>${esc(block.text)}</p>`).join('');
}
function staticPage(kind){
 const p=staticPages[kind];
 const compact=['company','privacy','terms'].includes(kind);
 const notice=p.contentStatus==='provided'?'':`<p class="sample-note">${esc(p.notice||'掲載項目と配置を確認するためのページです。正式な内容は確認後に反映します。')}</p>`;
 const metadata=p.operator||p.contact||p.effectiveDate?`<div class="legal-meta">${p.operator?`<p>運営者：${esc(p.operator)}</p>`:''}${p.contact?`<p>お問い合わせ：<a href="${path('contact/')}">${esc(p.contact)}</a></p>`:''}${p.effectiveDate?`<p>制定日：${esc(p.effectiveDate)}</p>`:''}</div>`:'';
 const inquiry=compact?'':`<div class="basic-contact"><h2>一般お問い合わせ</h2><p>会社・サイトに関するお問い合わせはこちらから。</p><a href="${path('contact/')}" class="solid-button">お問い合わせフォーム</a></div>`;
 return `${header()}<main id="main-content">${compact?'':crumbs([[p.title]])}<div class="basic-page">${intro(p.eyebrow,p.title,p.lead)}${notice}${p.rows?.length?`<dl class="company-table">${p.rows.map(r=>`<div><dt>${esc(r.label)}</dt><dd>${r.href?`<a href="${path(r.href)}">${esc(r.value)}</a>`:esc(r.value)}</dd></div>`).join('')}</dl>`:''}${(kind==='company'?[]:(p.sections||[])).map(section=>`<section class="basic-section"><h2>${esc(section.title)}</h2>${basicBlocks(section)}</section>`).join('')}${metadata}${inquiry}</div></main>`;
}
function contact(){return `${header()}<main id="main-content"><div class="basic-page contact-page">${intro('CONTACT','一般お問い合わせ','会社・サイトに関するお問い合わせを承ります。')}<p class="contact-service-note">Family Officeのお申込み・ご相談は、${destinationLink('サービス案内・事前アンケート','service')}をご確認ください。</p><form id="contact-form" class="contact-form" novalidate><div class="form-field"><label for="contact-name">氏名<span>必須</span></label><input id="contact-name" name="name" autocomplete="name" maxlength="100" required aria-describedby="name-error"><p id="name-error" class="field-error" aria-live="polite"></p></div><div class="form-field"><label for="contact-email">メールアドレス<span>必須</span></label><input id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" required aria-describedby="email-error"><p id="email-error" class="field-error" aria-live="polite"></p></div><div class="form-field"><label for="contact-message">お問い合わせ内容<span>必須</span></label><textarea id="contact-message" name="message" rows="8" maxlength="5000" required aria-describedby="message-error"></textarea><p id="message-error" class="field-error" aria-live="polite"></p></div><div class="form-field"><label class="consent-label"><input id="contact-consent" type="checkbox" required aria-describedby="consent-error"><span><a href="${path('privacy/')}" target="_blank" rel="noopener">プライバシーポリシー</a>を確認し、個人情報の取扱いに同意します。</span></label><p id="consent-error" class="field-error" aria-live="polite"></p></div><div class="form-submit"><button type="submit" class="solid-button">入力を確認する</button></div></form><section id="contact-success" class="form-state" tabindex="-1" role="status" hidden><p class="eyebrow">COMPLETE</p><h2>受付完了画面の表示例</h2><p>本番では、こちらにお問い合わせの受付完了メッセージを表示します。</p><p>このテストでは送信・受付は行っていません。</p><button class="solid-button" data-reset-form>入力画面へ戻る</button></section><section id="contact-failure" class="form-state failure" role="alert" tabindex="-1" hidden><h2>送信できなかった場合の表示例</h2><p>時間をおいて、もう一度お試しください。</p><p>入力内容はこの画面に保持しています。このテストでは送信していません。</p><button class="text-link" data-retry-form>入力内容を確認する</button></section></div></main>`}
function review(){const links=[['トップページ',path()],['記事デザイン確認ページ',ARTICLE_PREVIEW_URL],['記事一覧',path('archive/')],...categories.map(c=>[c.name+'カテゴリー',path('category/'+c.slug+'/')]),...articles.map(a=>[a.title,articleUrl(a)]),['検索結果',path('search/',{q:'家族'})],['検索0件',path('search/',{q:'zzzz0000'})],['キーワード一覧',path('tags/')],['タグ別記事一覧',tagUrl(articles[0].tags[0])],['著者情報',path('profile/')],['ガイド1',destinations.guide],['ガイド2','https://bangkokailab-glitch.github.io/k2-guide01-preview/6/'],['ガイド3','https://bangkokailab-glitch.github.io/k2-guide01-preview/7/'],['FAQ','https://bangkokailab-glitch.github.io/k2-guide01-preview/8/'],['ファミリーオフィス設計',destinations.service],['会社概要',path('company/')],['プライバシーポリシー',path('privacy/')],['利用規約',path('terms/')],['一般お問い合わせ',path('contact/')]];return `${header()}<main id="main-content"><div class="basic-page">${intro('DESIGN REVIEW','採用デザイン ページ確認一覧','ページの表示・操作・つながりをご確認いただけます。')}<p class="sample-note">記事は仮原稿、会社概要・利用規約・プライバシーポリシーはご提供原稿を反映しています。お問い合わせは送信されません。ガイド・FAQ・著者情報・サービスLPへ移動できます。ログインは準備中です。</p><ul class="review-pages">${links.map(([t,u])=>`<li><a href="${u}">${t}</a></li>`).join('')}</ul></div></main>`}
function notFound(){return `${header()}<main id="main-content"><div class="basic-page">${intro('NOT FOUND','ページが見つかりませんでした。')}<a class="solid-button" href="${path()}">メディアトップへ</a></div></main>`}
const renderers={home,archive,category,article,search,tags:tagPage,company:()=>staticPage('company'),privacy:()=>staticPage('privacy'),terms:()=>staticPage('terms'),contact,review,'not-found':notFound};
document.querySelector('#app').innerHTML=`<a class="skip-link" href="#main-content">本文へ</a><div class="site theme-b option-b1">${(renderers[page]||notFound)()}${footer()}${page==='article'?articleActions():''}</div>`;
applySeo({page,key,total:listingCount,keywords:allTags,categoryKeys:categories.map(c=>c.slug),categoryName:page==='category'?cat(key).name:''});
const menu=document.querySelector('.menu-toggle'), masthead=document.querySelector('.header');
function closeMenu(){masthead?.classList.remove('menu-open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','メニューを開く')}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';masthead.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く')});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});document.addEventListener('click',e=>{if(masthead&&!masthead.contains(e.target))closeMenu()});matchMedia('(max-width:767px)').addEventListener('change',closeMenu);
if(page==='contact'){
 const form=document.querySelector('#contact-form'), success=document.querySelector('#contact-success'),failure=document.querySelector('#contact-failure');
 const errors={name:'氏名をご入力ください。',email:'有効なメールアドレスをご入力ください。',message:'お問い合わせ内容をご入力ください。',consent:'個人情報の取扱いへの同意をご確認ください。'};
 function clear(){for(const k of Object.keys(errors)){document.querySelector('#'+k+'-error').textContent='';document.querySelector('#contact-'+k).removeAttribute('aria-invalid')}}
 form.addEventListener('submit',e=>{e.preventDefault();clear();failure.hidden=true;const invalid=Object.keys(errors).filter(k=>{const el=document.querySelector('#contact-'+k);return k==='consent'?!el.checked:!el.value.trim()||!el.checkValidity()});if(invalid.length){for(const k of invalid){document.querySelector('#'+k+'-error').textContent=errors[k];document.querySelector('#contact-'+k).setAttribute('aria-invalid','true')}document.querySelector('#contact-'+invalid[0]).focus();return}form.hidden=true;success.hidden=false;success.focus()});
 document.querySelector('[data-reset-form]').addEventListener('click',()=>{success.hidden=true;form.hidden=false;document.querySelector('#contact-name').focus()});document.querySelector('[data-retry-form]').addEventListener('click',()=>{failure.hidden=true;document.querySelector('#contact-name').focus()});
}
initHeroSlideshow(siteAsset);
if(page==='article')initArticleDiscovery();

initLoginNotice();
