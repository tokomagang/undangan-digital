export const config = { matcher: '/' };
export default async function middleware(request) {
  const res = await fetch(new URL('/index.html', request.url));
  const html = await res.text();
  const meta = '<meta name="sideprojectors-verification" content="c72976e62dcb14365661ddd5ac43760d">';
  return new Response(html.replace(/<head[^>]*>/i, (m) => m + meta), { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
