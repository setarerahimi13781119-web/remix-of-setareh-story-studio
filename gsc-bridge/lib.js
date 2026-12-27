const crypto = require("node:crypto");
const SITE_URL = process.env.GSC_SITE_URL || "https://setareh-portfolio.vercel.app/";
const SITEMAP_URL = process.env.GSC_SITEMAP_URL || "https://setareh-portfolio.vercel.app/sitemap.xml";
const APP_URL = (process.env.APP_URL || "").replace(/\/$/, "");
function need(name){if(!process.env[name])throw new Error("Missing Vercel environment variable: "+name);return process.env[name]}
function cookie(req,name){const raw=req.headers.cookie||"";for(const part of raw.split(";")){const i=part.indexOf("=");if(i>0&&part.slice(0,i).trim()===name)return decodeURIComponent(part.slice(i+1).trim())}return ""}
function appendCookie(res,value){const prior=res.getHeader("Set-Cookie");res.setHeader("Set-Cookie",prior?[].concat(prior,value):value)}
function setCookie(res,name,value,maxAge){appendCookie(res,name+"="+encodeURIComponent(value)+"; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age="+maxAge)}
function clearCookie(res,name){res.setHeader("Set-Cookie",name+"=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0")}
function b64(v){return Buffer.from(v).toString("base64url")}
function secret(){return need("GSC_COOKIE_SECRET")}
function mac(value){return crypto.createHmac("sha256",secret()).update(value).digest("base64url")}
function signed(value){return b64(JSON.stringify(value))+"."+mac(b64(JSON.stringify(value)))}
function unsign(value){const [body,sig]=String(value).split(".");if(!body||!sig||Buffer.byteLength(mac(body))!==Buffer.byteLength(sig)||!crypto.timingSafeEqual(Buffer.from(mac(body)),Buffer.from(sig)))throw new Error("Invalid or expired session");return JSON.parse(Buffer.from(body,"base64url").toString())}
function key(){return crypto.createHash("sha256").update(secret()).digest()}
function seal(value){const iv=crypto.randomBytes(12),c=crypto.createCipheriv("aes-256-gcm",key(),iv);const body=Buffer.concat([c.update(JSON.stringify(value)),c.final()]);return [b64(iv),b64(c.getAuthTag()),b64(body)].join(".")}
function unseal(value){const [iv,tag,body]=String(value).split(".");const d=crypto.createDecipheriv("aes-256-gcm",key(),Buffer.from(iv,"base64url"));d.setAuthTag(Buffer.from(tag,"base64url"));return JSON.parse(Buffer.concat([d.update(Buffer.from(body,"base64url")),d.final()]).toString())}
function redirectUri(){if(!APP_URL)throw new Error("Missing APP_URL");return APP_URL+"/api/callback"}
function json(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data))}
function readBody(req){return new Promise((resolve,reject)=>{let s="";req.on("data",c=>{s+=c;if(s.length>20000)reject(new Error("Request too large"))});req.on("end",()=>{try{resolve(s?JSON.parse(s):{})}catch(e){reject(e)}});req.on("error",reject)})}
function getSession(req){const value=cookie(req,"gsc_session");if(!value)throw new Error("Google account is not connected");const s=unseal(value);if(!s.refresh_token||s.exp<Date.now())throw new Error("Session expired. Reconnect Google.");return s}
async function accessToken(session){const body=new URLSearchParams({client_id:need("GOOGLE_CLIENT_ID"),client_secret:need("GOOGLE_CLIENT_SECRET"),refresh_token:session.refresh_token,grant_type:"refresh_token"});const r=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});const d=await r.json();if(!r.ok||!d.access_token)throw new Error(d.error_description||d.error||"Could not refresh Google access");return d.access_token}
async function google(reqUrl,token,options={}){const r=await fetch(reqUrl,{...options,headers:{Authorization:"Bearer "+token,...(options.headers||{})}});const t=await r.text();let d={};try{d=t?JSON.parse(t):{ok:true}}catch{d={message:t}}if(!r.ok)throw new Error(d.error?.message||d.error||d.message||("Google API error "+r.status));return d}
module.exports={SITE_URL,SITEMAP_URL,APP_URL,need,cookie,setCookie,clearCookie,signed,unsign,seal,unseal,redirectUri,json,readBody,getSession,accessToken,google};
