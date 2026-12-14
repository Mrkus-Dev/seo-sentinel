"use strict";
// Lightweight static HTML heuristic, not a full browser or HTML validator.
function parse(html){
  const s=html.replace(/<!--[\s\S]*?-->/g,"").replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,"");
  const title=s.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i)?.[1]?.trim()||"";
  const tags=[...s.matchAll(/<(meta|link)\b([^>]*?)>/gi)];
  const attr=(text,name)=>{
    const m=text.match(new RegExp("(?:^|\\s)"+name+"\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))","i"));
    return m?(m[1]??m[2]??m[3]):"";
  };
  const meta=key=>tags.some(m=>m[1].toLowerCase()==="meta"&&(attr(m[2],"name").toLowerCase()===key||attr(m[2],"property").toLowerCase()===key)&&attr(m[2],"content").trim());
  return {title:!!title,description:meta("description"),h1:(s.match(/<h1\b[^>]*>/gi)||[]).length===1,canonical:tags.some(m=>m[1].toLowerCase()==="link"&&attr(m[2],"rel").toLowerCase()==="canonical"&&!!attr(m[2],"href").trim()),og:meta("og:title")};
}
module.exports={parse};
