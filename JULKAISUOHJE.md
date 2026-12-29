# Yksi julkaisu, kolme kanavaa

Instagram @vantaayhdessary ja Facebook Vantaa yhdessä ry (sivutunnus 2090160381080782) julkaistaan samasta hyväksytystä sisällöstä, joka näkyy www.vantaayhdessary.fi:n Ajankohtaista-osiossa. Käytä vain yhdistyksen omaa toimintaa; ei Nurkun sisältöä.

## Kun valmistelet uuden julkaisun

1. Tee juliste virallisella alkuperäisellä logolla (`public/images/vantaa-yhdessa-virallinen-logo.jpeg`). Älä rajaa, uudelleenpiirrä, muuta värejä tai käytä vanhaa logoa. Tarkista kuva visuaalisesti, sisältö, ajat, paikat, kieliversiot ja mahdolliset kuvalupavaatimukset.
2. Tee uusi haara julkaisua varten; lisää valmis jpg/png-kuva kansioon `public/images/`. Laske kuvan SHA-256. Älä vielä julkaise Upload-Postissa erikseen, jotta julkaisua ei tule kahdesti.
3. Lisää **yksi** uusi tietue tiedostoon `app/publications-approved.json`. Vain hyväksytyt julkaisut, uniikki pysyvä id; `date` = julkaisupäivä Suomessa. Tarkista julkaisun esikatselu haarassa.
4. Varmista ennen yhdistämistä Upload-Postissa että tili on maksuton Default, auto-upgrade on pois, ja vähintään kaksi maksutonta julkaisukertaa jäljellä. Hyväksy ja yhdistä main-haaraan julkaisupäivänä.
5. Vercel päivittää kotisivun ja GitHub Actions lähettää automaattisesti saman julisteen ja kuvatekstin molempiin somekanaviin. Tarkista Actions-tulos sekä molemmat somejulkaisut. Verkko- ja palveluviiveet voivat erottaa näkyvyyshetket muutamalla minuutilla.
6. Jos some epäonnistuu, älä tee uutta tunnistetta, älä lähetä samaa julkaisua sokkona uudelleen. Tarkista Upload-Postin historia ja korjaa vain epäonnistunut kanava; verkkosivulla julkaisu saattaa jo näkyä.

Tiedoston tietueen esimerkki (ei todellinen julkaisu):
```json
{
  "id": "2027-01-15-esimerkki",
  "date": "2027-01-15",
  "title": "Julkaisun otsikko",
  "summary": "Kotisivun selkokielinen kuvaus",
  "caption": "Sama somekuvateksti, halutut kieliversiot mahtuen 2200 merkkiin.",
  "image": "/images/uusi-juliste.jpg",
  "imageSha256": "TARKISTETUN_JULISTEEN_SHA256",
  "logoSha256": "a2b593780eef3c84a8588c328c0d6e0513ada8da5f9f28307bd22b850f5c0986",
  "approved": true,
  "brandChecked": true
}
```

## Turva ja kustannukset

- GitHubin julkisessa repossa vain standardi ubuntu-latest-runner, ei maksullisia lisäosia, cacheja tai artefakteja.
- Upload-Postin nykyinen maksuton tili: yhteensä 10 kanavajulkaisua / 30 päivän käyttöikkuna, kaksi per Instagram+Facebook-julkaisu. Maksullista tilausta ei aktivoida; automaatio pysähtyy, jos ehtoja ei pystytä varmistamaan.
- Salainen API-avain vain GitHub Actions -salaisuutena `UPLOAD_POST_API_KEY`; ei lähdekoodiin, julkaisulistaan tai lokiin. Actionsin käsin käynnistys tarkistaa kanavat ja käyttörajan eikä julkaise.
- Vanha julkaisuhistoria tiedostossa publications.js ei laukaise somejulkaisua. Uusia tunnisteita ei kierrätetä.
- Jos julkaiset suoraan Meta Business Suitesta tai Instagramista, se ei laukaise tätä prosessia. Käytä yhteistä julkaisulistaa.
