# Kyselylomake – ryhmätyö

Sivu: Sivu: https://robertfarm-hub.github.io/kyselylomake-ryhma-tyo/

## Työnjako
| Tekijä | Osa-alue | Tiedosto |
|---|---|---|
| Iiris | HTML | index.html |
| Roope | CSS | css/styles.css |
| Bohdan | JavaScript | js/script.js |

## Luokkakartta
| Luokka / id | Elementti | Mitä sisällä |
|---|---|---|
| `sivu` | main | koko sivu: otsikko, kuvaus, lomake, viesti |
| `#otsikko` | h1 | – |
| `#kuvaus` | p | – |
| `#kyselylomake` | form | kentät, ryhmät ja lähetysnappi |
| `kentta` | section | yksi label + input / select / textarea + `ohje` |
| `ohje` | p | kentän ohjeteksti, kentän alla |
| `ryhma` | fieldset | legend + useampi `valinta` |
| `valintaryhma` | fieldset | lisäluokka `ryhma`-elementeille |
| `valinta` | label | yksi radio tai checkbox + teksti |
| `#laheta` | button | – |
| `#viesti` | p | tyhjä, JS kirjoittaa tähän palautteen |

Kenttien id:t käyttäjätarinoiden mukaan: input `#nimi`, `#email`, `#ika`, select `#pudotus`, labelit `#nimisyotto`, `#emailsyotto`, `#ikasyotot`.

## Valitsimet, joihin CSS voi luottaa
`.sivu`, `#otsikko`, `#kuvaus`, `#kyselylomake`,
`.kentta label`, `.kentta input`, `.kentta select`, `.kentta textarea`, `.ohje`,
`.ryhma legend`, `.valinta input`, `#laheta`, `#laheta:hover`, `#viesti`

## HTML–JS-kytkentä
- CSS: `<link rel="stylesheet" href="css/styles.css">`
- JS: `<script src="js/script.js" defer></script>`
- Lomake: `<form id="kyselylomake" onsubmit="return tarkista()">`
- `tarkista()` tarkistaa kentät järjestyksessä ja kirjoittaa ensimmäisen virheen tai kiitosviestin `#viesti`-elementtiin. Se palauttaa aina `false`, joten lomake ei lähde palvelimelle.