---
icon: simple/tensorflow
---

# Neuroverkko selaimessa

Tällä sivulla on saatavilla yksinkertainen **MobileNetV3 Small**-neuroverkko, joka on koulutettu tunnistamaan kukkia. Verkko tunnistaa seuraavat kukkalajit:

- Päivänkakkara (daisy)
- Voikukka (dandelion)
- Ruusu (rose)
- Auringonkukka (sunflower)
- Tulppaani (tulip)

---

## Mikä on MobileNet?

MobileNet on Googlen kehittämä, kuvien käsittelyyn suunniteltu konvoluutioverkko eli **CNN**. Neuroverkko tunnistaa kuvista erilaisia piirteitä, esimerkiksi värejä, muotoja ja rakenteita.  

MobileNet on suunniteltu varsin kevyeksi, jotta sitä voidaan käyttää myös laitteissa, joissa laskentatehoa on rajallisemmin. Esimerkiksi älypuhelin pystyy pyörittämään MobileNet-neuroverkkoa. Tällä sivulla huomaat myös, että neuroverkko pyörii suoraan selaimessasi.

---

### Testaa luokittelijaa

Syötä luokittelijalle kuva kukasta, jossa esiintyy yksi viidestä annetusta kukkalajista. Neuroverkko yrittää sen jälkeen päätellä, mitä kukkaa antamasi kuva esittää.

<div id="flower-classifier">

  <p>
    <label for="flower-image">
      <strong>1. Valitse kukkakuva</strong>
    </label>
  </p>

  <input
    type="file"
    id="flower-image"
    accept="image/*"
    disabled
  >

  <p><strong>2. Kuvan esikatselu</strong></p>

  <canvas
    id="flower-preview"
    width="224"
    height="224"
    aria-label="Neuroverkolle annettavan kuvan esikatselu"
    style="max-width:100%; border:1px solid #aaa;"
  ></canvas>

  <p>
    <button
      type="button"
      id="classify-button"
      class="md-button md-button--primary"
      disabled
    >
      Tunnista kukka
    </button>
  </p>

  <p id="model-status" role="status" aria-live="polite">
    Odotetaan neuroverkon latautumista...
  </p>

  <div id="flower-results" aria-live="polite"></div>

</div>

    
!!! info "Huomaa"
    Neuroverkko toimii suoraan selaimessasi; valitsemaasi kuvaa ==ei tarvitse lähettää palvelimelle== tunnistamista varten.

---

## Miten kukkien tunnistaminen toimii?

Kukkalajin tunnistaminen tapahtuu neljän vaiheen kautta.

### Vaihe 1, kuvan esikäsittely

Valitsemasi kuva muunnetaan neuroverkolle sopivaan muotoon. Kuva skaalataan ja rajataan ==224 x 224 px== -kokoon. Samalla kuvan väriarvot normalisoidaan.

### Vaihe 2, neuroverkko käsittelee kuvan

Seuraavaksi MobileNet tutkii kuvasta erilaisia piirteitä; se käyttää koulutuksen aikana oppimiaan painokertoimia muodostaakseen ennusteen.

### Vaihe 3, tulokset muunnetaan todennäköisyyksiksi

MobileNet palauttaa viisi lukuarvoa (sillä kukkalajien luokkia on viisi). Sen jälkeen **Softmax**-funktio muuntaa arvot todennäköisyysjakaumaksi, jonka summa on 100 %.

### Vaihe 4, ennuste esitetään käyttäjälle

Viimeisenä vaiheena sovellus näyttää kukkalajit ja niiden todennäköisyydet. Suurimman arvon saanut kukkalaji on MobileNetin tekemä ennuste kuvan kukasta.

!!! warning "Tekoäly voi erehtyä"
    Muista, että neuroverkko ei aina tunnista kukkaa oikein ja voi antaa väärän ennusteen esimerkiksi tilanteessa, jossa kuva on epäselvä tai kuvan kukka ei kuulu koulutuksessa käytettyihin luokkiin.

    Suuri prosenttiluku ei myöskään automaattisesti takaa, että ennuste on oikea. Se vain indikoi mallin olevan varmin kyseisestä luokasta.

