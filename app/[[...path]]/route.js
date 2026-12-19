import fs from 'node:fs'
import {courses} from '../../lib/data'
export const dynamic='force-dynamic'
export async function GET(req,{params}){
 const {path=[]}=await params
 const file=path[0]||'index.html'
 if(path.length>1||!/^([a-z0-9-]+)\.html$/.test(file)||!fs.existsSync(file))return new Response('Page not found',{status:404})
 let html=fs.readFileSync(file,'utf8')
 for(const key of ['header','footer','enquiry']){
   const start='<!-- shared:'+key+' -->',end='<!-- /shared:'+key+' -->'
   const i=html.indexOf(start),j=html.indexOf(end)
   if(i>=0&&j>i)html=html.slice(0,i)+fs.readFileSync('components/'+key+'.html','utf8')+html.slice(j+end.length)
 }
 html=html.replace(/<form [^>]*class="enquiry-form"[^>]*>/g,'<form class="enquiry-form" method="post" action="/api/submit">')
 .replace(/<select name="Course"[^>]*>[\s\S]*?<\/select>/g,'<select name="Course" required><option value="">Select course</option>'+courses.map(x=>'<option>'+x+'</option>').join('')+'</select>')
 .replace(/<p class="enquiry-note">.*?<\/p>/g,'<p class="enquiry-note" role="status">Your details will be saved for admissions follow-up.</p>')
 .replaceAll('Continue to email ↗','Submit enquiry')
 .replace('</body>','<script src="/forms.js"></script></body>')
 return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8'}})
}
