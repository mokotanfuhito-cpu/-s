// Production origin is configurable. The Vercel production domain is a fallback, not a guessed URL.
export function socialOrigin(env=process.env) {
 const value=env.SITE_URL || env.VITE_SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || env.VITE_VERCEL_PROJECT_PRODUCTION_URL || '';
 if (!value) return '';
 const url=new URL(value.includes('://')?value:'https://'+value);
 if(!['https:','http:'].includes(url.protocol)||url.username||url.password||url.pathname!=='/'||url.search||url.hash) throw Error('SITE_URL must be an origin, e.g. https://example.com');
 return url.origin;
}
export function applySocialMeta(html,env=process.env) {
 const origin=socialOrigin(env);
 if(!origin) { if(env.VERCEL==='1') throw Error('Set SITE_URL or enable Vercel System Environment Variables for absolute OGP URLs'); return html; }
 const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
 return html.replace(/content="\/(og-image\.png|social-icon\.png)"/g,(_,p)=>`content="${esc(origin+'/'+p)}"`).replace('<!-- SOCIAL_CANONICAL -->',`<link rel="canonical" href="${esc(origin+'/')}"><meta property="og:url" content="${esc(origin+'/')}">`);
}
