// Render the shared header, footer, enquiry dialog, and home hero.
const fs = require('node:fs');
process.chdir(__dirname);
const names = ['header','footer','spotlight','enquiry'];
const parts = names.map(name => {
  const content = fs.readFileSync('components/'+name+'.html','utf8').trim();
  const start = '<!-- shared:'+name+' -->', end = '<!-- /shared:'+name+' -->';
  return {name,start,end,markup:start+'\n'+content+'\n'+end};
});
for(const file of fs.readdirSync('.').filter(f=>f.endsWith('.html'))){
  let html=fs.readFileSync(file,'utf8');
  for(const {name,start,end,markup} of parts){
    if(name==='spotlight' && file!=='index.html') continue;
    if(name==='header'||name==='footer'){
      const a=html.indexOf(start), b=html.indexOf(end);
      if(a<0||b<a) throw Error('Missing '+name+' markers in '+file);
      html=html.slice(0,a)+markup+html.slice(b+end.length);
    }else{
      const a=html.indexOf(start), b=html.indexOf(end);
      if(a>=0&&b>=a) html=html.slice(0,a)+markup+html.slice(b+end.length);
      else if(name==='enquiry'&&!html.includes('data-enquiry-modal')){
        const at=html.lastIndexOf('</body>');
        if(at<0) throw Error('Missing body end in '+file);
        html=html.slice(0,at)+'\n'+markup+'\n'+html.slice(at);
      }
    }
  }
  if(!html.includes('assets/css/enquiry.css'))html=html.replace('</head>','<link rel="stylesheet" href="assets/css/enquiry.css"/>\n</head>');
  if(!html.includes('assets/js/enquiry.js'))html=html.replace('</body>','<script src="assets/js/enquiry.js"></script>\n</body>');
  fs.writeFileSync(file,html);
}
