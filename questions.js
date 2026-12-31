// Pitanja za kviz. Za svako slovo ide po jedno pitanje iz svake kategorije, redom kao u "categories".
// Format: [pitanje, TAČAN odgovor, netačan, netačan, netačan] - odgovori se mešaju pri prikazu.
const categories = [
  ["Država", "fa-flag"], ["Grad", "fa-city"], ["Reka, jezero, more", "fa-water"],
  ["Životinja", "fa-paw"], ["Biljka", "fa-seedling"], ["Predmet", "fa-cube"]
];

const questions = {
  A: [
    ["U kojoj državi kenguri žive u divljini?", "Australija", "Austrija", "Argentina", "Albanija"],
    ["Koji je glavni grad Grčke?", "Atina", "Amsterdam", "Ankara", "Alžir"],
    ["Koja reka teče kroz najveću prašumu na svetu?", "Amazon", "Arno", "Amur", "Adiđe"],
    ["Koja životinja liči na krokodila i živi na Floridi?", "Aligator", "Antilopa", "Albatros", "Ajkula"],
    ["Koje voće ima bodljikavu koru i krunu od lišća?", "Ananas", "Avokado", "Aronija", "Artičoka"],
    ["Šta leti i prevozi putnike?", "Avion", "Autobus", "Automobil", "Akvarijum"]
  ],
  B: [
    ["Koja je najveća država Južne Amerike?", "Brazil", "Bolivija", "Belgija", "Bugarska"],
    ["U kom gradu se Sava uliva u Dunav?", "Beograd", "Berlin", "Budimpešta", "Bratislava"],
    ["Koje more se nalazi između Švedske i Letonije?", "Baltičko more", "Barencovo more", "Beringovo more", "Bajkalsko jezero"],
    ["Koji insekt ima crvena krila sa crnim tačkama?", "Bubamara", "Bumbar", "Buva", "Bogomoljka"],
    ["Koje voće je dugačko, žuto i lako se ljušti?", "Banana", "Breskva", "Borovnica", "Brokoli"],
    ["Šta ima dva točka i pedale?", "Bicikl", "Brod", "Balon", "Bubanj"]
  ],
  G: [
    ["U kojoj državi su nastale Olimpijske igre?", "Grčka", "Gana", "Gruzija", "Gvatemala"],
    ["Koji grad se nalazi u Austriji?", "Grac", "Glazgov", "Geteborg", "Gdanjsk"],
    ["Koja je sveta reka u Indiji?", "Gang", "Garona", "Gvadalkivir", "Gradac"],
    ["Koja ptica je simbol mira?", "Golub", "Gavran", "Guska", "Galeb"],
    ["Od kog voća se pravi vino?", "Grožđe", "Grašak", "Grejpfrut", "Glog"],
    ["Koji instrument obično ima šest žica?", "Gitara", "Gusle", "Gong", "Gajde"]
  ],
  K: [
    ["Koja država je poznata po svom Velikom zidu?", "Kina", "Kanada", "Kuba", "Kenija"],
    ["Blizu kog grada se nalaze piramide u Gizi?", "Kairo", "Kijev", "Kopenhagen", "Kazablanka"],
    ["Koje „more“ je zapravo najveće jezero na svetu?", "Kaspijsko more", "Karipsko more", "Karsko more", "Koralno more"],
    ["Koja životinja skače i nosi mladunče u torbi?", "Kengur", "Koza", "Krokodil", "Kamila"],
    ["Od čega se pravi pomfrit?", "Krompir", "Kupus", "Krastavac", "Kruška"],
    ["Šta nas štiti od kiše?", "Kišobran", "Kofer", "Kašika", "Katanac"]
  ],
  L: [
    ["Kojoj državi je glavni grad Riga, rodni grad Mihaila Talja?", "Letonija", "Litvanija", "Luksemburg", "Libija"],
    ["U kom gradu se nalazi Big Ben?", "London", "Lisabon", "Lion", "Lavov"],
    ["Koja je najduža reka u Francuskoj?", "Loara", "Lim", "Laba", "Lena"],
    ["Koga zovu kraljem životinja?", "Lav", "Lisica", "Leptir", "Lasta"],
    ["Šta je spolja zeleno, a iznutra crveno i sočno?", "Lubenica", "Limun", "Luk", "Lešnik"],
    ["Šta palimo kada je u sobi mrak?", "Lampa", "Lopta", "Lonac", "Lopata"]
  ],
  M: [
    ["Kojoj državi je glavni grad Budimpešta?", "Mađarska", "Malta", "Maroko", "Meksiko"],
    ["U kom gradu se nalazi Crveni trg?", "Moskva", "Madrid", "Minhen", "Milano"],
    ["Koje more je toliko slano da u njemu lako plutamo?", "Mrtvo more", "Mramorno more", "Misisipi", "Mlava"],
    ["Koja životinja voli med i zimi spava?", "Medved", "Majmun", "Mačka", "Morž"],
    ["Od kog ploda se pravi čuveno grčko ulje?", "Maslina", "Malina", "Mandarina", "Mango"],
    ["Čime se čisti pod?", "Metla", "Makaze", "Mikrofon", "Merdevine"]
  ],
  N: [
    ["Koja država je poznata po fjordovima, a glavni grad joj je Oslo?", "Norveška", "Nemačka", "Nepal", "Nigerija"],
    ["U kom gradu se održava festival Egzit na Petrovaradinskoj tvrđavi?", "Novi Sad", "Niš", "Nica", "Napulj"],
    ["Koja reka teče kroz Egipat?", "Nil", "Nišava", "Neretva", "Niger"],
    ["Koja životinja ima rog na nosu?", "Nosorog", "Noj", "Nilski konj", "Netopir"],
    ["Koje voće ima isto ime kao boja?", "Narandža", "Nar", "Nana", "Neven"],
    ["Čime sečemo hleb?", "Nož", "Novčanik", "Naočare", "Narukvica"]
  ],
  P: [
    ["Kojoj državi je glavni grad Varšava?", "Poljska", "Portugal", "Peru", "Panama"],
    ["U kom gradu se nalazi Ajfelov toranj?", "Pariz", "Prag", "Podgorica", "Peking"],
    ["Koji je najveći okean na svetu?", "Pacifik", "Po", "Pek", "Persijski zaliv"],
    ["Koja crno-bela ptica ne leti, ali odlično pliva?", "Pingvin", "Papagaj", "Paun", "Pelikan"],
    ["Od čega se pravi kečap?", "Paradajz", "Paprika", "Praziluk", "Pasulj"],
    ["Čime ravnamo izgužvanu odeću?", "Pegla", "Peškir", "Prsten", "Pernica"]
  ],
  R: [
    ["Koja je površinom najveća država na svetu?", "Rusija", "Rumunija", "Ruanda", "Republika Kongo"],
    ["U kom gradu se nalazi Koloseum?", "Rim", "Riga", "Rejkjavik", "Roterdam"],
    ["Koja velika reka teče kroz nemački grad Keln?", "Rajna", "Rona", "Raška", "Rzav"],
    ["Koja životinja izgleda kao da nosi masku oko očiju?", "Rakun", "Rak", "Roda", "Ris"],
    ["Koji cvet ima trnje i često se poklanja zaljubljenima?", "Ruža", "Ruzmarin", "Rotkvica", "Ren"],
    ["Šta đaci nose na leđima?", "Ranac", "Rukavica", "Radio", "Rerna"]
  ],
  S: [
    ["Kojoj državi je glavni grad Beograd?", "Srbija", "Slovačka", "Slovenija", "Sirija"],
    ["U kom gradu se nalazi Baščaršija?", "Sarajevo", "Skoplje", "Sofija", "Split"],
    ["Koja reka teče kroz Pariz?", "Sena", "Sava", "Soča", "Skadarsko jezero"],
    ["Koja životinja ima surlu?", "Slon", "Sova", "Srna", "Som"],
    ["Koji žuti cvet se okreće prema suncu?", "Suncokret", "Spanać", "Smokva", "Salata"],
    ["Šta pokazuje koliko je vreme?", "Sat", "Stolica", "Sto", "Sveća"]
  ]
};
