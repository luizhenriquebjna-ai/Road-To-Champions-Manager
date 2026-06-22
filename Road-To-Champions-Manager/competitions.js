const COMPETITIONS = {
  "Copa do Brasil": {
    type: "national",
    brazilianOnly: true,
    minMatches: 3
  },

  "Libertadores": {
    type: "continental",
    brazilianAllowed: true,
    europeanAllowed: false,
    minMatches: 3
  },

  "Sul-Americana": {
    type: "continental",
    brazilianAllowed: true,
    europeanAllowed: false,
    minMatches: 3
  },

  "Champions League": {
    type: "continental",
    brazilianAllowed: false,
    europeanAllowed: true,
    minMatches: 3
  },

  "Europa League": {
    type: "continental",
    brazilianAllowed: false,
    europeanAllowed: true,
    minMatches: 3
  },

  "Mundial de Clubes": {
    type: "world",
    onlyLibertadoresChampion: true,
    minMatches: 3
  }
};

function isBrazilianLeague(league){
  return league.includes("Brasileirão");
}

function isEuropeanLeague(league){
  return [
    "Premier League",
    "Championship",
    "LaLiga",
    "LaLiga 2",
    "Bundesliga",
    "Bundesliga 2",
    "Serie A Italiana",
    "Serie B Italiana"
  ].includes(league);
}

function getAllBrazilianTeams(){
  return [
    ...LEAGUES["Brasileirão Série A"],
    ...LEAGUES["Brasileirão Série B"]
  ];
}

function getAllEuropeanTeams(){
  return [
    ...LEAGUES["Premier League"],
    ...LEAGUES["Championship"],
    ...LEAGUES["LaLiga"],
    ...LEAGUES["LaLiga 2"],
    ...LEAGUES["Bundesliga"],
    ...LEAGUES["Bundesliga 2"],
    ...LEAGUES["Serie A Italiana"],
    ...LEAGUES["Serie B Italiana"]
  ];
}

function generateCompetitionCalendar(){
  game.calendar = [];
  game.libertadoresChampion = null;

  const brazilian = isBrazilianLeague(game.league);
  const european = isEuropeanLeague(game.league);

  if(brazilian){
    addCompetitionMatches("Copa do Brasil", getAllBrazilianTeams());
    addCompetitionMatches("Libertadores", getAllBrazilianTeams());
    addCompetitionMatches("Sul-Americana", getAllBrazilianTeams());
  }

  if(european){
    addCompetitionMatches("Champions League", getAllEuropeanTeams());
    addCompetitionMatches("Europa League", getAllEuropeanTeams());
  }

  if(game.libertadoresChampion === game.club){
    addCompetitionMatches("Mundial de Clubes", [
      game.club,
      "Real Madrid",
      "Manchester City",
      "Bayern",
      "Inter",
      "Barcelona",
      "Liverpool",
      "PSG"
    ]);
  }
}

function addCompetitionMatches(competitionName, teams){
  const rivals = teams.filter(t => t !== game.club);

  for(let i = 0; i < 3; i++){
    const rival = rivals[Math.floor(Math.random() * rivals.length)];

    game.calendar.push({
      competition: competitionName,
      home: i % 2 === 0 ? game.club : rival,
      away: i % 2 === 0 ? rival : game.club,
      played: false
    });
  }
}

function renderCalendar(){
  const container = document.getElementById("calendarList");
  if(!container) return;

  container.innerHTML = "";

  game.calendar.forEach((match,index)=>{
    container.innerHTML += `
      <div class="card">
        <h3>${match.competition}</h3>
        <p>${match.home} x ${match.away}</p>
        <button onclick="playCalendarMatch(${index})" ${match.played ? "disabled" : ""}>
          ${match.played ? "Jogado" : "Jogar"}
        </button>
      </div>
    `;
  });
}

function playCalendarMatch(index){
  const match = game.calendar[index];

  if(match.played) return;

  match.played = true;

  const myGoals = Math.floor(Math.random() * 4);
  const rivalGoals = Math.floor(Math.random() * 4);

  addNews(`${match.competition}: ${match.home} ${myGoals} x ${rivalGoals} ${match.away}`);

  if(match.competition === "Libertadores" && game.calendar.every(m => m.competition !== "Libertadores" || m.played)){
    if(Math.random() < 0.45){
      game.libertadoresChampion = game.club;
      addNews(`🏆 ${game.club} venceu a Libertadores e se classificou para o Mundial de Clubes!`);
      addCompetitionMatches("Mundial de Clubes", [
        game.club,
        "Real Madrid",
        "Manchester City",
        "Bayern",
        "Inter",
        "Barcelona",
        "Liverpool",
        "PSG"
      ]);
    }
  }

  renderCalendar();
  renderNews();
}