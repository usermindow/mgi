'use client'
import {useState,useEffect,useRef} from 'react'
import './admin.css'
const statuses=['New','Contacted','Reviewed','Closed']
const name=r=>r.details['Student name']||[r.details['First name'],r.details['Last name']].join(' ')
const ref=r=>r.id.slice(0,8).toUpperCase()
const date=r=>new Date(r.created.replace(' ','T')+'Z').toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})
function download(rows){
 const fields=[...new Set(rows.flatMap(r=>Object.keys(r.details)))]
 const lines=[['Reference','Submitted (IST)','Type','Status',...fields],...rows.map(r=>[ref(r),date(r),r.kind,r.status,...fields.map(k=>r.details[k]||'')])]
 const csv=lines.map(line=>line.map(v=>'"'+String(v).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}))
 a.download='Minerva-admissions.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
export default function Admin(){
 const [rows,set]=useState([]),[busy,wait]=useState(true),[error,warn]=useState(''),[q,search]=useState(''),[kind,tab]=useState(''),[status,filter]=useState(''),[course,choose]=useState(''),[id,select]=useState(''),[page,go]=useState(0)
 const dialog=useRef(null)
 async function load(update){
  wait(true);warn('')
  try{
   const res=await fetch('/api/staff',{cache:'no-store',method:update?'POST':'GET',headers:{'X-Minerva':'staff'},body:update?JSON.stringify(update):undefined})
   if(!res.ok)throw Error()
   set(await res.json());go(0)
  }catch{warn(update?'Status could not be saved. Please retry.':'Could not load records. Refresh to retry.')}
  finally{wait(false)}
 }
 useEffect(()=>{load()},[])
 const active=rows.find(r=>r.id===id)
 const matching=rows.filter(r=>(!kind||kind===r.kind)&&(!status||r.status===status)&&(!course||r.details.Course===course)&&[r.id,r.status,name(r),...Object.values(r.details)].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 function reset(k='',s=''){tab(k);filter(s);choose('');search('');go(0)}
 const metrics=[['All submissions','',''],['Enquiries','Enquiry',''],['Applications','Application',''],['Awaiting contact','','New']]
 const menu=useRef(null)
 const links=[['Dashboard','',''],...metrics.slice(1,3),['Prospectus Requests','Prospectus',''],metrics[3],...statuses.slice(1).map(s=>[s,'',s])]
 const current=links.find(([,k,s])=>kind?k===kind:s===status&&!k)[0]
 const icons=['M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M2 5h20v14H2z M2 5l10 8 10-8','M5 2h10l4 4v16H5z M9 11h6M9 15h6','M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l4 2','M4 3h5l1 5-3 2q2 5 7 7l2-3 5 1v5Q5 22 3 4z','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M8 12l3 3 5-6','M3 4h18v4H3z M5 8v12h14V8 M10 12h4']
 const sidebar=<div className="menuList" role="navigation" aria-label="Admissions">
 {links.map(([label,k,s],i)=><div key={label}>
 {(i===0||i===4)&&<small>{i?'Follow-up':'Workspace'}</small>}
 <button aria-current={current===label?'page':undefined} onClick={()=>{reset(k,s);menu.current.close();window.scrollTo(0,0)}}>
 <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={icons[i]}/></svg>
 {label}<span>{busy?'…':rows.filter(r=>(!k||r.kind===k)&&(!s||r.status===s)).length}</span></button></div>)}
 </div>
 return <>
 <aside className="rail"><img src="/assets/img/logo/minerva-blue.svg" alt="Minerva Group of Institutions"/>{sidebar}</aside>
 <dialog className="mobileRail" ref={menu} aria-label="Admissions menu" onClick={e=>{if(e.target===menu.current)menu.current.close()}}><button onClick={()=>menu.current.close()}>Close ×</button>{sidebar}</dialog>
 <header><button className="toggle" onClick={()=>menu.current.showModal()}>☰ Menu</button><small>MINERVA / STAFF PORTAL</small><a href="/" target="_blank">View website ↗</a><b>Admissions team</b></header>
 <main><section><div><h1>{current==='Dashboard'?'Admissions dashboard':current}</h1></div>
 <button disabled={busy} onClick={()=>load()}>↻ Refresh</button><button className="primary" disabled={!matching.length||busy} onClick={()=>download(matching)}>↓ Export CSV</button></section>
 <nav>{metrics.map(([title,k,s],i)=><button key={title} aria-pressed={kind===k&&status===s} onClick={()=>reset(k,s)}><i>{['▦','✉','▤','◷'][i]}</i>{title}<strong>{busy?'…':rows.filter(r=>(!k||k===r.kind)&&(!s||s===r.status)).length}</strong></button>)}</nav>
 <article><section><h2>{current==='Dashboard'?'Student records':current} · {matching.length}</h2><button onClick={()=>reset(kind)}>Clear filters</button></section>
 <section className="filters"><input type="search" aria-label="Find a student" placeholder="Search name, mobile, email or reference" value={q} onChange={e=>{search(e.target.value);go(0)}}/>
 <select aria-label="Course" value={course} onChange={e=>{choose(e.target.value);go(0)}}><option value="">All courses</option>{[...new Set(rows.map(r=>r.details.Course))].sort().map(x=><option key={x}>{x}</option>)}</select>
 <select aria-label="Status" value={status} onChange={e=>{filter(e.target.value);go(0)}}><option value="">All statuses</option>{statuses.map(x=><option key={x}>{x}</option>)}</select></section>
 {error&&<p role="alert">{error}</p>}
 <div className="scroll"><table><thead><tr>{['Student / Ref','Contact','Course','Type','Received · IST','Status','Profile'].map(t=><th key={t}>{t}</th>)}</tr></thead>
 <tbody>{matching.slice(page*15,page*15+15).map(r=><tr key={r.id}><td><b>{name(r)}</b><br/>{ref(r)}</td><td><a href={'tel:'+r.details.Mobile}>{r.details.Mobile}</a><br/>{r.details.Email}</td><td>{r.details.Course}</td><td>{r.kind}</td><td>{date(r)}</td><td><em className={r.status}>{r.status}</em></td><td><button onClick={()=>{select(r.id);dialog.current.showModal()}}>View →</button></td></tr>)}</tbody></table></div>
 {!matching.length&&!error&&<div className="empty"><i>✉</i><h2>{busy?'Loading records…':rows.length?'No matching students':'No submissions yet'}</h2><p>{rows.length?'Try another search or clear the filters.':'Student details appear here after an enquiry, prospectus request or application is submitted.'}</p></div>}
 {matching.length>15&&<section><button disabled={!page} onClick={()=>go(page-1)}>Previous</button> Page {page+1} of {Math.ceil(matching.length/15)} <button disabled={(page+1)*15>=matching.length} onClick={()=>go(page+1)}>Next</button></section>}
 </article></main>
 <dialog ref={dialog} aria-label="Student profile">{active&&<><section><small>{active.kind} · {ref(active)}</small><button onClick={()=>dialog.current.close()}>Close ×</button></section>
 {active.mime&&<img className="photo" src={'/api/staff?photo='+active.id} alt="Passport"/>}
 <h2>{name(active)}</h2><p>{active.details.Course}</p><p>{date(active)} IST</p>
 <section><a href={'tel:'+active.details.Mobile}>Call student</a><a href={'mailto:'+active.details.Email}>Email student</a>
 <select aria-label="Update status" disabled={busy} value={active.status} onChange={e=>load({id,status:e.target.value})}>{statuses.map(x=><option key={x}>{x}</option>)}</select></section>
 {error&&<p role="alert">{error}</p>}
 <dl>{Object.entries(active.details).filter(([k,v])=>v&&k!=='kind').map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></>}</dialog></>
}

