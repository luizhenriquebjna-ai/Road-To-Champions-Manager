const REAL_SQUADS = {
  "Flamengo": [
    "Agustín Rossi","Matheus Cunha","Léo Ortiz","Léo Pereira","Ayrton Lucas",
    "Varela","Pulgar","Gerson","Arrascaeta","De La Cruz","Lucas Paquetá",
    "Bruno Henrique","Pedro","Luiz Araújo","Everton Cebolinha"
  ],

  "Palmeiras": [
    "Weverton","Marcelo Lomba","Gustavo Gómez","Murilo","Piquerez",
    "Mayke","Marcos Rocha","Aníbal Moreno","Zé Rafael","Raphael Veiga",
    "Richard Ríos","Estevão","Rony","Flaco López","Vitor Roque"
  ],

  "Corinthians": [
    "Hugo Souza","Cássio","Félix Torres","André Ramalho","Matheuzinho",
    "Hugo","Raniele","Maycon","Rodrigo Garro","Breno Bidon",
    "Memphis Depay","Yuri Alberto","Ángel Romero","Talles Magno","Giovane"
  ],

  "São Paulo": [
    "Rafael","Jandrei","Arboleda","Alan Franco","Ferraresi",
    "Wellington Rato","Alisson","Pablo Maia","Luiz Gustavo","Lucas Moura",
    "Luciano","Calleri","Ferreirinha","Oscar","André Silva"
  ],

  "Santos": [
    "João Paulo","Gabriel Brazão","Gil","Joaquim","Aderlan",
    "Escobar","João Schmidt","Diego Pituca","Giuliano","Otero",
    "Guilherme","Neymar Jr","Soteldo","Marcelinho","Tiquinho Soares"
  ],

  "Vasco": [
    "Léo Jardim","Keiller","Medel","João Victor","Léo",
    "Lucas Piton","Paulo Henrique","Hugo Moura","Praxedes","Payet",
    "Philippe Coutinho","Vegetti","Rayan","Adson","David"
  ],

  "Botafogo": [
    "John","Gatito Fernández","Bastos","Barboza","Cuiabano",
    "Marçal","Marlon Freitas","Gregore","Eduardo","Savarino",
    "Luiz Henrique","Tiquinho Soares","Igor Jesus","Matheus Martins","Júnior Santos"
  ],

  "Fluminense": [
    "Fábio","Vitor Eudes","Thiago Silva","Manoel","Samuel Xavier",
    "Marcelo","Martinelli","André","Ganso","Arias",
    "Keno","Germán Cano","John Kennedy","Lelê","Lima"
  ],

  "Grêmio": [
    "Marchesín","Caíque","Kannemann","Rodrigo Ely","João Pedro",
    "Reinaldo","Villasanti","Pepê","Cristaldo","Soteldo",
    "Pavón","Diego Costa","Carlos Vinícius","Edenílson","Nathan Fernandes"
  ],

  "Internacional": [
    "Rochet","Anthoni","Vitão","Mercado","Renê",
    "Bustos","Thiago Maia","Bruno Henrique","Alan Patrick","Wanderson",
    "Maurício","Enner Valencia","Borré","Wesley","Lucca"
  ],

  "Cruzeiro": [
    "Cássio","Anderson","Marlon","William","João Marcelo",
    "Lucas Villalba","Lucas Romero","Matheus Pereira","Lucas Silva","Barreal",
    "Kaio Jorge","Lautaro Díaz","Gabriel Veron","Rafa Silva","Arthur Gomes"
  ],

  "Atlético Mineiro": [
    "Everson","Matheus Mendes","Junior Alonso","Lyanco","Guilherme Arana",
    "Saravia","Otávio","Alan Franco","Gustavo Scarpa","Bernard",
    "Zaracho","Paulinho","Hulk","Deyverson","Cadu"
  ],

  "Bahia": [
    "Marcos Felipe","Danilo Fernandes","Kanu","Gabriel Xavier","Santiago Arias",
    "Luciano Juba","Caio Alexandre","Jean Lucas","Éverton Ribeiro","Cauly",
    "Biel","Ademir","Everaldo","Thaciano","Luciano Rodríguez"
  ],

  "Bragantino": [
    "Cleiton","Lucão","Pedro Henrique","Luan Cândido","Juninho Capixaba",
    "Jadsom","Lucas Evangelista","Eric Ramires","Lincoln","Helinho",
    "Vitinho","Eduardo Sasha","Thiago Borbas","Henry Mosquera","Talisson"
  ],

  "Athletico PR": [
    "Bento","Léo Linck","Thiago Heleno","Kaique Rocha","Madson",
    "Esquivel","Fernandinho","Erick","Christian","Zapelli",
    "Nikão","Canobbio","Pablo","Vitor Roque","Julimar"
  ],

  "Vitória": [
    "Lucas Arcanjo","Muriel","Wagner Leonardo","Camutanga","Zeca",
    "PK","Willian Oliveira","Dudu","Matheuzinho","Osvaldo",
    "Iury Castilho","Alerrandro","Janderson","Everaldo","Léo Gamalho"
  ],

  "Coritiba": [
    "Pedro Morisco","Gabriel Leite","Henrique","Bruno Melo","Natanael",
    "Jamerson","Sebastián Gómez","Matheus Frizzo","Robson","Lucas Ronier",
    "Figueiredo","Leandro Damião","Brandão","Alef Manga","David da Hora"
  ],

  "Mirassol": [
    "Alex Muralha","Muralha","João Victor","Luiz Otávio","Daniel Borges",
    "Warley","Neto Moura","Chico Kim","Gabriel","Negueba",
    "Fernandinho","Dellatorre","Zé Roberto","Léo Gamalho","Iury Castilho"
  ],

  "Remo": [
    "Marcelo Rangel","Vinícius","Raimar","Ícaro","Jonilson",
    "Paulinho Curuá","Sillas","Pavani","Marco Antônio","Jaderson",
    "Pedro Vitor","Ytalo","Ribamar","Kelvin","Muriqui"
  ],

  "Chapecoense": [
    "Airton","Léo Vieira","Bruno Leonardo","Habraão","Marcelinho",
    "Mancha","Auremir","Foguinho","Giovanni Augusto","Marcinho",
    "Perotti","Mário Sérgio","Neto Pessoa","Rômulo","Jenison"
  ]
};
Object.assign(REAL_SQUADS, {
  "Fortaleza": ["João Ricardo","Santos","Tinga","Brítez","Titi","Bruno Pacheco","Zé Welison","Hércules","Pochettino","Yago Pikachu","Marinho","Breno Lopes","Lucero","Moisés","Calebe"],

  "Sport Recife": ["Caíque França","Denis","Igor Cariús","Rafael Thyere","Sabino","Chico","Fabinho","Felipe","Lucas Lima","Barletta","Gustavo Coutinho","Zé Roberto","Romarinho","Wanderson","Dalbert"],

  "Ceará": ["Richard","Bruno Ferreira","Luiz Otávio","David Ricardo","Matheus Bahia","Raí Ramos","Richardson","Lourenço","Jean Irmer","Pulga","Aylon","Saulo Mineiro","Recalde","Facundo Castro","Barceló"],

  "Juventude": ["Gabriel","Mateus Claus","Rodrigo Sam","Zé Marcos","Lucas Freitas","Alan Ruschel","Jadson","Caíque","Nenê","Jean Carlos","Erick Farias","Gilberto","Ênio","Mandaca","Rildo"],

  "Novorizontino": ["Jordi","Airton","Patrick","Renato Palm","Reverson","Waguininho","Geovane","Rômulo","Marlon","Robson","Neto Pessoa","Lucca","Fabrício Daniel","Rodolfo","Pablo Dyego"],

  "Goiás": ["Tadeu","Thiago Rodrigues","Lucas Ribeiro","Messias","Sander","Diego","Juninho","Morelli","Régis","Welliton","Paulo Baya","Breno Herculano","Edu","Pedrinho","Jajá"],

  "Criciúma": ["Gustavo","Alisson","Rodrigo","Walisson Maia","Marcelo Hermes","Claudinho","Newton","Barreto","Fellipe Mateus","Marquinhos Gabriel","Eder","Arthur Caíke","Felipe Vizeu","Yannick Bolasie","Trauco"],

  "CRB": ["Matheus Albino","Vitor Caetano","Fábio Alemão","Saimon","Guilherme Romão","Hereda","Falcão","Rômulo","João Pedro","Anselmo Ramon","Léo Pereira","Mike","Getúlio","Gegê","Labandeira"],

  "Athletic": ["Jefferson","Glauco","Sidimar","Danilo Cardoso","Nathan","Douglas Pelé","Rômulo","Wallisson","David Braga","Jonathas","Welinton Torrão","Denílson","Robinho","Neto Costa","Robert"],

  "Cuiabá": ["Walter","Mateus Pasinato","Marllon","Alan Empereur","Ramon","Matheus Alexandre","Lucas Mineiro","Denilson","Max","Clayson","Deyverson","Isidro Pitta","Eliel","Railan","Fernando Sobral"],

  "Avaí": ["César","Igor Bohn","Tiago Pagnussat","Roberto","Mário Sérgio","Maranhão","Pedro Castro","Judson","Giovanni","Hygor","Poveda","William Pottker","Garcez","Vagner Love","Gaspar"],

  "Vila Nova": ["Dênis Júnior","Halls","Rafael Donato","Quintero","Rhuan","Apodi","Ralf","Geovane","Cristiano","Alesson","Henrique Almeida","Júnior Todinho","Elias","João Lucas","Igor Henrique"],

  "América Mineiro": ["Dalberson","Jori","Ricardo Silva","Maidana","Marlon","Daniel Borges","Juninho","Alê","Benítez","Felipe Azevedo","Brenner","Fabinho","Adyson","Rodriguinho","Renato Marques"],

  "Operário": ["Rafael Santos","Thiago Braga","Alemão","Willian Machado","Pará","Sávio","Rodrigo Lindoso","Índio","Maxwell","Felipe Augusto","Ronaldo","Vinícius Mingotti","Pedro Lucas","Dudu Scheit","Marco Antônio"],

  "Atlético Goianiense": ["Ronaldo","Pedro Rangel","Adriano Martins","Alix","Guilherme Romão","Maguinho","Rhaldney","Baralhas","Shaylon","Luiz Fernando","Derek","Vágner Love","Janderson","Alejo Cruz","Yony González"],

  "São Bernardo": ["Alex Alves","Júnior Oliveira","João Carlos","Hélder","Pará","Arthur Henrique","Rodrigo Souza","Vitinho","Silvinho","Kayke","João Carlos","Rafael Forster","Lucas Lima","Ronaldo Tavares","Matheus Régis"],

  "Ponte Preta": ["Pedro Rocha","Luan Ribeiro","Mateus Silva","Castro","Jean Carlos","Artur","Emerson Santos","Emerson","Dudu Vieira","Élvis","Jeh","Renato","Iago Dias","Dodô","Gabriel Novaes"],

  "Botafogo-SP": ["João Carlos","Michael","Ericson","Lucas Dias","Jean Victor","Vidal","Fillipe Soutto","Luiz Henrique","Douglas Baggio","Alex Sandro","Leandro Pereira","Toró","Patrick Brey","Matheus Barbosa","Jean Silva"],

  "Náutico": ["Vagner","Jeferson Romário","Rafael Vaz","Joécio","Arnaldo","Luiz Paulo","Marco Antônio","Sousa","Patrick Allan","Paulo Sérgio","Bruno Mezenga","Kieza","Leandro Barcia","Andrey","Ribamar"],

  "Londrina": ["Neneca","Gabriel Félix","Maurício","Da Silva","Ezequiel","Gustavo França","João Paulo","Ariel","Calyson","Iago Teles","Everton Morelli","Paulinho Moccelin","Daniel Amorim","Wesley Pacheco","Rone"]
});
Object.assign(REAL_SQUADS, {
  "Manchester City": ["Ederson","Ortega","Rúben Dias","Stones","Gvardiol","Akanji","Walker","Rodri","Kovacic","De Bruyne","Bernardo Silva","Foden","Doku","Grealish","Haaland"],

  "Arsenal": ["Raya","Ramsdale","Saliba","Gabriel Magalhães","White","Timber","Zinchenko","Rice","Partey","Odegaard","Havertz","Saka","Martinelli","Trossard","Gabriel Jesus"],

  "Chelsea": ["Robert Sánchez","Petrovic","Reece James","Disasi","Colwill","Cucurella","Caicedo","Enzo Fernández","Gallagher","Nkunku","Palmer","Sterling","Mudryk","Nicolas Jackson","Madueke"],

  "Liverpool": ["Alisson","Kelleher","Alexander-Arnold","Van Dijk","Konaté","Robertson","Mac Allister","Szoboszlai","Gravenberch","Endo","Salah","Luis Díaz","Jota","Darwin Núñez","Gakpo"],

  "Manchester United": ["Onana","Bayindir","Dalot","Lisandro Martínez","Maguire","Shaw","Casemiro","Mainoo","Bruno Fernandes","Mount","Rashford","Garnacho","Antony","Højlund","Zirkzee"],

  "Tottenham": ["Vicario","Forster","Pedro Porro","Cristian Romero","Van de Ven","Udogie","Bissouma","Bentancur","Maddison","Kulusevski","Son","Richarlison","Brennan Johnson","Werner","Solanke"],

  "Newcastle": ["Pope","Dúbravka","Trippier","Schar","Botman","Livramento","Bruno Guimarães","Tonali","Joelinton","Willock","Almirón","Gordon","Isak","Wilson","Barnes"],

  "Aston Villa": ["Emiliano Martínez","Olsen","Konsa","Pau Torres","Diego Carlos","Digne","Kamara","Douglas Luiz","McGinn","Tielemans","Bailey","Diaby","Watkins","Ramsey","Rogers"],

  "Brighton": ["Verbruggen","Steele","Dunk","Van Hecke","Webster","Estupiñán","Gilmour","Gross","Milner","Mitoma","March","João Pedro","Ferguson","Adingra","Enciso"],

  "West Ham": ["Areola","Fabianski","Coufal","Zouma","Aguerd","Emerson","Edson Álvarez","Ward-Prowse","Paquetá","Bowen","Kudus","Antonio","Soucek","Benrahma","Ings"],

  "Everton": ["Pickford","Virginia","Tarkowski","Branthwaite","Mykolenko","Patterson","Gueye","Onana","Doucouré","McNeil","Harrison","Calvert-Lewin","Beto","Danjuma","Coleman"],

  "Crystal Palace": ["Henderson","Johnstone","Guehi","Andersen","Mitchell","Clyne","Doucouré","Lerma","Eze","Olise","Mateta","Ayew","Edouard","Wharton","Schlupp"],

  "Fulham": ["Leno","Rodák","Tete","Diop","Ream","Robinson","Palhinha","Andreas Pereira","Iwobi","Willian","Wilson","Muniz","Jiménez","Cairney","Traoré"],

  "Brentford": ["Flekken","Strakosha","Mee","Pinnock","Collins","Henry","Nørgaard","Jensen","Janelt","Mbeumo","Wissa","Toney","Schade","Lewis-Potter","Damsgaard"],

  "Wolves": ["José Sá","Bentley","Dawson","Kilman","Toti Gomes","Semedo","Lemina","João Gomes","Matheus Cunha","Neto","Hwang Hee-chan","Sarabia","Bellegarde","Doyle","Kalajdzic"],

  "Bournemouth": ["Neto","Travers","Senesi","Zabarnyi","Kelly","Kerkez","Cook","Billing","Christie","Kluivert","Solanke","Semenyo","Tavernier","Ouattara","Sinisterra"],

  "Nottingham Forest": ["Sels","Turner","Murillo","Boly","Niakhaté","Aina","Danilo","Yates","Gibbs-White","Hudson-Odoi","Elanga","Awoniyi","Wood","Sangaré","Domínguez"],

  "Leeds United": ["Meslier","Darlow","Rodon","Struijk","Ampadu","Firpo","Gray","Kamara","Piroe","Gnonto","Summerville","Bamford","Rutter","James","Byram"],

  "Sunderland": ["Patterson","Bishop","O'Nien","Ballard","Hume","Cirkin","Neil","Ekwah","Jobe Bellingham","Clarke","Roberts","Mayenda","Rusyn","Aouchiche","Ba"],

  "Burnley": ["Trafford","Muric","Beyer","O'Shea","Taylor","Vitinho","Brownhill","Cullen","Berge","Gudmundsson","Koleosho","Amdouni","Foster","Rodríguez","Zaroury"]
});
Object.assign(REAL_SQUADS, {
  "Leicester": ["Hermansen","Coady","Vestergaard","Faes","Justin","Winks","Ndidi","Dewsbury-Hall","Mavididi","Fatawu","Daka","Vardy","Iheanacho","Ricardo Pereira","Thomas"],

  "Southampton": ["Bazunu","McCarthy","Bednarek","Harwood-Bellis","Walker-Peters","Manning","Smallbone","Downes","Aribo","Armstrong","Fraser","Mara","Adams","Edozie","Sulemana"],

  "Norwich": ["Gunn","Long","Duffy","Hanley","Gibson","Giannoulis","McLean","Sara","Núñez","Sainz","Rowe","Sargent","Idah","Hernández","Barnes"],

  "Watford": ["Bachmann","Hamer","Porteous","Sierralta","Hoedt","Lewis","Louza","Chakvetadze","Dele-Bashiru","Sema","Asprilla","Bayo","Rajović","Ince","Martins"],

  "Hull City": ["Allsop","Pandur","Greaves","Jones","Coyle","Giles","Slater","Seri","Tufan","Philogene","Carvalho","Delap","Ohio","Omur","Morton"],

  "QPR": ["Begović","Walsh","Cook","Dunne","Clarke-Salter","Paal","Field","Chair","Willock","Andersen","Smyth","Dykes","Armstrong","Colback","Hayden"],

  "Blackburn": ["Pears","Wahlstedt","Hyam","Carter","Brittain","Pickering","Tronstad","Rankin-Costello","Szmodics","Dolan","Hedges","Gallagher","Leonard","Sigurdsson","Markanday"],

  "Coventry": ["Collins","Wilson","Thomas","Binks","Kitching","Bidwell","Sheaf","Eccles","O'Hare","Palmer","Sakamoto","Wright","Simms","Godden","Tavares"],

  "Cardiff": ["Alnwick","Horvath","Ng","Goutas","McGuinness","Collins","Ralls","Siopis","Ramsey","Bowler","Grant","Etete","Meite","Tanner","Wintle"],

  "Millwall": ["Sarkic","Bialkowski","Cooper","Hutchinson","Wallace","Bryan","Saville","Mitchell","Flemming","Honeyman","Watmore","Bradshaw","Nisbet","Longman","Esse"],

  "Birmingham City": ["Ruddy","Etheridge","Sanderson","Aiwu","Bielik","Laird","Buchanan","James","Bacuna","Miyoshi","Anderson","Stansfield","Jutkiewicz","Dembele","Hogan"],

  "Stoke City": ["Travers","Bonham","Rose","Wilmot","Hoever","Thompson","Burger","Laurent","Bae Jun-ho","Manhoef","Vidigal","Campbell","Mmaee","Ennis","Leris"],

  "Wrexham": ["Okonkwo","Howard","Tozer","O'Connell","Hayden","Mendy","Young","Cannon","Lee","Mullin","Palmer","Fletcher","McClean","Davies","Jones"],

  "Bristol City": ["O'Leary","Maxwell","Vyner","Dickie","Atkinson","Pring","Williams","James","Knight","Mehmeti","Twine","Conway","Wells","Bell","Sykes"],

  "West Brom": ["Palmer","Griffiths","Kipré","Ajayi","Bartley","Townsend","Yokuslu","Mowatt","Swift","Wallace","Diangana","Thomas-Asante","Dike","Phillips","Fellows"],

  "Derby County": ["Wildsmith","Vickers","Nelson","Cashin","Bradley","Forsyth","Bird","Hourihane","NML","Barkhuizen","Mendez-Laing","Collins","Washington","Sibley","Thompson"],

  "Preston": ["Woodman","Cornell","Lindsay","Hughes","Storey","Brady","Whiteman","Browne","Ledson","Potts","Millar","Riis","Keane","Osmajic","Evans"],

  "Portsmouth": ["Norris","Macey","Shaughnessy","Raggett","Poole","Ogilvie","Pack","Morrell","Robertson","Lane","Kamara","Bishop","Yengi","Saydee","Whyte"],

  "Oxford United": ["Cumming","Eastwood","Moore","Brown","Long","Bennett","Brannagan","McGuane","Rodrigues","Murphy","Browne","Harris","Goodrham","Dale","Henry"],

  "Sheffield Wednesday": ["Dawson","Vasquez","Iorfa","Ihiekwe","Bernard","Johnson","Bannan","Vaulks","Windass","Musaba","Gassama","Smith","Ugbo","Paterson","Palmer"],

  "Ipswich Town": ["Hladky","Walton","Tuanzebe","Burgess","Woolfenden","Davis","Morsy","Luongo","Chaplin","Hutchinson","Broadhead","Burns","Hirst","Moore","Al-Hamadi"],

  "Middlesbrough": ["Dieng","Glover","Fry","Lenihan","Clarke","Engel","Hackney","Barlaser","Azaz","McGree","Jones","Latte Lath","Forss","Greenwood","Coburn"],

  "Sheffield United": ["Foderingham","Grbic","Ahmedhodzic","Egan","Robinson","Bogle","Norwood","Hamer","McAtee","Archer","Brereton Díaz","McBurnie","Osula","Brewster","Davies"],

  "Charlton Athletic": ["Isted","Maynard-Brewer","Jones","Hector","Thomas","Edun","Dobson","Fraser","Campbell","May","Aneke","Leaburn","Blackett-Taylor","Anderson","Watson"]
});
Object.assign(REAL_SQUADS, {

  "Real Madrid": [
    "Courtois","Lunin","Carvajal","Militão","Rüdiger",
    "Alaba","Fran García","Mendy","Valverde","Tchouaméni",
    "Camavinga","Bellingham","Arda Güler","Vinícius Júnior",
    "Rodrygo","Mbappé","Endrick","Brahim Díaz"
  ],

  "Barcelona": [
    "Ter Stegen","Iñaki Peña","Koundé","Araújo","Cubarsí",
    "Christensen","Balde","Gavi","Pedri","Frenkie de Jong",
    "Dani Olmo","Fermín López","Lamine Yamal","Raphinha",
    "Lewandowski","Ferran Torres","Pau Víctor","Casadó"
  ],

  "Atlético Madrid": [
    "Oblak","Musso","Nahuel Molina","Le Normand","Giménez",
    "Lenglet","Azpilicueta","Gallagher","Koke","De Paul",
    "Llorente","Samuel Lino","Griezmann","Julián Álvarez",
    "Sørloth","Correa","Barrios","Riquelme"
  ],

  "Athletic Club": [
    "Unai Simón","Agirrezabala","De Marcos","Yeray",
    "Vivian","Yuri Berchiche","Ruiz de Galarreta",
    "Jauregizar","Sancet","Berenguer","Nico Williams",
    "Iñaki Williams","Guruzeta","Djaló","Prados"
  ],

  "Real Sociedad": [
    "Remiro","Marrero","Traoré","Zubeldia","Aguerd",
    "Aihen Muñoz","Zubimendi","Brais Méndez","Merino",
    "Takefusa Kubo","Barrenetxea","Oyarzabal",
    "Óskarsson","Becker","Sergio Gómez"
  ],

  "Villarreal": [
    "Luiz Júnior","Diego Conde","Foyth","Albiol",
    "Logan Costa","Cardona","Parejo","Comesaña",
    "Baena","Yeremy Pino","Ayoze Pérez",
    "Gerard Moreno","Barry","Denis Suárez","Akhomach"
  ],

  "Real Betis": [
    "Adrián","Vieites","Sabaly","Bartra","Natan",
    "Perraud","Marc Roca","Johnny Cardoso","Lo Celso",
    "Isco","Abde","Antony","Bakambu","Vitor Roque",
    "Pablo Fornals"
  ],

  "Sevilla": [
    "Nyland","Álvaro Fernández","Navas","Badé",
    "Gudelj","Pedrosa","Sow","Agoumé","Saúl",
    "Suso","Lukebakio","Ejuke","Isaac Romero",
    "Peque","Juanlu Sánchez"
  ],

  "Valencia": [
    "Mamardashvili","Jaume Doménech","Foulquier",
    "Mosquera","Diakhaby","Gayà","Pepelu",
    "Javi Guerra","André Almeida","Diego López",
    "Luis Rioja","Hugo Duro","Rafa Mir",
    "Fran Pérez","Sergi Canós"
  ],

  "Girona": [
    "Gazzaniga","Juan Carlos","Arnau Martínez",
    "David López","Blind","Miguel Gutiérrez",
    "Yangel Herrera","Iván Martín","Van de Beek",
    "Tsygankov","Bryan Gil","Abel Ruiz",
    "Stuani","Portu","Asprilla"
  ],

  "Celta Vigo": [
    "Guaita","Iván Villar","Mingueza","Starfelt",
    "Carlos Domínguez","Javi Rodríguez","Beltrán",
    "Moriba","Bamba","Alfon","Iago Aspas",
    "Borja Iglesias","Douvikas","Carreira","Swedberg"
  ],

  "Osasuna": [
    "Sergio Herrera","Aitor Fernández","Areso",
    "Catena","Boyomo","Juan Cruz","Moncayola",
    "Torro","Oroz","Rubén García","Bryan Zaragoza",
    "Budimir","Raúl García","Moi Gómez","Pablo Ibáñez"
  ],

  "Mallorca": [
    "Greif","Dominik Rajkovic","Maffeo","Valjent",
    "Raíllo","Mojica","Samu Costa","Mascarell",
    "Dani Rodríguez","Robert Navarro","Asano",
    "Muriqi","Larin","Antonio Sánchez","Morey"
  ],

  "Rayo Vallecano": [
    "Batalla","Dani Cárdenas","Balliu","Lejeune",
    "Mumin","Chavarría","Pathé Ciss","Óscar Valentín",
    "Isi Palazón","Álvaro García","De Frutos",
    "Camello","Nteka","Trejo","Unai López"
  ],

  "Getafe": [
    "David Soria","Letáček","Djené","Duarte",
    "Alderete","Rico","Milla","Arambarri",
    "Aleñá","Luis Milla","Peter Federico",
    "Mayoral","Álvaro Rodríguez","Bertuğ","Yellu"
  ],

  "Espanyol": [
    "Joan García","Pacheco","Omar El Hilali",
    "Kumbulla","Cabrera","Carlos Romero",
    "Pol Lozano","Expósito","Puado","Jofre Carreras",
    "Pere Milla","Cheddira","Veliz","Aguado","Tejero"
  ],

  "Alavés": [
    "Sivera","Owono","Tenaglia","Abqar",
    "Mouriño","Manu Sánchez","Guevara",
    "Antonio Blanco","Carlos Vicente","Carlos Martín",
    "Kike García","Toni Martínez","Conechny",
    "Stoichkov","Novoa"
  ],

  "Leganés": [
    "Dmitrovic","Juan Soriano","Rosier",
    "Jorge Sáenz","Sergio González","Javi Hernández",
    "Neyou","Cissé","Juan Cruz","Raba",
    "Miguel de la Fuente","Munir","Óscar Rodríguez",
    "Darko Brašanac","Diego García"
  ],

  "Las Palmas": [
    "Cillessen","Horkas","Viti Rozada",
    "McKenna","Mika Mármol","Álex Muñoz",
    "Kirian Rodríguez","Javi Muñoz","Moleiro",
    "Marvin Park","Sandro Ramírez","Fábio Silva",
    "McBurnie","Campaña","Januzaj"
  ],

  "Valladolid": [
    "Hein","Ferreira","Luis Pérez",
    "Javi Sánchez","Comert","Lucas Rosa",
    "Amallah","Kike Pérez","Monchu","Raúl Moro",
    "Iván Sánchez","Latasa","Sylla",
    "Machís","Anuar"
  ]

});
Object.assign(REAL_SQUADS, {

  "Zaragoza": [
    "Gaetan Poussin","Joan Femenías","Fran Gámez","Jair Amador",
    "Alejandro Francés","Lecoeuche","Marc Aguado","Toni Moya",
    "Maikel Mesa","Ager Aketxe","Mollejo","Iván Azón",
    "Bakis","Sergi Enrich","Pau Sans"
  ],

  "Málaga": [
    "Alfonso Herrero","Carlos López","Víctor García",
    "Nelson Monte","Moussa","Jokin Gabilondo",
    "Ramón","Luismi","Dani Lorenzo","Kevin Medina",
    "Antoñito","Dioni","Roberto Fernández",
    "Larrubia","Sangalli"
  ],

  "Deportivo La Coruña": [
    "Helton Leite","Germán Parreño","Ximo Navarro",
    "Pablo Martínez","Pablo Vázquez","Escudero",
    "Villares","José Ángel","Mella","Yeremay",
    "Lucas Pérez","Barbero","Davó","Soriano","Bouldini"
  ],

  "Sporting Gijón": [
    "Yáñez","Cuéllar","Guille Rosas","Pascanu",
    "Róber Pier","Cote","Nacho Méndez","Nacho Martín",
    "Gaspar Campos","Juan Otero","Campuzano",
    "Dubasin","Caicedo","Queipo","Gelabert"
  ],

  "Oviedo": [
    "Aarón Escandell","Braat","Lucas Ahijado",
    "Dani Calvo","Costas","Abel Bretones",
    "Luengo","Santi Cazorla","Colombatto","Seoane",
    "Chaira","Alemão","Paraschiv","Masca","Moyano"
  ],

  "Cádiz": [
    "David Gil","Caro","Iza Carcelén",
    "Fali","Víctor Chust","Javi Hernández",
    "Álex Fernández","Alcaraz","Kouamé","Brian Ocampo",
    "Ontiveros","Roger Martí","Chris Ramos",
    "Matos","Escalante"
  ],

  "Eibar": [
    "Luca Zidane","Mikel Magunagoitia",
    "Tejero","Arbilla","Berrocal",
    "Cristian Gutiérrez","Matheus Pereira",
    "Sergio Álvarez","Aketxe","Stoichkov",
    "Corpas","Bautista","Quique González",
    "Puertas","Peru Nolaskoain"
  ],

  "Tenerife": [
    "Juan Soriano","Tomeu Nadal",
    "Mellot","Sipcic","José León",
    "Nacho Martínez","Aitor Sanz","Corredera",
    "Waldo Rubio","Luismi Cruz",
    "Enric Gallego","Ángel Rodríguez",
    "Teto","Bodiger","Cantero"
  ],

  "Huesca": [
    "Álvaro Fernández","Juan Pérez",
    "Miguel Loureiro","Blasco",
    "Jorge Pulido","Vilarrasa",
    "Kortajarena","Kento Hashimoto",
    "Javi Mier","Joaquín Muñoz",
    "Obeng","Valentín","Gerard Valentín",
    "Mier","Lombardo"
  ],

  "Albacete": [
    "Bernabé Barragán","Altube",
    "Álvaro Rodríguez","Lalo Aguilar",
    "Boyomo","Julio Alonso",
    "Riki Rodríguez","Pacheco",
    "Fidel","Manu Fuster",
    "Higinio","Quiles","Juanma García",
    "Jonathan Silva","Medina"
  ],

  "Racing Santander": [
    "Jokin Ezkieta","Parera",
    "Mantilla","Rubén Alves",
    "Pol Moreno","Mario García",
    "Íñigo Vicente","Aritz Aldasoro",
    "Andrés Martín","Peque",
    "Arana","Ekain","Lago Junior",
    "Sangalli","Jeremy"
  ],

  "Elche": [
    "Dituro","San Román",
    "Álvaro Núñez","Bigas",
    "Salinas","Clerc",
    "Febas","Nico Fernández",
    "Óscar Plano","Josan",
    "Mourad","Sory Kaba",
    "Tete Morente","Castro","Mendoza"
  ],

  "Burgos": [
    "Caro","Ander Cantero",
    "Borja González","Córdoba",
    "Atienza","Matos",
    "Mumo","Curro Sánchez",
    "Álex Bermejo","Ojeda",
    "Edu Espiau","Fer Niño",
    "Appin","Sancris","Navarro"
  ],

  "Levante": [
    "Andrés Fernández","Femenías",
    "Andrés García","Dela",
    "Álex Muñoz","Pampín",
    "Pablo Martínez","Oriol Rey",
    "Carlos Álvarez","Brugué",
    "Cantero","Bouldini",
    "Morales","Lozano","Algobia"
  ],

  "Granada": [
    "Mariño","Luca Zidane",
    "Rubén Sánchez","Miguel Rubio",
    "Insua","Neva",
    "Sergio Ruiz","Gumbau",
    "Melendo","Reinier",
    "Uzuni","Boyé",
    "Weissman","Puertas","Hongla"
  ]

});
Object.assign(REAL_SQUADS, {

  "Bayern": [
    "Neuer","Urbig","Peretz","Upamecano","Kim Min-jae",
    "Jonathan Tah","Hiroki Ito","Stanišić","Alphonso Davies",
    "Raphaël Guerreiro","Kimmich","Goretzka","Laimer",
    "Pavlović","Palhinha","Musiala","Michael Olise",
    "Sané","Coman","Gnabry","Harry Kane","Tel"
  ],

  "Dortmund": [
    "Kobel","Meyer","Süle","Schlotterbeck","Anton",
    "Ryerson","Bensebaini","Emre Can","Sabitzer",
    "Nmecha","Brandt","Reyna","Adeyemi","Malen",
    "Gittens","Beier","Guirassy","Duranville"
  ],

  "Leverkusen": [
    "Hradecky","Kovar","Tah","Tapsoba","Hincapié",
    "Frimpong","Grimaldo","Mukiele","Xhaka","Andrich",
    "Palacios","Wirtz","Hofmann","Adli","Boniface",
    "Schick","Terrier","Tella"
  ],

  "RB Leipzig": [
    "Gulácsi","Blaswich","Orbán","Lukeba","Klostermann",
    "Raum","Henrichs","Schlager","Seiwald","Kampl",
    "Vermeeren","Xavi Simons","Baumgartner","Nusa",
    "Openda","Sesko","Poulsen","Elmas"
  ],

  "Frankfurt": [
    "Trapp","Santos","Koch","Theate","Tuta",
    "Collins","Kristensen","Skhiri","Larsson","Götze",
    "Chaibi","Knauff","Uzun","Ekitiké","Marmoush",
    "Matanović","Bahoya","Dahoud"
  ],

  "Stuttgart": [
    "Nübel","Bredlow","Anton","Chabot","Mittelstädt",
    "Stenzel","Karazor","Stiller","Führich","Millot",
    "Undav","Demirovic","Woltemade","Leweling",
    "Vagnoman","Rieder","Diehl","Zagadou"
  ],

  "Freiburg": [
    "Atubolu","Müller","Ginter","Lienhart","Gulde",
    "Kübler","Günter","Höfler","Eggestein","Doan",
    "Grifo","Sallai","Höler","Adamu","Gregoritsch",
    "Philipp","Osterhage","Röhl"
  ],

  "Wolfsburg": [
    "Casteels","Grabara","Lacroix","Bornauw","Zesiger",
    "Maehle","Rogério","Arnold","Svanberg","Gerhardt",
    "Majer","Baku","Wimmer","Kaminski","Wind",
    "Amoura","Behrens","Paredes"
  ],

  "Mainz": [
    "Zentner","Dahmen","Bell","Hanche-Olsen","Kohr",
    "Caci","Mwene","Amiri","Barreiro","Lee Jae-sung",
    "Gruda","Burkardt","Onisiwo","Ajorque",
    "Widmer","Krauss","Nebel","Sieb"
  ],

  "Augsburg": [
    "Dahmen","Labrović","Gouweleeuw","Uduokhai","Oxford",
    "Pedersen","Gumny","Rexhbecaj","Maier","Engels",
    "Dorsch","Vargas","Tietz","Demirović","Michel",
    "Beljo","Jensen","Jakic"
  ]

});
Object.assign(REAL_SQUADS, {

  "Schalke 04": [
    "Heekeren","Karius","Langer","Kalas","Kaminski",
    "Murkin","Aydin","Bulut","Seguin","Bachmann",
    "Sallazar","Younes","Karaman","Sylla","Mohr",
    "Ba","Tempelmann","Lasme"
  ],

  "Hamburg": [
    "Heuer Fernandes","Raab","Schonlau","Hadzikadunic",
    "Muheim","Mikelbrencis","Reis","Meffert","Pherai",
    "Benes","Dompé","Jatta","Königsdörffer","Selke",
    "Glatzel","Suhonen","Poręba","Richter"
  ],

  "Hertha Berlin": [
    "Ernst","Gersbeck","Kenny","Zeefuik","Karbownik",
    "Dárdai","Klemens","Demme","Cuisance","Maza",
    "Winkler","Scherhant","Niederlechner","Prevljak",
    "Ngankam","Tabakovic","Bouchalakis","Gechter"
  ],

  "Hannover": [
    "Zieler","Weinkauf","Neumann","Halstenberg",
    "Arrey-Mbi","Muroya","Kunze","Leopold",
    "Besuschkow","Lee","Teuchert","Tresoldi",
    "Ngankam","Momuluh","Nielsen","Rochelt",
    "Christiansen","Voglsammer"
  ],

  "Nürnberg": [
    "Reichert","Kukucka","Knoche","Jeltsch",
    "Yilmaz","Castrop","Jander","Lubach",
    "Justvan","Okunuki","Forkel","Emreli",
    "Tzimas","Serra","Schleimer","Uzun",
    "Marquez","Goller"
  ],

  "Karlsruhe": [
    "Weiß","Drewes","Franke","Jung",
    "Beifus","Herold","Burnic","Wanitzek",
    "Jensen","Kobold","Nebel","Zivzivadze",
    "Kaufmann","Schleusener","Conté",
    "Rapp","Heußer","Bormuth"
  ],

  "Düsseldorf": [
    "Kastenmeier","Niemiec","Oberdorf","de Wijs",
    "Zimmermann","Siebert","Sobottka","Engelhardt",
    "Appelkamp","Klaus","Iyoha","Tzolis",
    "Vermeij","Pejcinovic","Mustafa","Peterson",
    "Niemiec","Jastrzembski"
  ],

  "Paderborn": [
    "Huth","Riemann","Hoffmeier","Curda",
    "Heuer","Musliu","Klaas","Bilbija",
    "Castaneda","Mehlem","Obermair","Ansah",
    "Grimaldi","Conteh","Michel","Kinsombi",
    "Felix Platte","Lepinjica"
  ],

  "Kaiserslautern": [
    "Krahl","Spahic","Elvedi","Tomiak",
    "Heuer","Zimmer","Ritter","Klement",
    "Niehues","Yokota","Ache","Redondo",
    "Hanslik","Opoku","Kaloc","Touré",
    "Raschl","Abiama"
  ],

  "Bochum": [
    "Horn","Timo Horn","Ordets","Masovic",
    "Bernardo","Passlack","Losilla","Osterhage",
    "Bero","Stöger","Holtmann","Antwi-Adjei",
    "Boadu","Hofmann","Daschner","Wittek",
    "Förster","Broschinski"
  ]

});
Object.assign(REAL_SQUADS, {

  "Inter": [
    "Sommer","Josep Martínez","Pavard","Acerbi","Bastoni",
    "De Vrij","Bisseck","Dumfries","Dimarco","Barella",
    "Çalhanoğlu","Mkhitaryan","Frattesi","Zielinski","Asllani",
    "Lautaro Martínez","Marcus Thuram","Taremi","Arnautović","Correa"
  ],

  "Milan": [
    "Maignan","Sportiello","Calabria","Tomori","Thiaw",
    "Pavlović","Theo Hernández","Emerson Royal","Reijnders","Fofana",
    "Loftus-Cheek","Bennacer","Pulisic","Chukwueze","Leão",
    "Okafor","Morata","Jović","Abraham","Camarda"
  ],

  "Juventus": [
    "Di Gregorio","Perin","Pinsoglio","Bremer","Gatti",
    "Kalulu","Danilo","Cambiaso","Savona","Locatelli",
    "Thuram","McKennie","Koopmeiners","Fagioli","Yıldız",
    "Nico González","Conceição","Vlahović","Milik","Weah"
  ],

  "Napoli": [
    "Meret","Caprile","Di Lorenzo","Rrahmani","Buongiorno",
    "Juan Jesus","Spinazzola","Olivera","Lobotka","Anguissa",
    "McTominay","Gilmour","Politano","Neres","Kvaratskhelia",
    "Raspadori","Simeone","Lukaku","Ngonge","Mazzocchi"
  ],

  "Roma": [
    "Svilar","Ryan","Mancini","Ndicka","Hummels",
    "Hermoso","Celik","Angelino","Paredes","Cristante",
    "Koné","Pellegrini","Baldanzi","Dybala","Soulé",
    "El Shaarawy","Dovbyk","Shomurodov","Saelemaekers","Pisilli"
  ],

  "Lazio": [
    "Provedel","Mandas","Romagnoli","Gila","Patric",
    "Lazzari","Nuno Tavares","Marusic","Rovella","Guendouzi",
    "Vecino","Dele-Bashiru","Zaccagni","Isaksen","Pedro",
    "Noslin","Castellanos","Tchaouna","Basic","Hysaj"
  ],

  "Atalanta": [
    "Carnesecchi","Rui Patrício","Djimsiti","Scalvini","Kolasinac",
    "Hien","Toloi","Zappacosta","Ruggeri","Ederson",
    "De Roon","Pasalic","Samardzic","Lookman","De Ketelaere",
    "Retegui","Scamacca","Zaniolo","Brescianini","Cuadrado"
  ],

  "Fiorentina": [
    "De Gea","Terracciano","Dodô","Pongracic","Comuzzo",
    "Ranieri","Gosens","Biraghi","Mandragora","Adli",
    "Cataldi","Richardson","Colpani","Gudmundsson","Sottil",
    "Kean","Beltrán","Ikoné","Kouamé","Parisi"
  ],

  "Bologna": [
    "Skorupski","Ravaglia","Posch","Beukema","Lucumí",
    "Casale","Lykogiannis","Miranda","Freuler","Aebischer",
    "Moro","Ferguson","Orsolini","Ndoye","Karlsson",
    "Castro","Dallinga","Odgaard","Urbanski","Fabbian"
  ],

  "Torino": [
    "Milinković-Savić","Paleari","Coco","Masina","Maripán",
    "Vojvoda","Pedersen","Lazaro","Ricci","Linetty",
    "Ilić","Vlasic","Adams","Sanabria","Zapata",
    "Karamoh","Njie","Gineitis","Tameze","Sosa"
  ]

});
Object.assign(REAL_SQUADS, {

  "Palermo": [
    "Desplanches","Ceccaroni","Nedelcearu","Lund",
    "Segre","Ranocchia","Brunori","Di Mariano",
    "Le Douaron","Insigne","Saric","Vasic",
    "Gomes","Nikolaou","Pierozzi","Henry",
    "Diakité","Buttaro"
  ],

  "Sampdoria": [
    "Ghidotti","Romagnoli","Veroli","Depaoli",
    "Ricci","Kasami","Yepes","Pedrola",
    "Coda","Tutino","Borini","Bereszynski",
    "Ioannou","Bellemo","Meulensteen",
    "Girelli","La Gumina","Murru"
  ],

  "Bari": [
    "Radunovic","Vicari","Pucino","Dorval",
    "Maita","Benali","Sibilli","Favasuli",
    "Lasagna","Novakovich","Maiello","Matino",
    "Bellomo","Achik","Ricci","Manzari",
    "Edjouma","Lella"
  ],

  "Venezia": [
    "Joronen","Candela","Idzes","Sverko",
    "Busio","Tessmann","Andersen","Pohjanpalo",
    "Pierini","Oristanio","Altare","Zampano",
    "Ellertsson","Bjarkason","Johnsen",
    "Doumbia","Caviglia","Haps"
  ],

  "Parma": [
    "Suzuki","Delprato","Osorio","Valenti",
    "Bernabé","Sohm","Man","Mihaila",
    "Bonny","Charpentier","Hernani","Estevez",
    "Camara","Circati","Benedyczak",
    "Partipilo","Balogh","Coulibaly"
  ],

  "Frosinone": [
    "Cerofolini","Monterisi","Marchizza","Lusuardi",
    "Barrenechea","Mazzitelli","Harroui","Soulé",
    "Cheddira","Kaio Jorge","Oyono","Brescianini",
    "Caso","Reinier","Gelli",
    "Bourabia","Lirola","Okoli"
  ]

});