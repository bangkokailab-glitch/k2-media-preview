import {pageMetadata} from './page-metadata.js?v=pdf-approved-meta-1';
// Preserve content-bearing query parameters; tracking/version parameters never identify a page.
export function normalizedUrl(input,{page,key='',categoryKeys=[],keywords=null,total=0}={}){
 const u=new URL(input);u.hash='';u.pathname=u.pathname.replace(/\/{2,}/g,'/').replace(/\/index\.html$/,'/');
 if(!u.pathname.endsWith('/')&&!/\.[^/]+$/.test(u.pathname))u.pathname+='/';
 const source=new URLSearchParams(u.search),q=(source.get('q')||'').trim().slice(0,100),tag=(source.get('tag')||'').trim().slice(0,100);
 u.search='';
 if(['search','archive'].includes(page)&&q)u.searchParams.set('q',q);
 if(page==='archive'&&categoryKeys.includes(source.get('category')))u.searchParams.set('category',source.get('category'));
 if(page==='tags'&&tag&&(!keywords||keywords.includes(tag)))u.searchParams.set('tag',tag);
 const n=Math.max(1,Math.min(Math.ceil(total/9)||1,parseInt(source.get('page'))||1));
 if(['archive','category','search','tags'].includes(page)&&n>1)u.searchParams.set('page',n);
 return u;
}
export function resolvedMetadata({page,key='',url,total=0,categoryName=''}){
 const u=new URL(url),q=u.searchParams.get('q')||'',tag=u.searchParams.get('tag')||'',n=Number(u.searchParams.get('page')||1);
 let m=pageMetadata[page==='category'?'category:'+key:page];
 if(page==='tags'&&tag)m=pageMetadata['tag:'+tag]||{title:`${tag}の記事｜K2 Family Office`,description:`${tag}に関する記事一覧です。関心のある記事から、事業・資産・家族のこれからを考える視点をご覧いただけます。`};
 if(page==='search'&&q)m={title:`「${q}」の検索結果｜K2 Family Office`,description:total?`「${q}」に関連するK2 Family Officeの記事一覧です。事業、資産、家族、海外生活などのテーマから、知りたい内容に合う記事をお探しいただけます。`:`『${q}』に一致する記事は見つかりませんでした。別のキーワードやカテゴリーから記事をお探しください。`};
 if(n>1){const name=page==='category'?categoryName+'の記事一覧':page==='tags'?tag+'の記事一覧':'記事一覧';m=page==='search'?{title:`『${q}』の検索結果 ${n}ページ目｜K2 Family Office`,description:`『${q}』に関連する記事の検索結果、${n}ページ目です。関心のあるテーマの記事をご覧いただけます。`}:{title:`${name} ${n}ページ目｜K2 Family Office`,description:`${name}の${n}ページ目です。事業、資産、家族のこれからを考えるために、関心のあるテーマの記事をお探しいただけます。`};}
 return m;
}
export function applySeo(options){
 const actual=normalizedUrl(location.href,options),hash=location.hash;
 // Canonical base can be set at build time; never infer a production path from a domain alone.
 const base=document.querySelector('link[rel="canonical"]');
 const canonical=new URL(base?.href||actual.href);canonical.search=actual.search;canonical.hash='';
 const metadata=resolvedMetadata({...options,url:actual.href});
 if(metadata){document.title=metadata.title;document.querySelector('meta[name="description"]').content=metadata.description;}
 const link=base||document.head.appendChild(Object.assign(document.createElement('link'),{rel:'canonical'}));link.href=canonical.href;
 const robots=document.querySelector('meta[name="robots"]');
 if(options.page==='search'&&robots&&!robots.content.includes('noindex'))robots.content='noindex,follow';
 if(actual.href+hash!==location.href)history.replaceState(history.state,'',actual.pathname+actual.search+hash);
}
