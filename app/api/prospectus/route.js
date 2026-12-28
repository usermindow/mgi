import {db,courses} from '../../../lib/data'
import {randomUUID} from 'node:crypto'
import {open} from 'node:fs/promises'
import {Readable} from 'node:stream'

export async function POST(req){
 const fail=(error,status=400)=>Response.json({error},{status})
 if(req.headers.get('x-minerva')!=='prospectus'||req.headers.get('content-type')!=='application/json'||Number(req.headers.get('content-length'))>2048)
  return fail('Invalid request.')
 const input=await req.json().catch(()=>null)
 const name=typeof input?.name==='string'?input.name.trim():''
 const mobile=typeof input?.mobile==='string'?input.mobile.replace(/[\s()-]/g,''):''
 if(!/^[\p{L}\p{M}][\p{L}\p{M} .’'-]{1,79}$/u.test(name))return fail('Enter your full name.')
 if(!/^(?:\+91)?[6-9]\d{9}$/.test(mobile))return fail('Enter a valid Indian mobile number.')
 if(!input.consent||input.consent!==true||![...courses,'Still deciding'].includes(input.course))return fail('Select a course and confirm consent.')
 const file=await open('private/minerva-prospectus-2026.pdf','r').catch(()=>null)
 if(!file)return fail('The prospectus is temporarily unavailable. Please try again later.',503)
 try{
  const {size}=await file.stat()
  const details={'Student name':name,Mobile:mobile.slice(-10),Course:input.course,Consent:'Yes','Consent scope':'Prospectus and admissions follow-up',Edition:'2026'}
  const conn=db()
  try{
   conn.prepare('INSERT INTO entries(id,kind,details) VALUES(?,?,?)').run(randomUUID(),'Prospectus',JSON.stringify(details))
  }finally{conn.close()}
  return new Response(Readable.toWeb(file.createReadStream()),{headers:{
   'Content-Type':'application/pdf','Content-Length':String(size),'Cache-Control':'private, no-store',
   'Content-Disposition':'attachment; filename="Minerva-Prospectus-2026.pdf"','X-Content-Type-Options':'nosniff'
  }})
 }catch{
  await file.close()
  return fail('Could not prepare your download. Please try again.',503)
 }
}
