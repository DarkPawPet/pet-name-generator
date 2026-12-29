'use strict';
const $=id=>document.getElementById(id),key='darkpawpet.names.v1';
let saved=new Set(),only=false,order=[],limit=9;
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(n=>catalog.has(n)))}catch{}
for(const [id,options] of [['theme',groups.map(g=>g[0])],['color',Object.keys(palettes)],['trait',Object.keys(personalities)]])for(const label of options)$(id).add(new Option(label,label));
const pets={Dog:'Shining Scout Biscuit Teddy Clover Pepper Maple Finn Sunny Willow Bear Buddy',Cat:'Luna Nori Mochi Cleo Miso Pepper Bean Poppy Onyx Olive Pip Nova'};
function update(){
 const f={q:$('search').value,theme:$('theme').value,color:$('color').value,trait:$('trait').value,short:$('short').checked,only};
 order=rank(f,saved).map(x=>({...x,weight:x.score*4+Number(pets[$('pet').value]?.split(' ').includes(x.name)||false)+Math.random()})).sort((a,b)=>b.weight-a.weight);
 limit=9;render();
}
function render(){
 $('favorites').textContent='Favorites ('+saved.size+')';$('favorites').setAttribute('aria-pressed',String(only));
 $('results').replaceChildren();
 $('status').textContent=order.length?(only?'Saved names':'Name ideas')+' · '+Math.min(limit,order.length)+' of '+order.length:only?'No saved names match these filters.':'No matches. Try clearing a filter.';
 for(const x of order.slice(0,limit)){
  let a=document.createElement('article'),is=saved.has(x.name);
  a.innerHTML='<div><div class="row"><h3>'+x.name+'</h3><button class="saved" aria-label="'+(is?'Remove ':'Save ')+x.name+'" aria-pressed="'+is+'">'+(is?'♥':'♡')+'</button></div><p>'+x.theme+' · '+x.mood+'</p></div><div class="cardActions"><button>Preview name</button></div>';
  const [heart,preview]=a.querySelectorAll('button');
  heart.onclick=()=>{if(saved.has(x.name))saved.delete(x.name);else saved.add(x.name);try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{$('notice').textContent='Favorites are available in this tab only.'}
   if(only)order=order.filter(i=>saved.has(i.name));let idx=[...$('results').children].indexOf(a);render();($('results').children[idx]?.querySelector('button')||$('favorites')).focus({preventScroll:true})};
  preview.onclick=()=>{show(x.name);$('preview').scrollIntoView({block:'center'});$('taglink').focus({preventScroll:true})};$('results').append(a)
 }
 $('more').hidden=limit>=order.length;
}
const engravingNames='Willow Maple Cedar Clover Fern Aspen Ivy Moss Hazel Sage Juniper Oakley Basil River Meadow Briar Olive Reed Birch Rowan Poppy Dahlia Laurel Pine Flora Blossom Iris Aster Lily Petal Luna Nova Orion Cosmo Comet Astra Moon Star Venus Eclipse Lyra Mars Stella Pluto Sol Aurora Halo Vega Astro Sky Celeste Sunny Rain Dusk Twilight Misty Storm Cloud Dawn Opal Mochi Biscuit Honey Pepper Cocoa Toffee Pumpkin Nori Pickles Waffles Bean Taco Chai Ginger Peach Cookie Peanut Latte Sesame Muffin Truffle Cinnamon Dumpling Mango Pancake Miso Boba Tofu Kiwi Max Bella Lucy Charlie Daisy Molly Jack Sadie Milo Lola Buddy Teddy Toby Ruby Rosie Archie Oscar Sophie Henry Emma Finn Sam Frankie George Louie Grace Ellie Alice Jasper Pearl Velvet Satin Cashmere Goldie Amber Jade Onyx Ivory Crystal Coco Hugo Dolce Bijou Silk Belle Louis Duchess Winston Prince Duke Queenie Dior Gem Sterling Chester Cleo Pip Kit Dot Bo Rue Joy Ace Bea Gus Rex Lex Lou Mae Kai Rio Ash Jax Zig Blu Nox Fox Poe Zen Nell Dex Eve Scout Winnie Pixie Merlin Hobbit Puck Tilly Sprout Wren Button Dobby Cricket Merry Pippa Robin Fable Thimble Pebble Fig Bunny Wisp Stitch Bear Mouse Shining Happy Sunshine Lucky Bubbles Spark Dash Jelly Ziggy Bingo Bonbon Skippy Bounce Doodle Zoom Poco Jolly Smiley Twinkle Wiggles Noodle Sparkle Socks Tango Zippy Baby Juno Pogo Midnight Snow Dove Oreo Marble Sherlock'.split(' ');
function show(n){$('plate').textContent=n.toUpperCase();$('plate').style.fontSize=Math.min(9,82/n.length)+'cqw';$('chosen').textContent=n;$('copied').textContent='';$('taglink').href='https://tools.darkpawpet.com/'+($('pet').value==='Cat'?'pet-id-tag-engraving.html':'pet-collar-engraving-preview.html')+'#idea-v1-'+engravingNames.indexOf(n);$('taglink').textContent=$('pet').value==='Cat'?'Open ID tag designer':'Open collar designer'}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('chosen').textContent);$('copied').textContent='Name copied.'}catch{$('copied').textContent='Select the name above and copy it manually.'}};
$('filters').oninput=()=>{update();show($('chosen').textContent)};
$('filters').onsubmit=e=>{e.preventDefault();update()};
$('more').onclick=()=>{limit+=9;render()};
$('favorites').onclick=()=>{only=!only;$('filters').reset();update();show($('chosen').textContent)};
$('reset').onclick=()=>{$('filters').reset();only=false;update();show('Shining')};
const params=new URLSearchParams(location.search);if(pets[params.get('pet')])$('pet').value=params.get('pet');if(palettes[params.get('color')])$('color').value=params.get('color');
update();show(catalog.has(params.get('name'))?params.get('name'):'Shining');

