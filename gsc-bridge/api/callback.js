const {need,cookie,unsign,clearCookie,setCookie,seal,redirectUri,json}=require("./_lib");
module.exports=async function(req,res){
 if(req.method!=="GET")return json(res,405,{error:"Method not allowed"});
 try{
  const state=unsign(cookie(req,"gsc_oauth_state"));clearCookie(res,"gsc_oauth_state");
  if(!req.query.code||req.query.state!==state.state||Date.now()-state.created>600000)throw new Error("OAuth state is invalid or expired");
  const body=new URLSearchParams({code:req.query.code,client_id:need("GOOGLE_CLIENT_ID"),client_secret:need("GOOGLE_CLIENT_SECRET"),redirect_uri:redirectUri(),grant_type:"authorization_code",code_verifier:state.verifier});
  const tokenRes=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});
  const token=await tokenRes.json();if(!tokenRes.ok)throw new Error(token.error_description||token.error||"Google authorization failed");
  const infoRes=await fetch("https://openidconnect.googleapis.com/v1/userinfo",{headers:{Authorization:"Bearer "+token.access_token}});
  const info=await infoRes.json();if(!infoRes.ok||!info.email_verified)throw new Error("Google account email could not be verified");
  const allowed=need("GSC_ALLOWED_EMAIL").trim().toLowerCase();
  if(String(info.email).toLowerCase()!==allowed)throw new Error("This Google account is not on the administrator allowlist");
  if(!token.refresh_token)throw new Error("Google did not return a refresh token. Reconnect and approve offline access.");
  setCookie(res,"gsc_session",seal({email:info.email,refresh_token:token.refresh_token,exp:Date.now()+30*24*60*60*1000}),30*24*60*60);
  res.statusCode=302;res.setHeader("Location","/");res.end();
 }catch(e){clearCookie(res,"gsc_session");json(res,400,{error:e.message})}
};