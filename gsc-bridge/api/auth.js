const crypto=require("node:crypto");
const {need,signed,setCookie,redirectUri,json}=require("./_lib");
module.exports=async function(req,res){
 if(req.method!=="GET")return json(res,405,{error:"Method not allowed"});
 try{
  const state=crypto.randomBytes(24).toString("base64url");
  const verifier=crypto.randomBytes(48).toString("base64url");
  const challenge=crypto.createHash("sha256").update(verifier).digest("base64url");
  setCookie(res,"gsc_oauth_state",signed({state,verifier,created:Date.now()}),600);
  const u=new URL("https://accounts.google.com/o/oauth2/v2/auth");
  for(const [k,v] of Object.entries({client_id:need("GOOGLE_CLIENT_ID"),redirect_uri:redirectUri(),response_type:"code",scope:"openid email https://www.googleapis.com/auth/webmasters",access_type:"offline",prompt:"consent",state,code_challenge:challenge,code_challenge_method:"S256"}))u.searchParams.set(k,v);
  res.statusCode=302;res.setHeader("Location",u.toString());res.end();
 }catch(e){json(res,500,{error:e.message})}
};