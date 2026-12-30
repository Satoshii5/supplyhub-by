const cors = (origin, allowed) => ({
  "Access-Control-Allow-Origin": allowed || origin || "null",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});
export default {
 async fetch(request, env) {
  const origin=request.headers.get("Origin")||"";
  const allowed=(env.ALLOWED_ORIGIN||"").split(",").map(x=>x.trim()).filter(Boolean);
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers:cors(origin,allowed.includes(origin)?origin:allowed[0])});
  if(request.method!=="POST"||new URL(request.url).pathname!=="/api/leads") return new Response("Not found",{status:404});
  if(allowed.length&&!allowed.includes(origin)) return Response.json({error:"Origin not allowed"},{status:403});
  let body; try{body=await request.json()}catch{return Response.json({error:"Invalid JSON"},{status:400})}
  const fields=["kind","company","name","contact","message"];
  for(const f of fields) if(typeof body[f]!=="string") return Response.json({error:`Invalid ${f}`},{status:400});
  if(!["buyer","supplier"].includes(body.kind)||!body.company.trim()||!body.name.trim()||!body.contact.trim()) return Response.json({error:"Required fields missing"},{status:400});
  if(body.company.length>120||body.name.length>100||body.contact.length>120||body.message.length>1500) return Response.json({error:"Input too long"},{status:400});
  const id=crypto.randomUUID();
  await env.DB.prepare("INSERT INTO leads (id,kind,company,contact_name,contact,message) VALUES (?,?,?,?,?,?)")
   .bind(id,body.kind,body.company.trim(),body.name.trim(),body.contact.trim(),body.message.trim()).run();
  return Response.json({ok:true,id},{status:201,headers:cors(origin,origin)});
 }
};