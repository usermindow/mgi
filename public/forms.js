(()=>{
async function send(button,data,note){
 button.disabled=true
 note.textContent='Submitting…'
 try{
  const res=await fetch('/api/submit',{method:'POST',headers:{'X-Minerva':'form'},body:data})
  const result=await res.json()
  if(!res.ok)throw Error(result.error)
  note.textContent='Received by Minerva. Reference '+result.id.slice(0,8).toUpperCase()+'. Save this number for follow-up.'
  button.textContent='Submitted'
 }catch(e){note.textContent=e.message||'Please try again.';button.disabled=false}
}
document.querySelectorAll('.enquiry-form').forEach(form=>{
 form.onsubmit=e=>{e.preventDefault();send(form.querySelector('[type=submit]'),new FormData(form),form.querySelector('.enquiry-note'))}
})
const course=document.querySelector('#course')
if(!course||!document.querySelector('#personal'))return
const q=s=>document.querySelector('main '+s)
q('h1+p').textContent='Submit your application for review. Admission is subject to verification.'
q('.admit-row a').remove()
q('#choice+h3+p').textContent='Choose your programme and confirm the current intake with admissions.'
q('#choice+h3+p+.note').textContent='Your application is saved when you submit the final step.'
const steps=[...document.querySelectorAll('main section')]
steps[1].querySelector('p').textContent='Use the spelling on your academic records. Fields marked * are required.'
steps[2].querySelector('p').textContent='Enter your Class 10 details and additional qualifications where applicable.'
steps[3].querySelector('p').textContent='Keep these documents ready for verification.'
steps[3].querySelector('.note p').textContent='I confirm my details are correct and consent to storage and follow-up by Minerva admissions.'
const photo=document.createElement('input')
photo.type='file';photo.accept='image/jpeg,image/png';photo.required=true
q('.photo div').append(' JPEG or PNG, up to 2 MB *',photo)
const inputs=[...document.querySelectorAll('main .fields input,main .fields textarea')]
for(const input of inputs){
 let key=input.parentElement.firstChild.textContent
 const title=input.closest('details')?.querySelector('summary').textContent
 if(title)key=title+' '+key
 input.name=key==='Student mobile'?'Mobile':key==='Email (optional)'?'Email':key
 input.disabled=false;input.placeholder='';input.maxLength=500
 if(input.name==='Email'){input.type='email';input.parentElement.firstChild.textContent='Email'}
 if(input.name==='Date of birth')input.type='date'
 if(input.name==='Mobile'){input.type='tel';input.pattern='[0-9+() \\-]{7,20}'}
 if(/year$/i.test(input.name))input.pattern='[0-9]{4}'
 input.required=['First name','Last name','Mobile','Email','Date of birth','Joining year','Permanent address','Class 10 Institution','Class 10 Passing year'].includes(input.name)
 if(input.required)input.parentElement.firstChild.textContent+=' *'
}
course.required=true
const consent=document.createElement('input')
consent.type='checkbox';consent.required=true
steps[3].querySelector('.note p').prepend(consent,' ')
const note=document.createElement('p')
note.role='status';steps[3].append(note)
const button=q('.step-actions a')
button.removeAttribute('href');button.tabIndex=0;button.role='button';button.textContent='Submit application'
button.onkeydown=e=>{if(e.key==='Enter')button.click()}
button.onclick=()=>{
 if(button.disabled)return
 for(const el of [course,...inputs,photo,consent]){
  if(!el.checkValidity()){
   document.querySelectorAll('main nav button')[steps.indexOf(el.closest('section'))].click()
   if(el.closest('details'))el.closest('details').open=true
   el.reportValidity();return
  }
 }
 const data=new FormData()
 for(const el of inputs)data.set(el.name,el.value)
 data.set('Course',course.selectedOptions[0].text);data.set('Consent','Yes');data.set('kind','Application');data.set('photo',photo.files[0])
 send(button,data,note)
}
})()
