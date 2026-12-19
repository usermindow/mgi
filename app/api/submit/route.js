import {db,courses} from '../../../lib/data'
import {randomUUID} from 'node:crypto'
export async function POST(req){
 const fail=error=>Response.json({error},{status:400})
 if(req.headers.get('x-minerva')!=='form'||Number(req.headers.get('content-length'))>2200000)return fail('Invalid submission')
 const form=await req.formData()
 const application=form.get('kind')==='Application'
 const info=Object.create(null)
 for(const [key,value] of form){
  if(typeof value!=='string')continue
  if(key.length>65||value.length>800||Object.keys(info).length>50)return fail('Please shorten your entry.')
  info[key]=value.trim()
 }
 const fields=application?['First name','Last name','Date of birth','Joining year','Permanent address','Class 10 Institution','Class 10 Passing year']:['Student name','City','State']
 if(fields.some(k=>!info[k])||info.Consent!=='Yes'||!courses.includes(info.Course))return fail('Complete all required fields and consent.')
 if(!/^\+?[0-9 ()-]{7,20}$/.test(info.Mobile)||info.Mobile.replace(/\D/g,'').length<7||!/^\S+@\S+\.\S+$/.test(info.Email))return fail('Check the mobile number and email address.')
 let photo=null,mime=null
 if(application){
  const file=form.get('photo')
  if(!file?.size||file.size>2097152)return fail('Select a passport photo up to 2 MB.')
  photo=Buffer.from(await file.arrayBuffer())
  mime=photo.subarray(0,3).toString('hex')==='ffd8ff'?'image/jpeg':photo.subarray(0,8).toString('hex')==='89504e470d0a1a0a'?'image/png':null
  if(!mime)return fail('Use a JPEG or PNG photo.')
 }
 const id=randomUUID()
 const conn=db()
 try{conn.prepare('INSERT INTO entries(id,kind,details,photo,mime) VALUES(?,?,?,?,?)').run(id,application?'Application':'Enquiry',JSON.stringify(info),photo,mime)}finally{conn.close()}
 return Response.json({id})
}
