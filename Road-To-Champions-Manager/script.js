const REAL_NAMES = [
  "Pedro","Arrascaeta","Raphael Veiga","Hulk","Lucas Moura","Calleri","Gerson",
  "Haaland","Salah","Saka","De Bruyne","Son","Cole Palmer",
  "Vinícius Jr","Rodrygo","Bellingham","Lewandowski","Pedri",
  "Harry Kane","Musiala","Wirtz","Sané",
  "Lautaro","Leão","Dybala","Vlahovic","Barella"
];

const GENERIC = ["Lucas Silva","João Pedro","Rafael Souza","Bruno Lima","Miguel Santos","Arthur Costa","Enzo Martins","Caio Almeida"];

let game = {
  club:"",
  league:"",
  season:1,
  round:0,
  maxRounds:11,
  money:80,
  rep:50,
  squad:[],
  market:[],
  academy:[],
  table:[],
  news:[],
  calendar:[],
  libertadoresChampion:null,
  sponsor:null,
  stadium:{name:"Estádio Municipal",capacity:25000,level:1},
  training:1,
  tactic:"4-3-3",
  playing:false
};

const $ = id => document.getElementById(id);

window.onload = () => {
  Object.keys(LEAGUES).forEach(l=>{
    $("leagueSelect").innerHTML += `<option>${l}</option>`;
  });

  $("leagueSelect").onchange = fillClubs;
  $("startBtn").onclick = startGame;
  $("playBtn").onclick = playMatch;
  $("endSeasonBtn").onclick = endSeason;

  document.querySelectorAll("nav button").forEach(btn=>{
    btn.onclick = () => showPage(btn.dataset.page);
  });

  fillClubs();
};

function fillClubs(){
  $("clubSelect").innerHTML = "";
  LEAGUES[$("leagueSelect").value].forEach(c=>{
    $("clubSelect").innerHTML += `<option>${c}</option>`;
  });
}

function startGame(){
  game.league = $("leagueSelect").value;
  game.club = $("clubSelect").value;
  game.maxRounds = LEAGUES[game.league].length - 1;
  game.round = 0;
  game.money = 80;
  game.rep = 50;
  game.squad = makeSquad();
  game.market = makeMarket();
  game.academy = makeAcademy();
 game.calendar = [];
game.libertadoresChampion = null;

if(typeof generateCompetitionCalendar === "function"){
  generateCompetitionCalendar();
}
  game.libertadoresChampion = null;
generateCompetitionCalendar();
renderCalendar();
  makeTable();
  generateCompetitionCalendar();
  addNews(`Você assinou contrato com o ${game.club}.`);
  addNews(`A diretoria espera uma boa temporada na ${game.league}.`);

  $("menu").classList.remove("active");
  $("game").classList.add("active");

  updateAll();renderCalendar();
  drawEmptyField();
  renderCalendar();
}

function showPage(id){
  document.querySelectorAll(".page").forEach(p=>{
    p.classList.remove("active");
  });

  const page = document.getElementById(id);

  if(page){
    page.classList.add("active");
  }

  if(id === "calendar"){
    renderCalendar();
  }
}
function randomName(){
  return Math.random() < .55
  ? REAL_NAMES[Math.floor(Math.random()*REAL_NAMES.length)]
  : GENERIC[Math.floor(Math.random()*GENERIC.length)] + " " + Math.floor(Math.random()*99);
}

function makePlayer(base=70){
  let ovr = Math.max(50,Math.min(94,base + Math.floor(Math.random()*18)-8));
  return {
    name:randomName(),
    age:17+Math.floor(Math.random()*18),
    ovr,
    pot:Math.min(99,ovr+Math.floor(Math.random()*15)),
    value:Math.floor(ovr*1.7),
    salary:Math.floor(ovr*.12),
    morale:60+Math.floor(Math.random()*40),
    goals:0,
    contract:1+Math.floor(Math.random()*4),
    injury:0
  };
}

function makeSquad(){
  if(REAL_SQUADS[game.club]){
    return REAL_SQUADS[game.club].map(name => makePlayerFromName(name));
  }

  return Array.from({length:18},()=>makePlayer(72));
}

