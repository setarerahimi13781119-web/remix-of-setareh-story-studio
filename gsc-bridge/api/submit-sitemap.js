const {SITE_URL,SITEMAP_URL,getSession,accessToken,google,json}=require("../lib");
module.exports=async function(req,res){
 if(req.method!=="POST")return json(res,405,{error:"Method not allowed"});
 try{getSession(req);const s=getSession(req);const token=await accessToken(s);
  const url="https://www.googleapis.com/webmasters/v3/sites/"+encodeURIComponent(SITE_URL)+"/sitemaps/"+encodeURIComponent(SITEMAP_URL);
  await google(url,token,{method:"PUT"});
  return json(res,200,{submitted:true,site: SITE_URL,sitemap:SITEMAP_URL,message:"Google accepted the sitemap submission. This does not guarantee immediate indexing."});
 }catch(e){return json(res,400,{error:e.message})}
};