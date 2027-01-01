'use strict';
const $=id=>document.getElementById(id),key='darkpawpet.names.v1';
let saved=new Set(),only=false,order=[],limit=9,ties=new Map();
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(n=>catalog.has(n)))}catch{}
for(const [id,options] of [['theme',groups.map(g=>g[0])],['color',Object.keys(palettes)],['trait',Object.keys(personalities)]])for(const label of options)$(id).add(new Option(label,label));
const pets={Dog:'Shining Scout Biscuit Teddy Clover Pepper Maple Finn Sunny Willow Bear Buddy',Cat:'Luna Nori Mochi Cleo Miso Pepper Bean Poppy Onyx Olive Pip Nova'};
function update(){
 const f={q:$('search').value,theme:$('theme').value,color:$('color').value,trait:$('trait').value,short:$('short').checked,only};
 order=orderNames(rank(f,saved),$('sort').value,pets[$('pet').value]||'',ties);
 limit=9;render();
}
function render(){
 refreshFavorites()
 $('copyFavorites').disabled=!saved.size;
 $('favorites').textContent='Favorites ('+saved.size+')';$('favorites').setAttribute('aria-pressed',String(only));
 $('results').replaceChildren();
 $('status').textContent=order.length?(only?'Saved names':'Name ideas')+' · '+Math.min(limit,order.length)+' of '+order.length:only?'No saved names match these filters.':'No matches. Try clearing a filter.';
 for(const x of order.slice(0,limit)){
  let a=document.createElement('article'),is=saved.has(x.name);
  a.innerHTML='<div><div class="row"><h3>'+x.name+'</h3><button class="saved" aria-label="'+(is?'Remove ':'Save ')+x.name+'" aria-pressed="'+is+'">'+(is?'♥':'♡')+'</button></div><p>'+x.theme+' · '+x.mood+'</p></div><div class="cardActions"><button>Preview name</button></div>';
  const [heart,preview]=a.querySelectorAll('button');
  heart.onclick=()=>{if(saved.has(x.name))saved.delete(x.name);else saved.add(x.name);$('favoritesStatus').textContent='';$('favoritesManual').hidden=true;$('favoritesManual').value='';try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{$('notice').textContent='Favorites are available in this tab only.'}
   if(only)order=order.filter(i=>saved.has(i.name));let idx=[...$('results').children].indexOf(a);render();($('results').children[idx]?.querySelector('button')||$('favorites')).focus({preventScroll:true})};
  preview.onclick=()=>{show(x.name);$('preview').scrollIntoView({block:'center'});$('taglink').focus({preventScroll:true})};$('results').append(a)
 }
 $('more').hidden=limit>=order.length;
}
const engravingNames='Willow Maple Cedar Clover Fern Aspen Ivy Moss Hazel Sage Juniper Oakley Basil River Meadow Briar Olive Reed Birch Rowan Poppy Dahlia Laurel Pine Flora Blossom Iris Aster Lily Petal Luna Nova Orion Cosmo Comet Astra Moon Star Venus Eclipse Lyra Mars Stella Pluto Sol Aurora Halo Vega Astro Sky Celeste Sunny Rain Dusk Twilight Misty Storm Cloud Dawn Opal Mochi Biscuit Honey Pepper Cocoa Toffee Pumpkin Nori Pickles Waffles Bean Taco Chai Ginger Peach Cookie Peanut Latte Sesame Muffin Truffle Cinnamon Dumpling Mango Pancake Miso Boba Tofu Kiwi Max Bella Lucy Charlie Daisy Molly Jack Sadie Milo Lola Buddy Teddy Toby Ruby Rosie Archie Oscar Sophie Henry Emma Finn Sam Frankie George Louie Grace Ellie Alice Jasper Pearl Velvet Satin Cashmere Goldie Amber Jade Onyx Ivory Crystal Coco Hugo Dolce Bijou Silk Belle Louis Duchess Winston Prince Duke Queenie Dior Gem Sterling Chester Cleo Pip Kit Dot Bo Rue Joy Ace Bea Gus Rex Lex Lou Mae Kai Rio Ash Jax Zig Blu Nox Fox Poe Zen Nell Dex Eve Scout Winnie Pixie Merlin Hobbit Puck Tilly Sprout Wren Button Dobby Cricket Merry Pippa Robin Fable Thimble Pebble Fig Bunny Wisp Stitch Bear Mouse Shining Happy Sunshine Lucky Bubbles Spark Dash Jelly Ziggy Bingo Bonbon Skippy Bounce Doodle Zoom Poco Jolly Smiley Twinkle Wiggles Noodle Sparkle Socks Tango Zippy Baby Juno Pogo Midnight Snow Dove Oreo Marble Sherlock'.split(' ');
function refreshFavorites(){
 const group=$('favoriteList')
 if(!group)return
 $('compareNames').hidden=saved.size<2
 group.replaceChildren()
 if(saved.size<2)return
 for(const candidate of saved){
  const btn=document.createElement('button')
  btn.type='button';btn.textContent=candidate
  btn.setAttribute('aria-pressed',candidate===$('chosen').textContent)
  btn.onclick=()=>show(candidate);group.append(btn)
 }
}
function show(n){
 const cat=$('pet').value==='Cat',idea=engravingNames.indexOf(n)
 const link=$('tryName')
 if(link){
  link.hidden=idea<0
  link.href=cat?'https://tools.darkpawpet.com/cat-collar-harness-size-calculator.html':'https://go.darkpawpet.com/#engrave-starry/green/idea-v1-'+idea
  link.textContent=cat?'Check cat sizes':'Try '+n+' on a dog in 3D'
  $('nameTip').textContent=n+' · '+n.length+' letters. '+(cat?'See the name on an ID tag or check the fit of a cat collar.':'Compare how the name fits a buckle, a plate or a reflective strip.')
  for(const btn of $('favoriteList').children)btn.setAttribute('aria-pressed',btn.textContent===n)
 }
 $('plate').textContent=n.toUpperCase();$('plate').style.fontSize=Math.min(9,82/n.length)+'cqw';$('chosen').textContent=n;$('copied').textContent='';$('taglink').href='https://tools.darkpawpet.com/'+($('pet').value==='Cat'?'pet-id-tag-engraving.html':'pet-collar-engraving-preview.html')+'#idea-v1-'+engravingNames.indexOf(n);$('taglink').textContent=$('pet').value==='Cat'?'Open ID tag designer':'Open collar designer'}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('chosen').textContent);$('copied').textContent='Name copied.'}catch{$('copied').textContent='Select the name above and copy it manually.'}};