function makePlayerFromName(name){
  const base = 65 + Math.floor(Math.random() * 25);

  return {
    name,
    age:18 + Math.floor(Math.random() * 17),
    ovr:base,
    pot:Math.min(99, base + Math.floor(Math.random() * 12)),
    value:Math.floor(base * 1.7),
    salary:Math.floor(base * 0.12),
    morale:70 + Math.floor(Math.random() * 30),
    goals:0,
    contract:2 + Math.floor(Math.random() * 4),
    injury:0
  };
}

function makeMarket(){
  return Array.from({length:30},()=>makePlayer(68+Math.floor(Math.random()*15)));
}

function makeAcademy(){
  return Array.from({length:8},()=>({
    ...makePlayer(55),
    age:15+Math.floor(Math.random()*3),
    pot:78+Math.floor(Math.random()*20),
    value:5
  }));
}

function makeTable(){
  game.table = LEAGUES[game.league].map(team=>({
    team,pts:0,j:0,v:0,e:0,d:0,gp:0,gc:0
  }));
}

function teamPower(){
  let available = game.squad.filter(p=>p.injury<=0);
  let avg = available.reduce((a,p)=>a+p.ovr+(p.morale/20),0)/available.length;
  return Math.floor(avg + game.training*2);
}

function updateAll(){
    if(typeof renderCalendar === "function"){
  renderCalendar();
}
  $("clubName").innerText = game.club;
  $("season").innerText = game.season;
  $("round").innerText = game.round;
  $("maxRounds").innerText = game.maxRounds;
  $("money").innerText = game.money;
  $("rep").innerText = game.rep;

  renderSquad();
  renderMarket();
  renderAcademy();
  renderTraining();
  renderStadium();
  renderSponsors();
  renderTable();
  renderNews();

  $("endSeasonBtn").classList.toggle("hidden", game.round < game.maxRounds);
  $("playBtn").classList.toggle("hidden", game.round >= game.maxRounds);
}

function cardPlayer(p, extra=""){
  return `
  <div class="player">
    <b>${p.name}</b>
    <div class="stats">
      <span class="stat">OVR ${p.ovr}</span>
      <span class="stat gold">POT ${p.pot}</span>
      <span class="stat">${p.age} anos</span>
      <span class="stat">R$ ${p.value} mi</span>
      <span class="stat">Moral ${p.morale}</span>
      <span class="stat">Contrato ${p.contract}</span>
    </div>
    ${extra}
  </div>`;
}

function renderSquad(){
  $("squadList").innerHTML = `<p>Força do time: <b class="good">${teamPower()}</b></p>` +
  game.squad.map((p,i)=>cardPlayer(p,`
    <button onclick="sellPlayer(${i})">Vender</button>
    <button onclick="renew(${i})">Renovar</button>
  `)).join("");
}

function renderMarket(){
  $("marketList").innerHTML = `<div class="grid">` + game.market.map((p,i)=>cardPlayer(p,`
    <button onclick="buyPlayer(${i})">Comprar</button>
  `)).join("") + `</div>`;
}

function renderAcademy(){
  $("academyList").innerHTML = game.academy.map((p,i)=>cardPlayer(p,`
    <button onclick="promote(${i})">Promover ao profissional</button>
  `)).join("");
}

function renderTraining(){
  $("trainingList").innerHTML = `
  <div class="card">
    <h3>Centro de treinamento nível ${game.training}</h3>
    <p>Melhora evolução e força do elenco.</p>
    <button onclick="trainTeam()">Treinar elenco</button>
    <button onclick="upgradeTraining()">Melhorar CT - R$ ${game.training*20} mi</button>
  </div>
  <div class="card">
    <h3>Tática atual: ${game.tactic}</h3>
    <button onclick="setTactic('4-3-3')">4-3-3 Ofensivo</button>
    <button onclick="setTactic('4-4-2')">4-4-2 Equilibrado</button>
    <button onclick="setTactic('3-5-2')">3-5-2 Posse</button>
  </div>`;
}

function renderStadium(){
  $("stadiumInfo").innerHTML = `
  <div class="card">
    <h3>${game.stadium.name}</h3>
    <p>Capacidade: ${game.stadium.capacity}</p>
    <p>Nível: ${game.stadium.level}</p>
    <button onclick="upgradeStadium()">Melhorar estádio - R$ ${game.stadium.level*25} mi</button>
  </div>`;
}

