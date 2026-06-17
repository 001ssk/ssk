export const CARS = {
  "BMW 3-seeria E46 (1999–2006)": [
    {title:"Tagaosa aluspinna laagripesad murduvad läbi", desc:"Tagumine subframe kaevub rooste tõttu kerest välja — E46 kõige tuntum ohukoht.", cost:"kallis", estimate:{min:300, max:650}, tags:["vedrustus", "koputus", "leke"], search:"BMW E46 subframe laager"},
    {title:"Jahutussüsteemi plastosad pragevad", desc:"Plastikust ekspansioonipaak ja torud lähevad katki.", cost:"kesk", estimate:{min:140, max:260}, tags:["mootor", "leke"], search:"BMW E46 veepump termostat"},
    {title:"Aknatihendusnurk lekib", desc:"Tagaklaasi tihend laseb niiskust sisse.", cost:"odav", estimate:{min:50, max:120}, tags:["leke", "elekter"], search:"BMW E46 tagumine klaas tihend"}
  ],
  "BMW 3-seeria E90/E91 (2005–2012)": [
    {title:"N47 diisel — ketikomplekt katki tagant", desc:"Kurikuulus N47 mootor, kett puruneb tihti. Täielik mootoririke.", cost:"kallis", estimate:{min:350, max:800}, tags:["mootor", "koputus"], search:"BMW E90 N47 timing chain"},
    {title:"EGR-moodul ummistub", desc:"Mootor kaotab jõudu ja suitsetab.", cost:"odav", estimate:{min:80, max:180}, tags:["mootor", "elekter"], search:"BMW E90 EGR klapp"},
    {title:"Jahutussüsteemi ventilaator lakkab töötamast", desc:"Külmalt või kiirteel võib auto üle kuumeneda.", cost:"kesk", estimate:{min:110, max:240}, tags:["mootor", "elekter"], search:"BMW E90 jahutaja ventilaator"}
  ],
  "BMW 5-seeria E39 (1996–2003)": [
    {title:"Veepump sureb ootamatult", desc:"Eriti plastosaga versioonidel.", cost:"kesk", estimate:{min:130, max:260}, tags:["mootor"], search:"BMW E39 veepump"},
    {title:"Tagumise vasaku nurga laager kulub", desc:"Koputus kurvis.", cost:"odav", estimate:{min:60, max:140}, tags:["vedrustus", "koputus"], search:"BMW E39 tagumine laager"},
    {title:"Mootori juhtimissüsteemi andurid teevad vigu", desc:"Mootor võib olla ebastabiilne ja käivitada kontrolltule.", cost:"kesk", estimate:{min:100, max:220}, tags:["elekter", "mootor"], search:"BMW E39 sensorid"}
  ],
  "Volkswagen Golf 4 (1997–2004)": [
    {title:"1.9 TDI PD klapikaane tihend lekib", desc:"Kõrgema läbisõiduga autod.", cost:"odav", estimate:{min:50, max:110}, tags:["mootor", "leke"], search:"VW Golf 4 PD klapikaane tihend"},
    {title:"Elektriakna käitis keeldub", desc:"Hammasratas puruneb.", cost:"odav", estimate:{min:70, max:150}, tags:["elekter", "koputus"], search:"VW Golf 4 aknamasin"},
    {title:"Kütusepump muutub valjuks ja ebaühtlaseks", desc:"Sõidul võib tulla võimsuse langus.", cost:"kesk", estimate:{min:140, max:280}, tags:["mootor"], search:"VW Golf 4 kütusepump"}
  ],
  "Volkswagen Golf 5 (2004–2008)": [
    {title:"DSG6 mechatronic ebaõnnestub", desc:"Kõige sagedasem rike.", cost:"kallis", estimate:{min:320, max:700}, tags:["elekter", "mootor"], search:"VW Golf 5 DSG mechatronic"},
    {title:"1.9 TDI PD klapikaane tihend", desc:"Õlileke.", cost:"odav", estimate:{min:55, max:120}, tags:["mootor", "leke"], search:"VW Golf 5 PD tihend"},
    {title:"Külmkäivituse probleemid", desc:"Mootor ei käivitu hästi külma ilmaga.", cost:"odav", estimate:{min:60, max:140}, tags:["mootor"], search:"VW Golf 5 külmkäivituse probleem"}
  ],
  "Volkswagen Passat B6 (2005–2010)": [
    {title:"DSG mechatronic — kõige levinum rike", desc:"Auto tõmbab ja ei vaheta käike.", cost:"kallis", estimate:{min:300, max:650}, tags:["elekter", "mootor"], search:"VW Passat B6 DSG mechatronic"},
    {title:"Tagumine amortisaator kulubiresti", desc:"Müra ja ebatasane sõit.", cost:"kesk", estimate:{min:140, max:260}, tags:["vedrustus", "koputus"], search:"VW Passat B6 amortisaator"},
    {title:"Tulede ja elektriseadmete lühised", desc:"Aeg-ajalt võib lülititest tulla vigu.", cost:"odav", estimate:{min:55, max:130}, tags:["elekter"], search:"VW Passat B6 elektriprobleemid"}
  ],
  "Volvo S40/V50 (2004–2012)": [
    {title:"1.6D kõrgsurvepump ebaõnnestub", desc:"Auto läheb limp-modei.", cost:"kallis", estimate:{min:300, max:650}, tags:["mootor"], search:"Volvo V50 1.6D kütusepump"},
    {title:"Esisilla tugivarras kulub", desc:"Koputab madalal kiirusel.", cost:"odav", estimate:{min:70, max:150}, tags:["vedrustus", "koputus"], search:"Volvo V50 lower arm"},
    {title:"Klaasipesuvedeliku pump ei tööta", desc:"Klaasipesu ei tööta korralikult.", cost:"odav", estimate:{min:40, max:90}, tags:["elekter", "leke"], search:"Volvo V50 klaasipesu pump"}
  ],
  "Volvo S60/V70 Mk2 (2000–2009)": [
    {title:"AW55 automaatkast libiseb", desc:"Külmalt eriti.", cost:"kallis", estimate:{min:350, max:750}, tags:["mootor", "elekter"], search:"Volvo V70 AW55 automaatkast"},
    {title:"ETM-moodul sureb", desc:"Mootor võib sõidu ajal seiskuda.", cost:"kesk", estimate:{min:130, max:260}, tags:["mootor"], search:"Volvo V70 ETM"},
    {title:"Pidurite kulumismärgised", desc:"Pidurid võivad hakata halvasti reageerima.", cost:"kesk", estimate:{min:120, max:240}, tags:["pidurid"], search:"Volvo V70 pidurid"}
  ],
  "Volvo XC90 Mk1 (2002–2014)": [
    {title:"AW55 automaatkast libiseb", desc:"Sama probleem kui V70-l.", cost:"kallis", estimate:{min:360, max:760}, tags:["mootor", "elekter"], search:"Volvo XC90 AW55"},
    {title:"Transfer case mootor kulub", desc:"4WD ei lülitu sisse.", cost:"kallis", estimate:{min:350, max:700}, tags:["mootor", "elekter"], search:"Volvo XC90 transfer case"},
    {title:"Keskkonsool ja juhtmestik muutuvad ebakindlaks", desc:"Elektroonilised vead võivad ilmuda aeg-ajalt.", cost:"kesk", estimate:{min:100, max:220}, tags:["elekter"], search:"Volvo XC90 juhtmestik"}
  ]
};

export const MODEL_NAMES = Object.keys(CARS);

export const TAG_LABELS = {
  mootor: 'mootor',
  pidurid: 'pidurid',
  vedrustus: 'vedrustus',
  elekter: 'elekter',
  koputus: 'koputus',
  leke: 'leked'
};