---

??? info "Pohdintakysymyksiä"
    - Tunnistaako neuroverkko eri kukkalajit oikein?
    - Mitä tapahtuu tilanteessa, jossa kuvassa näkyy useita kukkia?
    - Miten kuvan rajaus vaikuttaa ennusteeseen?
    - Mitä tapahtuu, jos neuroverkolle syötetään kuva, jossa ei ole kukkaa?
    - Miksi neuroverkko tarvitsee koulutusdataa toimiakseen?

---

## Mitä tekniikoita sovellus käyttää?

| **Tekniikka** | **Käyttötarkoitus** |
| --- | --- |
| MobilenetV3 Small | Kukkien tunnistaminen |
| ONNX | Neuroverkon tallennusmuoto |
| ONNX Runtime Web | Neuroverkon suorittaminen selaimessa |
| JavaScript | Kuvankäsittely ja käyttöliittymä |
| WebAssembly | Neuroverkon laskenta selaimessa |
| Zensical | Verkkosivuston rakentaminen |
| GitHub Pages | Verkkosivuston julkaisu |

---

## Mallin ja kuva-aineiston lisenssit

Sivun esimerkissä käytetään valmiiksi koulutettuun MobileNetV3 Small -malliin perustuvaa kukkaluokittelijaa. Mallia on hienosäädetty kukkakuvilla.

- **Mallin ohjelmistopohja;** MobileNetV3 Small on toteutettu [Torchvision-kirjastolla](https://github.com/pytorch/vision), jonka ohjelmistolisenssi on **BSD 3-Clause**. Lisenssi sallii ohjelmiston käytön, muokkaamisen ja jakamisen ehtojen mukaisesti. [Lue lisenssi](https://github.com/pytorch/vision/blob/main/LICENSE).
- **Esikoulutetut painokertoimet;** mallissa on käytetty Torchvisionin valmiita ==ImageNet==-painoja. Kirjaston BSD-lisenssiä ei pidä automaattisesti tulkita erilliseksi vahvistukseksi kaikkien esikoulutettujen painojen jälleenjakeluoikeuksista. Tarkista painojen ehdot ennen mallin julkaisemista tai uudelleenjakelua. [Mallin ja painojen dokumentaatio](https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.mobilenet_v3_small.html).
- **Koulutuskuvat;** kukkakuvat ovat TensorFlow'n *flower_photos*-esimerkkiaineistosta. Aineiston kuvat on julkaistu ==Creative Commons Attribution 2.0 (CC BY 2.0)== -lisenssillä. Kuvia saa käyttää ja muokata, kun alkuperäiset kuvaajat ja lähteet mainitaan lisenssin edellyttämällä tavalla ja muutokset ilmoitetaan. [Aineiston esittely](https://www.tensorflow.org/tutorials/load_data/images) · [CC BY 2.0 -lisenssi](https://creativecommons.org/licenses/by/2.0/).

Kuvien tekijät ja alkuperäiset lähteet on lueteltu aineistopaketin **`LICENSE.txt`**-tiedostossa. Jos julkaiset aineiston kuvia esimerkiksi omassa Pages-sivustossasi, lisää käytettyjen kuvien yhteyteen tarvittavat tekijä- ja lisenssimaininnat. Pelkkä aineiston nimen mainitseminen ei välttämättä riitä yksittäisten kuvien tekijöiden nimeämiseen.

!!! info "Miksi lisenssitiedot ovat tärkeitä?"

    Avoimesti saatavilla oleva malli tai kuva ei tarkoita, että sitä saisi käyttää ilman ehtoja. Tarkista aina aineiston ja ohjelmiston lisenssi ennen kuin julkaiset tai jaat niitä eteenpäin.
