const {all,rank}=require('./names.js'),assert=require('node:assert/strict'),fs=require('node:fs');
assert.equal(all.length,229);assert.equal(new Set(all.map(x=>x.name)).size,229);
assert.equal(rank({q:'luNa'})[0].name,'Luna');
assert.equal(rank({q:'',only:true},new Set(['Shining'])).length,1);
assert(rank({q:'',short:true}).every(x=>x.name.length<=4));
assert.equal(rank({q:'Onyx',color:'Black'})[0].score,1);
for(const file of fs.readdirSync('.',{withFileTypes:true}).filter(x=>x.isDirectory()&&fs.existsSync(x.name+'/index.html'))){
 const html=fs.readFileSync(file.name+'/index.html','utf8');for(const m of html.matchAll(/name=(\w+)(?:&amp;short=1)?#preview/g))assert(all.some(x=>x.name===m[1]),m[1]);
}
console.log('Name filters, favorites and every engraving link passed.');
const {orderNames}=require('./names.js');
const sample=rank({q:'',short:true});
assert(orderNames(sample,'length').every((x,i,a)=>!i||a[i-1].name.length<=x.name.length));
assert(orderNames(sample,'az').every((x,i,a)=>!i||a[i-1].name.localeCompare(x.name)<=0));
assert.deepEqual(orderNames(sample),orderNames(sample));
assert.equal(orderNames(rank({q:'',color:'Black'}),'match')[0].score,1);
assert.equal(orderNames(rank({q:'',color:'Black'}),'match','Onyx')[0].name,'Onyx');
