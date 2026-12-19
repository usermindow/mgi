'use client'
import {useState} from 'react'
export default function Admin(){
 const [rows,setRows]=useState(null),[filter,search]=useState(''),[msg,message]=useState('')
 async function load(update){
  const res=await fetch('/api/staff',{method:update?'POST':'GET',headers:{'X-Minerva':'staff'},body:update?JSON.stringify(update):undefined})
  if(!res.ok)return message('Unable to load records. Check access and retry.')
  setRows(await res.json());message('')
 }
 return <main style={{maxWidth:950,margin:'5vh auto',padding:22,fontFamily:'system-ui',color:'#102457'}}>
 <style>{'button,input,select{padding:12px;margin:5px;border:1px solid #bccce6;border-radius:7px}button{background:#234bea;color:white;cursor:pointer}details{padding:18px;background:#f1f5ff;margin:12px 0;overflow-wrap:anywhere}summary{cursor:pointer}dt{font-weight:bold}dd{margin:0 0 10px}'}</style>
 <h1>Minerva admissions</h1><button onClick={()=>load()}>{rows?'Refresh':'Open inbox'}</button>
 <input placeholder="Name, course or reference" onChange={e=>search(e.target.value.toLowerCase())}/><p>{msg}</p>
 {rows?.length===0&&<p>No submissions yet.</p>}
 {rows?.filter(r=>JSON.stringify(r).toLowerCase().includes(filter)).map(r=><details key={r.id}>
 <summary>{r.id.slice(0,8).toUpperCase()} · {r.kind} · {r.details['Student name']||r.details['First name']} · {r.details.Course} · {r.status}</summary>
 <p>{r.created} UTC</p>
 <select value={r.status} onChange={e=>load({id:r.id,status:e.target.value})}>{['New','Contacted','Reviewed','Closed'].map(x=><option key={x}>{x}</option>)}</select>
 {r.mime&&<p><a href={'/api/staff?photo='+r.id}>View passport photo</a></p>}
 <dl>{Object.entries(r.details).map(([k,v])=>v&&<div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
 </details>)}</main>
}
