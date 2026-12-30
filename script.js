const DATA=[
["Paper",105,"Cai Lun","China","Communication","Plant-fibre sheets replaced bamboo and silk for writing."],
["Printing press",1440,"Johannes Gutenberg","Germany","Communication","Movable metal type made books cheap for the first time."],
["Telescope",1608,"Hans Lippershey","Netherlands","Science","Opened the sky to astronomy; Galileo improved it a year later."],
["Steam engine",1712,"Thomas Newcomen","England","Transport","Powered pumps, factories, trains and ships for two centuries."],
["Hot air balloon",1783,"Montgolfier brothers","France","Transport","The first human flight, watched by a crowd in Paris."],
["Battery",1800,"Alessandro Volta","Italy","Energy","The voltaic pile gave science its first steady electric current."],
["Photograph",1826,"Nicephore Niepce","France","Communication","The first permanent camera image needed an eight-hour exposure."],
["Telegraph",1837,"Samuel Morse","USA","Communication","Messages crossed continents in minutes using Morse code."],
["Telephone",1876,"Alexander Graham Bell","USA","Communication","The first call asked an assistant to come into the next room."],
["Light bulb",1879,"Thomas Edison","USA","Energy","A practical bulb plus a power system lit whole cities."],
["Automobile",1885,"Karl Benz","Germany","Transport","The Benz Patent-Motorwagen was the first true motor car."],
["X-rays",1895,"Wilhelm Rontgen","Germany","Medicine","Doctors could see inside the body without surgery."],
["Radio",1895,"Guglielmo Marconi","Italy","Communication","Wireless signals soon crossed the Atlantic Ocean."],
["Powered flight",1903,"Wright brothers","USA","Transport","Twelve seconds at Kitty Hawk started the age of aviation."],
["Penicillin",1928,"Alexander Fleming","Scotland","Medicine","A mouldy dish led to the first widely used antibiotic."],
["Television",1927,"Philo Farnsworth","USA","Communication","Electronic TV brought moving pictures into living rooms."],
["Jet engine",1930,"Frank Whittle","England","Transport","Jets made long-distance air travel fast and common."],
["Computer (ENIAC)",1945,"Eckert and Mauchly","USA","Computing","Room-sized, it calculated artillery tables thousands of times faster."],
["Transistor",1947,"Bell Labs team","USA","Computing","Tiny switches replaced vacuum tubes and enabled modern electronics."],
["DNA structure",1953,"Watson, Crick and Franklin","England","Medicine","The double helix explained how life stores information."],
["Laser",1960,"Theodore Maiman","USA","Science","Focused light now cuts, measures, scans and carries data."],
["Internet (ARPANET)",1969,"ARPA researchers","USA","Computing","Four linked computers grew into the global network."],
["Mobile phone",1973,"Martin Cooper","USA","Communication","The first handheld call was made on a New York street."],
["World Wide Web",1989,"Tim Berners-Lee","Switzerland","Computing","Links and browsers turned the internet into the web we use daily."]];
let cat="All",score=0,asked=0;const $=id=>document.getElementById(id);
function draw(){const cats=["All",...new Set(DATA.map(d=>d[4]))];
$("cats").innerHTML=cats.map(c=>'<button class="chip '+(c===cat?"on":"")+'" data-c="'+c+'">'+c+'</button>').join("");
document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{cat=b.dataset.c;draw()});
const q=$("search").value.toLowerCase();let rows=DATA.filter(d=>(cat==="All"||d[4]===cat)&&(d[0]+" "+d[2]+" "+d[3]).toLowerCase().includes(q));
rows.sort((a,b)=>$("sort").value==="old"?a[1]-b[1]:b[1]-a[1]);
$("list").innerHTML=rows.map(d=>'<div class="item"><b>'+d[1]+' - '+d[0]+'</b><p class="muted">'+d[2]+' &middot; '+d[3]+' &middot; '+d[4]+'</p><p>'+d[5]+'</p></div>').join("")||'<p class="muted">No invention matches that search.</p>'}
$("search").addEventListener("input",draw);$("sort").addEventListener("change",draw);
$("quizBtn").onclick=()=>{const d=DATA[Math.floor(Math.random()*DATA.length)];const opts=new Set([d[1]]);while(opts.size<4)opts.add(DATA[Math.floor(Math.random()*DATA.length)][1]);
$("quizQ").textContent="In which year was this invented: "+d[0]+"?";
$("quizOpts").innerHTML=[...opts].sort(()=>Math.random()-.5).map(y=>'<button class="chip" data-y="'+y+'">'+y+'</button>').join("");
document.querySelectorAll("[data-y]").forEach(b=>b.onclick=()=>{asked++;if(+b.dataset.y===d[1]){score++;$("quizQ").textContent="Correct! "+d[0]+" arrived in "+d[1]+"."}else $("quizQ").textContent="Not quite - "+d[0]+" arrived in "+d[1]+".";
$("quizScore").textContent="Score: "+score+" / "+asked;$("quizOpts").innerHTML=""})};
draw();