function renderSponsors(){
  const sponsors = [
    ["Nike",25],["Adidas",22],["Puma",18],["Umbro",12]
  ];

  $("sponsorList").innerHTML = sponsors.map(s=>`
  <div class="team">
    <h3>${s[0]}</h3>
    <p>Bônus: R$ ${s[1]} mi</p>
    <button onclick="signSponsor('${s[0]}',${s[1]})">Assinar</button>
  </div>`).join("");
}

function renderTable(){
  let sorted = [...game.table].sort((a,b)=>b.pts-a.pts || (b.gp-b.gc)-(a.gp-a.gc));
  $("tableList").innerHTML = `
  <table>
    <tr><th>#</th><th>Clube</th><th>Pts</th><th>J</th><th>GP</th><th>GC</th></tr>
    ${sorted.map((t,i)=>`
      <tr>
        <td>${i+1}</td>
        <td>${t.team}</td>
        <td>${t.pts}</td>
        <td>${t.j}</td>
        <td>${t.gp}</td>
        <td>${t.gc}</td>
      </tr>`).join("")}
  </table>`;
}

function addNews(text){
  game.news.unshift(text);
  if(game.news.length>20) game.news.pop();
}

function renderNews(){
  $("news").innerHTML = game.news.map(n=>`<div class="news">${n}</div>`).join("");
}

function buyPlayer(i){
  let p = game.market[i];
  if(game.money < p.value) return alert("Dinheiro insuficiente.");
  game.money -= p.value;
  game.squad.push(p);
  game.market.splice(i,1);
  addNews(`${game.club} contratou ${p.name} por R$ ${p.value} mi.`);
  updateAll();
}

function sellPlayer(i){
  if(game.squad.length<=11) return alert("Você precisa manter pelo menos 11 jogadores.");
  let p = game.squad[i];
  game.money += p.value;
  game.squad.splice(i,1);
  addNews(`${p.name} foi vendido por R$ ${p.value} mi.`);
  updateAll();
}

function renew(i){
  let p = game.squad[i];
  let cost = p.salary*2;
  if(game.money<cost) return alert("Dinheiro insuficiente.");
  game.money -= cost;
  p.contract += 2;
  p.morale += 10;
  addNews(`${p.name} renovou contrato.`);
  updateAll();
}

function promote(i){
  let p = game.academy[i];
  game.squad.push(p);
  game.academy.splice(i,1);
  addNews(`${p.name} foi promovido da base.`);
  updateAll();
}

function trainTeam(){
  game.squad.forEach(p=>{
    if(p.ovr<p.pot && Math.random()<.45) p.ovr++;
    p.morale = Math.min(100,p.morale+3);
  });
  addNews(`Treino concluído. O elenco evoluiu.`);
  updateAll();
}

function upgradeTraining(){
  let cost = game.training*20;
  if(game.money<cost) return alert("Dinheiro insuficiente.");
  game.money -= cost;
  game.training++;
  addNews(`Centro de treinamento melhorado para nível ${game.training}.`);
  updateAll();
}

function setTactic(t){
  game.tactic = t;
  addNews(`Nova tática definida: ${t}.`);
  updateAll();
}

function upgradeStadium(){
  let cost = game.stadium.level*25;
  if(game.money<cost) return alert("Dinheiro insuficiente.");
  game.money -= cost;
  game.stadium.level++;
  game.stadium.capacity += 8000;
  addNews(`Estádio ampliado para ${game.stadium.capacity} lugares.`);
  updateAll();
}

function signSponsor(name,bonus){
  if(game.sponsor) return alert("Você já tem patrocinador nesta temporada.");
  game.sponsor = name;
  game.money += bonus;
  addNews(`${game.club} assinou com ${name}. +R$ ${bonus} mi.`);
  updateAll();
}

