// Run node render-layout.cjs after editing the HTML files in components/.
const fs = require('node:fs');
process.chdir(__dirname);
const parts = ['header','footer','spotlight'].map(name => {
  const content = fs.readFileSync('components/'+name+'.html','utf8').trim();
  const start = '<!-- shared:'+name+' -->', end = '<!-- /shared:'+name+' -->';
  return {name,start,end,markup:start+'\n'+content+'\n'+end};
});
for(const file of fs.readdirSync('.').filter(f=>f.endsWith('.html'))){
  let html=fs.readFileSync(file,'utf8');
  for(const {name,start,end,markup} of parts){
    if(name==="spotlight" && !["index.html","index-2.html","index-3.html"].includes(file)) continue;
    const a=html.indexOf(start), b=html.indexOf(end);
    if(a<0 || b<a) throw Error('Missing layout markers in '+file);
    html=html.slice(0,a)+markup+html.slice(b+end.length);
  }
  fs.writeFileSync(file,html);
}
