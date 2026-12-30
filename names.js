'use strict';
const groups=[
['Nature','Earthy','Willow Maple Cedar Clover Fern Aspen Ivy Moss Hazel Sage Juniper Oakley Basil River Meadow Briar Olive Reed Birch Rowan Poppy Dahlia Laurel Pine Flora Blossom Iris Aster Lily Petal'],
['Night sky','Dreamy','Luna Nova Orion Cosmo Comet Astra Moon Star Venus Eclipse Lyra Mars Stella Pluto Sol Aurora Halo Vega Astro Sky Celeste Sunny Rain Dusk Twilight Misty Storm Cloud Dawn Opal'],
['Food','Playful','Mochi Biscuit Honey Pepper Cocoa Toffee Pumpkin Nori Pickles Waffles Bean Taco Chai Ginger Peach Cookie Peanut Maple Latte Sesame Muffin Truffle Cinnamon Dumpling Mango Pancake Miso Boba Tofu Kiwi'],
['Classics','Timeless','Max Bella Lucy Charlie Daisy Molly Jack Sadie Milo Lola Buddy Teddy Toby Ruby Rosie Archie Oscar Sophie Henry Emma Finn Lily Sam Frankie George Louie Grace Ellie Alice Jasper'],
['Little luxuries','Elegant','Pearl Velvet Satin Cashmere Goldie Amber Jade Onyx Ivory Crystal Coco Hugo Dolce Bijou Silk Opal Ruby Belle Louis Duchess Winston Prince Duke Queenie Dior Gem Sterling Chester Cleo Flora'],
['Short calls','Snappy','Pip Kit Dot Bo Rue Joy Ace Bea Gus Rex Lex Lou Mae Kai Rio Ash Jax Zig Blu Nox Fox Poe Sky Zen Nell Max Dex Eve Finn Scout'],
['Storybook','Whimsical','Winnie Pixie Merlin Hobbit Puck Tilly Sprout Wren Button Dobby Cricket Merry Pip Pippa Robin Fable Maple Thimble Pebble Fig Gus Poppy Clover Bunny Wisp Stitch Scout Belle Bear Mouse'],
['Everyday joys','Cheerful','Shining Happy Sunshine Lucky Bubbles Spark Dash Jelly Ziggy Bingo Sunny Bonbon Skippy Bounce Doodle Zoom Poco Jolly Merry Smiley Twinkle Wiggles Noodle Sparkle Socks Tango Zippy Baby Juno Pogo']
];
const palettes={Black:'Onyx Nox Eclipse Pepper Sesame Dusk Cocoa Truffle Ash Midnight',White:'Pearl Ivory Cloud Tofu Snow Lily Opal Moon Mochi Dove',Brown:'Cocoa Toffee Latte Maple Teddy Biscuit Honey Cedar Cinnamon Bean',Golden:'Sunny Goldie Honey Amber Mango Shining Ginger Pumpkin Peach Sunshine',Gray:'Misty Ash Sterling Storm Pebble Dusk Cloud Wisp Opal Sage',Spotted:'Dot Pepper Socks Pickles Poppy Oreo Bubbles Marble Cookie Sesame'};
const personalities={Calm:'Willow Sage Cloud Fern Misty Pearl Lou Mae Honey Moon Velvet Clover',Curious:'Scout Pip Fox Sherlock Puck Wren Nova Kit Comet Robin Cricket Nori',Lively:'Dash Tango Zoom Ziggy Jolly Skippy Pogo Sunny Bounce Joy Spark Bingo',Affectionate:'Teddy Mochi Winnie Honey Buddy Bean Rosie Coco Muffin Bella Louie Toffee'};
const catalog=new Map();
for(const [theme,mood,list] of groups)for(const name of list.split(' '))if(!catalog.has(name))catalog.set(name,{name,theme,mood});
for(const [kind,list] of Object.entries({...palettes,...personalities}))for(const name of list.split(' '))if(!catalog.has(name))catalog.set(name,{name,theme:kind,mood:'Distinctive'});
const all=[...catalog.values()];
function rank(f,saved){
 const contains=(list,n)=>list?.split(' ').includes(n);
 return all.filter(x=>(!f.only||saved.has(x.name))&&x.name.toLowerCase().includes(f.q.toLowerCase().trim())&&(!f.theme||groups.find(g=>g[0]===f.theme)?.[2].split(' ').includes(x.name))&&(!f.short||x.name.length<=4)).map(x=>({...x,score:Number(contains(palettes[f.color],x.name)||false)+Number(contains(personalities[f.trait],x.name)||false)}));
}
// Sort without re-randomising on each keystroke. The optional tie order is
// supplied only by the Shuffle button (and remains stable until the next shuffle).
function orderNames(items, sort='match', preferred='', ties=new Map()){
 const pet=new Set(preferred.split(' '));
 return [...items].sort((a,b)=>{
  if(sort==='az')return a.name.localeCompare(b.name);
  if(sort==='length')return a.name.length-b.name.length||a.name.localeCompare(b.name);
  return b.score-a.score||Number(pet.has(b.name))-Number(pet.has(a.name))||
    (ties.get(a.name)??0)-(ties.get(b.name)??0)||a.name.localeCompare(b.name);
 });
}
if(typeof module!=='undefined')module.exports={all,rank,orderNames};