async function playMatch(){
  if(game.playing) return;
  if(game.round>=game.maxRounds) return;

  game.playing = true;
  $("playBtn").disabled = true;

  let rivals = LEAGUES[game.league].filter(c=>c!==game.club);
  let rival = rivals[game.round];

  $("homeTeam").innerText = game.club;
  $("awayTeam").innerText = rival;
  $("score").innerText = "0 x 0";
  $("events").innerHTML = "";

  let myGoals=0, rivalGoals=0;
  let myPower = teamPower();
  let rivalPower = 62 + Math.floor(Math.random()*28);

  for(let min=1; min<=90; min++){
    await wait(35);
    $("minute").innerText = min + "'";
    drawMatch(min,myGoals,rivalGoals);

    let myChance = .018 + (myPower-rivalPower)/3000;
    let rivalChance = .018 + (rivalPower-myPower)/3000;

    if(Math.random()<myChance){
      myGoals++;
      let scorer = game.squad[Math.floor(Math.random()*game.squad.length)];
      scorer.goals++;
      addEvent(`${min}' ⚽ GOL! ${scorer.name}`);
    }

    if(Math.random()<rivalChance){
      rivalGoals++;
      addEvent(`${min}' ⚽ Gol do ${rival}`);
    }

    $("score").innerText = `${myGoals} x ${rivalGoals}`;
  }

  updateTable(game.club,rival,myGoals,rivalGoals);

  if(myGoals>rivalGoals){
    game.rep += 4;
    game.money += 5;
    addNews(`Vitória! ${game.club} ${myGoals} x ${rivalGoals} ${rival}.`);
  }else if(myGoals<rivalGoals){
    game.rep -= 3;
    addNews(`Derrota: ${game.club} ${myGoals} x ${rivalGoals} ${rival}.`);
  }else{
    game.rep += 1;
    game.money += 2;
    addNews(`Empate: ${game.club} ${myGoals} x ${rivalGoals} ${rival}.`);
  }

  game.rep = Math.max(0,Math.min(100,game.rep));
  game.round++;
  game.playing = false;
  $("playBtn").disabled = false;

  updateAll();
}

function addEvent(text){
  $("events").innerHTML = `<div class="event">${text}</div>` + $("events").innerHTML;
}

function updateTable(a,b,ga,gb){
  let A = game.table.find(t=>t.team===a);
  let B = game.table.find(t=>t.team===b);

  A.j++; B.j++;
  A.gp+=ga; A.gc+=gb;
  B.gp+=gb; B.gc+=ga;

  if(ga>gb){A.pts+=3;A.v++;B.d++;}
  else if(ga<gb){B.pts+=3;B.v++;A.d++;}
  else{A.pts++;B.pts++;A.e++;B.e++;}
}

function endSeason(){
  let sorted = [...game.table].sort((a,b)=>b.pts-a.pts);
  let pos = sorted.findIndex(t=>t.team===game.club)+1;

  if(pos===1){
    game.rep += 18;
    game.money += 70;
    addNews(`🏆 ${game.club} foi campeão da ${game.league}!`);
  }else if(pos<=4){
    game.rep += 8;
    game.money += 35;
    addNews(`${game.club} terminou em ${pos}º e se classificou para torneio continental.`);
  }else{
    game.money += 15;
    addNews(`${game.club} terminou em ${pos}º lugar.`);
  }

  let best = [...game.squad].sort((a,b)=>b.ovr-a.ovr)[0];
  addNews(`🏅 Bola de Ouro da temporada: ${best.name}.`);

  receiveOffers();

  game.season++;
  game.round=0;
  game.sponsor=null;
  game.market=makeMarket();
  game.academy=makeAcademy();
  game.squad.forEach(p=>{
    if(p.ovr<p.pot && Math.random()<.5) p.ovr++;
    p.contract--;
  });
  game.squad = game.squad.filter(p=>p.contract>0);
  makeTable();

  updateAll();
}

function receiveOffers(){
  let all = [];
  Object.keys(LEAGUES).forEach(l=>{
    LEAGUES[l].forEach(c=>all.push({league:l,club:c}));
  });

  let offers = all.sort(()=>Math.random()-.5).slice(0,4);
  $("offerList").innerHTML = offers.map(o=>`
    <div class="team">
      <h3>${o.club}</h3>
      <p>${o.league}</p>
      <button onclick="acceptOffer('${o.league}','${o.club}')">Aceitar</button>
    </div>
  `).join("");

  $("offers").classList.remove("hidden");
}

