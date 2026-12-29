---
icon: lucide/sparkles
---

# Mikä on Zensical?

Zensical on *Material for MkDocsin* tekijöiden julkaisema **staattinen sivustogeneraattori**. Sen perimmäinen tarkoitus on yksinkertaistaa (projekti)dokumentaation rakentamista ja ylläpitoa. Zensical on suunniteltu avaimet käteen-ratkaisuksi, jonka voi ottaa helposti ja nopeasti käyttöön.

Koko dokumentaatio löydettävissä Zensicalin omilta sivuilta: [zensical.org](https://zensical.org/docs/).

## Miksi käyttää sitä?

Zensicalin, tai minkä tahansa sen kaltaisen työkalun käyttäminen säästää aikaa ja vaivaa dokumentaation kanssa. Sen sijaan, että joudut erikseen formatoimaan kaiken omin käsin, voit käyttää tehokkaita työkaluja ja niiden sisäänrakennettuja automaatioputkia prosessin virtaviivaistamiseksi.

## Ominaisuuksia

??? info "Klikkaa minua"

    Markdownilla tehty dokumentaatio on helppo tapa esitellä omaa tietotaitoasi ja tekemiä projektejasi. Markdown-työkalut tukevat kuvia, graafeja, taulukoita ja matemaattisia kaavoja - voit siis huoletta selittää esimerkiksi **KNN-algoritmin** toiminnasta myös matemaattisilla funktioilla, kuten vaikka kertomalla euklidisesta etäisyydestä:
    Wikipediassa mainitaan euklidisen metriikan (tai euklidisen etäisyyden) olevan matematiikassa tavanomainen tapa määritellä etäisyys kahden pisteen välillä. Pisteiden välinen etäisyys on *positiivinen reaaliluku*. [^1]
    $$
    \sqrt{\sum_{i=1}^{n}(p_i - q_i)^2}
    $$
    *Matemaattinen kuvaus pisteiden P ja Q etäisyyden välillä n-ulotteisessa avaruudessa.*

## Komennot

* [`zensical new`][new] - luo uusi projekti
* [`zensical serve`][serve] - käynnistä paikallinen web-palvelin
* [`zensical build`][build] - rakenna sivu

  [new]: https://zensical.org/docs/usage/new/
  [serve]: https://zensical.org/docs/usage/preview/
  [build]: https://zensical.org/docs/usage/build/

## Esimerkkejä

### Admonitions

> Lue dokumentaatio täältä: [documentation](https://zensical.org/docs/authoring/admonitions/)

!!! vinkki

    Tämä on **note** -tyyppinen admonition. Sen avulla on helppo korostaa asioita.

!!! warning

    Tämä on **warning** -tyyppinen admonition. Huomioi tässä laatikossa mainitut asiat!

### Yksityiskohdat

> Referoi [dokumentaatiota.](https://zensical.org/docs/authoring/admonitions/#collapsible-blocks)

??? info "Laajenna laatikkoa klikkaamalla"

    Tämän laatikon sisältö pysyy piilossa siihen asti, että se klikataan auki.
    Hyödyllinen pitkiin selostuksiin ja UKK-blokkeihin.

## Koodilohkot

> Kts. [dokumentaatio.](https://zensical.org/docs/authoring/code-blocks/)

``` python hl_lines="2" title="Code blocks"
# tämä koodi on Zensicalin oma esimerkki, jätetty havainnollistamaan koodilohkoja dokumentaatiossa
def greet(name):
    print(f"Hello, {name}!")  # (1)!


greet("Python")
```

1.  > Go to [documentation](https://zensical.org/docs/authoring/code-blocks/#code-annotations)

    Code annotations allow to attach notes to lines of code.

Koodia voi myös korostaa samalla rivillä muun tekstin ohessa: `#!python print("Hello, Python!")`.

## Sisältöikkunat

> Referoi dokumentaatiota täältä: [dokumentaatio.](https://zensical.org/docs/authoring/content-tabs/)

=== "Python"

    ``` python
    # Zensicalin oma esimerkki 1
    print("Hello from Python!")
    ```

=== "Rust"

    ``` rs
    // Zensicalin oma esimerkki 2
    println!("Hello from Rust!");
    ```

## Kaaviot

> Kaavioiden [dokumentaatio.](https://zensical.org/docs/authoring/diagrams/)

``` mermaid
graph LR
  A[Aloitus] --> B{Virhe?};
  B -->|Kyllä| C[Hmm...];
  C --> D[Debug];
  D --> B;
  B ---->|Ei| E[Ei ongelmia!];
```

## Viittaukset (footnotes)

> Viittauksien [dokumentaatio.](https://zensical.org/docs/authoring/footnotes/)

Lause, jossa on käytetty footnote-viittausta.[^2]

Jos siirrät kursorin viittauksen päälle, se näkyy työkaluvihjeenä (tooltip).
Käytetyt viittaukset näkyvät sivun alareunassa. Samalla nähdään myös kaikki ne kohdat, jolloin ko. lähteeseen on viitattu.

[^2]: Tämä on viittaus.
[^1]: https://fi.wikipedia.org/wiki/Euklidinen_metriikka


## Muotoilu

> Referoi [dokumentaatiota.](https://zensical.org/docs/authoring/formatting/)

- ==Tämä teksti on korostettu (highlight)==
- ^^Tämä teksti on alleviivattu (underline)^^
- ~~Tämä teksti on yliviivattu (strikethrough)~~
- H~2~O
- A^T^A
- ++ctrl+alt+del++

## Ikonit ja emojit

> Lisätiedot saatavilla [dokumentaatiosta.](https://zensical.org/docs/authoring/icons-emojis/)

* :sparkles: `:sparkles:`
* :rocket: `:rocket:`
* :tada: `:tada:`
* :memo: `:memo:`
* :eyes: `:eyes:`

## Matematiikka

> Lisätietoja [dokumentaatiossa.](https://zensical.org/docs/authoring/math/)

$$
\cos x=\sum_{k=0}^{\infty}\frac{(-1)^k}{(2k)!}x^{2k}
$$

!!! warning "Puuttuva konfiguraatio"
    Huomioi, että MathJax tuodaan käyttöön `script`-tägillä tälle sivulle. Sitä ei ole konfiguroitu koko sivustolle - jottei sitä turhaan lisätä sivuille, jotka eivät sitä tarvitse. Mikäli tarvitset aritmeettisia operaatioita enemmän ja useammalla sivulla, lue Zensicalin omasta dokumentaatiosta MathJaxin konfiguraatiosta.

<script id="MathJax-script" src="https://unpkg.com/mathjax@3/es5/tex-mml-chtml.js"></script>
<script>
  window.MathJax = {
    tex: {
      inlineMath: [["\\(", "\\)"]],
      displayMath: [["\\[", "\\]"]],
      processEscapes: true,
      processEnvironments: true
    },
    options: {
      ignoreHtmlClass: ".*|",
      processHtmlClass: "arithmatex"
    }
  };

  document$.subscribe(() => {
    MathJax.startup.output.clearCache()
    MathJax.typesetClear()
    MathJax.texReset()
    MathJax.typesetPromise()
  })
</script>

## Tehtävälistat

> Lisätiedot [dokumentaatiossa.](https://zensical.org/docs/authoring/lists/#using-task-lists)

* [x] Asenna Zensical
* [x] Konfiguroi `zensical.toml`
* [x] Kirjoita dokumentaatiota
* [x] Julkaise mihin tahansa ympäristöön

## Työkaluvihjeet (tooltips)

> Referoi [dokumentaatiota.](https://zensical.org/docs/authoring/tooltips/)

[Siirrä hiiren kursori tämän tekstin päälle][example]

  [example]: https://example.com "Tämä on työkaluvihje"
