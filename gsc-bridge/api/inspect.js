const {SITE_URL,getSession,accessToken,google,json}=require("../lib");
module.exports=async function(req,res){
 if(req.method!=="POST")return json(res,405,{error:"Method not allowed"});
 try{
  const s=getSession(req);const token=await accessToken(s);
  const sitemapRes=await fetch("https://setareh-portfolio.vercel.app/sitemap.xml",{cache:"no-store"});
  if(!sitemapRes.ok)throw new Error("Could not read the live sitemap");
  const xml=await sitemapRes.text();const urls=[...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(m=>m[1].trim()).filter(u=>u.startsWith("https://setareh-portfolio.vercel.app/"));
  if(!urls.length)throw new Error("No portfolio URLs found in the sitemap");
  const results=[];
  for(let i=0;i<urls.length;i+=10){
   const batch=urls.slice(i,i+10);
   const part=await Promise.all(batch.map(async inspectionUrl=>{
    try{return {url:inspectionUrl,...await google("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",token,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({inspectionUrl,siteUrl:SITE_URL,languageCode:"en-US"})})}}
    catch(e){return {url:inspectionUrl,error:e.message}}
   }));
   results.push(...part);
  }
  return json(res,200,{site:SITE_URL,checked:results.length,results,note:"Google URL Inspection reports the indexed version only; it does not request indexing."});
 }catch(e){return json(res,400,{error:e.message})}
};