$('filters').oninput=()=>{update();show($('chosen').textContent)};
$('filters').onsubmit=e=>{e.preventDefault();$('sort').value='match';ties=new Map(all.map(x=>[x.name,Math.random()]));update()};
$('more').onclick=()=>{limit+=9;render()};
$('favorites').onclick=()=>{only=!only;update();show($('chosen').textContent)};
$('reset').onclick=()=>{$('filters').reset();only=false;ties=new Map();update();show('Shining')};
$('copyFavorites').onclick=async()=>{
 const list=[...saved].sort((a,b)=>a.localeCompare(b));
 if(!list.length)return;
 const text=list.join('\n'), manual=$('favoritesManual'),status=$('favoritesStatus');
 manual.hidden=true;manual.value='';
 try{await navigator.clipboard.writeText(text);status.textContent=list.length+' saved names copied.'}
 catch{manual.value=text;manual.hidden=false;manual.focus();manual.select();status.textContent='Select and copy your list below.'}
};
const params=new URLSearchParams(location.search);if(pets[params.get('pet')])$('pet').value=params.get('pet');if(palettes[params.get('color')])$('color').value=params.get('color');if(params.get('short')==='1'){$('short').checked=true;$('sort').value='length';}
update();show(catalog.has(params.get('name'))?params.get('name'):'Shining');

