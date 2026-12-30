---
icon: lucide/wrench
---

# Zensicalin käyttöönotto

Tällä sivulla perehdytään työkalun käyttöönottoon, prosessin vaiheisiin ja siihen, mitä tehdä mahdollisissa virhetilanteissa.

Tarvittavat asiat käyttöönottoon ovat:

- :simple-python: - Python
- :simple-git: - Git -versionhallintajärjestelmä
- :simple-pypi: - pip -paketinhallinta **tai**
    - :simple-uv: - uv -paketinhallinta
- :octicons-vscode-24: - Visual Studo Code
- :simple-zensical: - Zensical (asennetaan paketinhallinnan kautta)
- :simple-github: - GitHub

---

## Aloitus

??? info "Ympäristömuuttujat"
    Huomioi, että Pythonin tulee olla asetettuna `PATH` -ympäristömuuttujaan. Ympäristömuuttujaan lisääminen on helpointa asennusvaiheessa - Pythonin installer kysyy, haluatko asentaa Pythonin PATHiin. Valitse kyllä ja siirry asennusprosessissa eteenpäin. Älä kuitenkaan huolestu, jos et ole asettanut Pythonia ympäristömuuttujaan, sillä se voidaan lisätä sinne myös jälkeenpäin. Ympäristömuuttujaan lisäämisestä kerrotaan tarkemmin [tässä julkaisussa.](https://pythonguides.com/add-python-to-path/)

### Git

Ensimmäiseksi sinun tulee tarkistaa, että olet asentanut tietokoneellesi *Git*-versionhallinnan.

!!! info "Huom!"
    Git on vain yksi käytetyistä versionhallintajärjestelmistä. Tässä esimerkissä keskitymme Gitin käyttöön - voit kuitenkin halutessasi soveltaa ohjetta eri versinhallintaa varten.

Jos Git ei ole koneellasi asennettuna, voit asentaa sen joko komentokehotteen kautta, tai lataamalla asennustiedoston Gitin omilta sivuilta. Alla on kuvattu lyhyesti tavat, joilla voit asentaa Gitin komentokehotteen kautta eri käyttöjärjestelmillä. Referoi Gitin asennusopasta [täältä.](https://git-scm.com/install/windows)

=== "Windows"
    ```powershell

    winget install --id Git.Git -e --source winget
    
    ```

=== "macOS"
    ```homebrew

    $ brew install git

    ```

=== "Linux"
    ```

    # apt-get install git

    ```

=== "Rakenna suoraan lähteestä"
    ```cli

    $ git clone https://github.com/git/git.git

    ```

---

### Paketinhallinta (pip tai uv)

Seuraavaksi tarkista paketinhallinta. Yleisin käytössä oleva Pythonin paketinhallinta on *pip*. Suosiotaan on kasvattanut myös Astralin *uv*-paketinhallintatyökalu. `uv` hallinnoi myös projektin riippuvuuksia ja ympäristöjä samalla tavoin kuin esimerkiksi `poetry`.

==Jos olet asentanut Pythonin tietokoneellesi (Pythonin) virallisilta sivuilta, on mukana automaattisesti asentunut myös pip.== Voit tarkistaa asennuksen käyttämällä Pythonin sisäänrakennettua `ensurepip` -moduulia, joka asentaa pipin Python-ympäristöön (`python -m ensurepip --upgrade`).


Mikäli haluat käyttää paketinhallintaan `uv`-työkalua, voit asentaa sen helpoiten PyPIn kautta käyttämällä komentoa `pipx install uv` - `pipx` asentaa `uv`:n eristettyyn ympäristöön.  
Halutessasi voit käyttää asentamiseen myös pelkkää `pip install uv` -komentoa.

Ohessa `uv`:n asennusohje eri käyttöjärjestelmille:

=== "Homebrew"
    ```cli
    $ brew install uv
    ```

=== "MacPorts"
    ```cli
    sudo port install uv
    ```

=== "WinGet"
    ```powershell
    winget install --id=astral-sh.uv -e
    ```

=== "Scoop"
    ```cli
    $ scoop install main/uv
    ```

---

### Visual Studio Code

Kehitystyötä varten tarvitset koodieditorin. Tässä esimerkissä käytössä on *Visual Studio Code*

!!! info "Huom!"
    Voit asentaa VS Coden laitteellesi joko Microsoft Storesta (Windows-laite) tai julkaisijan omilta [verkkosivuilta.](https://code.visualstudio.com/download)

Editoriin on suositeltavaa asentaa tarvittavat laajennukset; Pythonilla ohjelmointia varten tarvitset vähintään Python-laajennuksen. Pääset laajennusvalikkoon editorin sisällä näppäinyhdistelmällä ++ctrl+shift+x++.

---

### Zensical

Zensicalin saa asennettua helpoiten paketinhallinnan kautta.

=== "pip"
    ```python
    # luo virtuaaliympäristö
    python -m venv .venv
    # asenna Zensicalin paketti virtuaaliympäristöön
    .venv\Scripts\activate
    pip install zensical
    ```

=== "uv"
    ```python
    # init-komento luo pyproject.toml-tiedoston, jos sitä ei vielä ole
    uv init
    # zensical lisätään projektin riippuvuuksiin
    uv add --dev zensical
    uv run zensical
    ```

!!! tip "Vinkki"
    Kun Zensical on käytössä projektin riippuvuutena, täytyy virtuaaliympäristö ajaa ylös joko käyttämällä `uv run`-komentoa tai tekemällä se manuaalisesti.

Zensicalin asennuksen jälkeen voit siirtyä sen käyttöönottoon haluamassasi projektissa. Siirry siihen kansioon, johon haluat luoda projektidokumentaatiosi ja kirjoita komento `zensical new .`  

Komento luo projektirakenteen seuraavasti:

```
.
├─ .github/workflows
│  └─ docs.yml
├─ docs/
│  ├─ index.md
│  └─ markdown.md
└─ zensical.toml
```

Lopuissa konfiguraatioissa referoi Zensicalin [create your site](https://zensical.org/docs/create-your-site/) -dokumentaatiota.

---

#### Zensical serve

Zensicalin mukana tulee web-palvelin, joten voit tarkastella tekemiäsi muutoksia reaaliaikaisesti. Palvelin rakentaa sivun automaattisesti uudelleen, kun teet muutoksia lähdetiedostoihin. Käynnistääksesi palvelimen, käytä komentoa `zensical serve`. Palvelimen käynnistyttyä se on saavutettavissa osoitteessa `http://localhost:8000`.

---

#### Zensical build

Kun olet saanut haluamasi muutokset tehtyä, voit rakentaa staattisen sivun Markdown-tiedostoistasi komennolla `zensical build`.    
Hakemiston sisällä olevat tiedostot sisältyvät projektisi dokumentaatioon; se ei tarvitse ulkoista tietokantaa tai palvelinta toimiakseen. Staattinen sivu on sellaisenaan valmis julkaistavaksi esimerkiksi *GitHub Pagesiin*.

---

### GitHub

Julkaise projektisi GitHubiin ja ota käyttöön alustan tarjoama *Pages*. Pages on ilmainen julkaisualusta projektisi dokumentaatiolle tai esimerkiksi omalle CV:lle. Saat Zensicalilla rakentamasi staattisen sivun julkaistua Pagesiin seuraavien ohjeiden avulla:

- Siirry siihen GitHub-repositorioon, jonka olet projektillesi luonut. Jos et vielä ole luonut repositoriota (tietovarantoa), luo sellainen. ==Huomioi, että repon näkyvyyden tulee olla julkinen, jotta voit ottaa Pagesin käyttöön.== Muussa tapauksessa sinulla tulee olla Enterprise-versio, jos haluat käyttää Pagesia yksityisellä repositoriolla.
- Commitoi ja puske tekemäsi paikalliset muutokset repoon.
- Navigoi repon GitHub-sivuilla kohtaan `Settings > Pages`. **Build and deployment**-osiossa valitse sivun julkaisutapa *Source*-valikosta. Valitse vaihtoehdoksi ==**GitHub Actions**.==
- Zensical luo automaattisesti workflow'n, jolla sivu voidaan pystyttää GitHub Pagesiin.
- Ensimmäisillä kerroilla sivun rakentumisessa saattaa mennä hieman pidempään, sillä putki täytyy ensin rakentaa. Ole siis kärsivällinen.
- Nyt sinulla pitäisi olla käytössäsi julkaistu sivu GitHub Pagesissa.

??? warning "Vianmääritys: sivu näkyy lokaalisti, mutta ei Pagesissa"
    - Jos sivu toimii paikallisesti, mutta GitHub Pagesissa esimerkiksi admonitionit eli huomautuslaatikot eivät näy oikein, on todennäköinen syy Zensicalin julkaisuputken käynnistymisessä. Tarkista ensimmäiseksi paikalliselta laitteeltasi, että `workflow`-tiedosto on oikeassa paikassa (`.github/workflows/docs.yml`).  
    
    - Tarkista myös workflow-tiedosto - varmista, että `docs.yml` sisältää komennon `zensical build --clean`.  

    - Varmista, että julkaisulähde on **GitHub Actions**.

    - Tallenna ja lähetä muutokset GitHubiin. Lähettäminen käynnistää uuden julkaisuputken, jos workflow on määritelty käynnistymään muutoksista.

    - Tarkista julkaisu GitHubin **Actions**-välilehdeltä. Varmista sieltä, että `Documentation` -workflow on suoritettu onnistuneesti.

    - Testaa sivustoa avaamalla Pages-sivu. Tarkista näkyykö sivulla Markdown-ominaisuudet oikein.


!!! tip "Muista!"
    Sivuston näkyminen verkossa ei automaattisesti takaa, että oikea julkaisuputki on suoritettu. Jos paikallinen ja julkaistu sivusto eroavat toisistaan, tarkista ensimmäisenä `GitHub Actions`-workflow.