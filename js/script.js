// Tarkistetaan lomakkeen kentät ennen lähettämistä (kutsutaan onsubmit="return tarkista()")
function tarkista() {
  // Haetaan lomake-elementti ja palauteviestin paikka
  const lomake = document.getElementById("kyselylomake");
  const viesti = document.getElementById("viesti");

  // Haetaan syöttökentät niiden sovituilla id-tunnuksilla
  const nimiKentta = document.getElementById("nimi");
  const emailKentta = document.getElementById("email");
  const ikaKentta = document.getElementById("ika");
  const pudotusKentta = document.getElementById("pudotus");
  const tekstiAlue = lomake.querySelector("textarea");

  // Tyhjennetään aiempi viesti ja virhekorostukset
  viesti.textContent = "";
  const kaikkiKentat = [nimiKentta, emailKentta, ikaKentta, pudotusKentta, tekstiAlue];
  kaikkiKentat.forEach((kentta) => {
    if (kentta) {
      kentta.style.border = "";
    }
  });

  // 1. Tarkistetaan, ettei nimi ole tyhjä
  if (!nimiKentta || nimiKentta.value.trim() === "") {
    viesti.style.color = "red";
    viesti.textContent = "Anna nimesi!";
    if (nimiKentta) {
      nimiKentta.style.border = "2px solid red";
      nimiKentta.focus();
    }
    return false;
  }

  // 2. Tarkistetaan sähköpostiosoite tehtävänannon emailIsValid-funktiolla
  const sahkoposti = emailKentta ? emailKentta.value.trim() : "";
  if (!emailIsValid(sahkoposti)) {
    viesti.style.color = "red";
    viesti.textContent = "Anna oikea sähköpostiosoitteesi!";
    if (emailKentta) {
      emailKentta.style.border = "2px solid red";
      emailKentta.focus();
    }
    return false;
  }

  // 3. Tarkistetaan ikä-kenttä
  if (!ikaKentta || ikaKentta.value.trim() === "") {
    viesti.style.color = "red";
    viesti.textContent = "Anna ikäsi!";
    if (ikaKentta) {
      ikaKentta.style.border = "2px solid red";
      ikaKentta.focus();
    }
    return false;
  }

  // 4. Tarkistetaan pudotusvalikko
  if (!pudotusKentta || pudotusKentta.value === "") {
    viesti.style.color = "red";
    viesti.textContent = "Valitse vaihtoehto pudotusvalikosta!";
    if (pudotusKentta) {
      pudotusKentta.style.border = "2px solid red";
      pudotusKentta.focus();
    }
    return false;
  }

  // 5. Tarkistetaan kaikki radionäppäinryhmät (ryhmitelty name-attribuutin mukaan)
  const radioNapit = lomake.querySelectorAll('input[type="radio"]');
  const radioRyhmat = new Set();
  radioNapit.forEach((radio) => {
    if (radio.name) radioRyhmat.add(radio.name);
  });

  for (const ryhmaNimi of radioRyhmat) {
    const valittuRadio = lomake.querySelector(`input[type="radio"][name="${ryhmaNimi}"]:checked`);
    if (!valittuRadio) {
      viesti.style.color = "red";
      viesti.textContent = "Valitse yksi vaihtoehto valintanapeista!";
      return false;
    }
  }

  // 6. Tarkistetaan valintaruudut (vähintään yksi valittuna, jos niitä on lomakkeessa)
  const valintaruudut = lomake.querySelectorAll('input[type="checkbox"]');
  if (valintaruudut.length > 0) {
    const valitutRuudut = lomake.querySelectorAll('input[type="checkbox"]:checked');
    if (valitutRuudut.length === 0) {
      viesti.style.color = "red";
      viesti.textContent = "Valitse vähintään yksi valintaruutu!";
      return false;
    }
  }

  // Kaikki kentät ovat kunnossa: näytetään onnistumisviesti ja estetään sivun turha uudelleenlataus
  viesti.style.color = "green";
  viesti.textContent = "Kiitos! Lomake on täytetty oikein.";
  return false;
}

// Tehtävänannon mukainen sähköpostin tarkistusfunktio (sijoitettu oman funktion jälkeen)
function emailIsValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
