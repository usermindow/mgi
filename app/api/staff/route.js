import {db} from '../../../lib/data'
import {timingSafeEqual} from 'node:crypto'
export const dynamic='force-dynamic'
async function handle(req){
 const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}
 const expected=Buffer.from('Basic '+Buffer.from('admissions:'+process.env.MGI_PASS).toString('base64'))
 const actual=Buffer.from(req.headers.get('authorization')||'')
 if(!process.env.MGI_PASS||actual.length!==expected.length||!timingSafeEqual(actual,expected))
  return new Response('Staff only',{status:401,headers:{...headers,'WWW-Authenticate':'Basic realm="Minerva staff"'}})
 const conn=db()
 try{
  if(req.method==='POST'){
   const {id,status}=await req.json()
   if(req.headers.get('x-minerva')!=='staff'||!['New','Contacted','Reviewed','Closed'].includes(status))return new Response(null,{status:400})
   conn.prepare('UPDATE entries SET status=? WHERE id=?').run(status,id)
  }
  const photo=new URL(req.url).searchParams.get('photo')
  if(photo){
   const row=conn.prepare('SELECT photo,mime FROM entries WHERE id=?').get(photo)
   return row?.mime?new Response(row.photo,{headers:{...headers,'Content-Type':row.mime}}):new Response(null,{status:404})
  }
  const rows=conn.prepare('SELECT id,created,kind,status,details,mime FROM entries ORDER BY rowid DESC').all()
  return Response.json(rows.map(r=>({...r,details:JSON.parse(r.details)})),{headers})
 }finally{conn.close()}
}
export {handle as GET,handle as POST}