function acceptOffer(league,club){
  game.league=league;
  game.club=club;
  game.maxRounds=LEAGUES[league].length-1;
  game.round=0;
  game.squad=makeSquad();
  game.market=makeMarket();
  game.academy=makeAcademy();
  makeTable();
  addNews(`Você aceitou treinar o ${club}.`);
  $("offers").classList.add("hidden");
  updateAll();
}

function stayClub(){
  addNews(`Você continuou no ${game.club}.`);
  $("offers").classList.add("hidden");
  updateAll();
}

function wait(ms){
  return new Promise(r=>setTimeout(r,ms));
}

function drawEmptyField(){
  drawMatch(0,0,0);
}

function drawMatch(min,a,b){
  const canvas = $("field");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0,0,w,h);
  ctx.fillStyle="#138a3d";
  ctx.fillRect(0,0,w,h);

  ctx.strokeStyle="white";
  ctx.lineWidth=4;
  ctx.strokeRect(30,30,w-60,h-60);
  ctx.beginPath();
  ctx.moveTo(w/2,30);
  ctx.lineTo(w/2,h-30);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w/2,h/2,55,0,Math.PI*2);
  ctx.stroke();

  ctx.strokeRect(30,h/2-80,100,160);
  ctx.strokeRect(w-130,h/2-80,100,160);

  let t = min/90;
  let ballX = 80 + Math.sin(min*.18)*120 + t*(w-160);
  let ballY = h/2 + Math.sin(min*.35)*110;

  for(let i=0;i<8;i++){
    drawDot(ctx,120+Math.sin(min*.05+i)*80+i*20,80+i*35,"#1e90ff");
    drawDot(ctx,w-120-Math.sin(min*.06+i)*80-i*20,80+i*35,"#ff4040");
  }

  drawDot(ctx,ballX,ballY,"white",10);
}

function drawDot(ctx,x,y,color,r=14){
  ctx.fillStyle=color;
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.fill();
}
function generateCompetitionCalendar(){
  game.calendar = [];

  const brazilian = game.league.includes("Brasileirão");
  const european = !brazilian;

  if(brazilian){
    addCompetitionMatches("Copa do Brasil");
    addCompetitionMatches("Libertadores");
    addCompetitionMatches("Sul-Americana");
  }

  if(european){
    addCompetitionMatches("Champions League");
    addCompetitionMatches("Europa League");
  }

  if(game.libertadoresChampion === game.club){
    addCompetitionMatches("Mundial de Clubes");
  }
}

function addCompetitionMatches(name){
  const teams = Object.values(LEAGUES).flat();
  const rivals = teams.filter(t => t !== game.club);

  for(let i = 0; i < 3; i++){
    const rival = rivals[Math.floor(Math.random() * rivals.length)];

    game.calendar.push({
      competition:name,
      home:i % 2 === 0 ? game.club : rival,
      away:i % 2 === 0 ? rival : game.club,
      played:false
    });
  }
}

function renderCalendar(){
  const container = document.getElementById("calendarList");

  if(!container) return;

  if(!game.calendar || game.calendar.length === 0){
    container.innerHTML = "<p>Nenhuma partida no calendário.</p>";
    return;
  }

  container.innerHTML = game.calendar.map((m,i)=>`
    <div class="card">
      <h3>${m.competition}</h3>
      <p>${m.home} x ${m.away}</p>
      <button onclick="playCalendarMatch(${i})" ${m.played ? "disabled" : ""}>
        ${m.played ? "Jogado" : "Jogar partida"}
      </button>
    </div>
  `).join("");
}

function playCalendarMatch(index){
  const match = game.calendar[index];

  if(match.played) return;

  const homeGoals = Math.floor(Math.random() * 4);
  const awayGoals = Math.floor(Math.random() * 4);

  match.played = true;

  addNews(`${match.competition}: ${match.home} ${homeGoals} x ${awayGoals} ${match.away}`);

  if(match.competition === "Libertadores"){
    const libertadores = game.calendar.filter(m => m.competition === "Libertadores");

    const allPlayed = libertadores.every(m => m.played);

    if(allPlayed && Math.random() < 0.5){
      game.libertadoresChampion = game.club;
      addNews(`🏆 ${game.club} venceu a Libertadores e liberou o Mundial de Clubes!`);
      addCompetitionMatches("Mundial de Clubes");
    }
  }

  renderCalendar();
  renderNews();
}