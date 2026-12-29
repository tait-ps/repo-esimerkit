---
icon: simple/markdown
---

# Markdown tiivistetysti

## Otsikot (header)

H1-otsikko on päätason otsikko; tällä sivulla H1-otsikkona on **Markdown tiivistetysti**. H2-H5 ovat aliotsikoita.

```
# H1 otsikko
## H2 otsikko
### H3 otsikko
#### H4 otsikko
##### H5 otsikko
###### H6 otsikko
```

## Tekstin muotoilu

```
**lihavoitua tekstiä**
*kursivoitua tekstiä*
***lihavoitua ja kursivoitua tekstiä***
~~viivattu teksti~~
`koodi tekstin joukossa`
```

## Linkit ja kuvat

```
[Linkin teksti](https://example.com)
[Linkki otsikolla](https://example.com "Leijutusotsikko")
![Vaihtoehtoinen kuvaus tekstinä, jos kuva ei näy oikein](image.jpg)
![Kuva otsikolla](image.jpg "Kuvan otsikko")
```

## Luettelot

```
Järjestämätön luettelo:

- Asia 1
- Asia 2
    - Sisennetty asia

Järjestetty luettelo:

1. Ensimmäinen
2. Toinen
3. Kolmas
```

## Lainauslohko (block quote)

```
> Tämä on lainauslohko
> Ja se jatkuu useammalle riville
>> Tämä lainaus on sisennetty
```

## Koodilohkot

````
```javascript
function hello() {
  console.log("Hello, world!");
}
```
````

## Taulukot

```
| otsikko 1 | otsikko 2 | otsikko 3 |
|----------|----------|----------|
| Rivi 1    | Data     | Data     |
| Rivi 2    | Data     | Data     |
```

## Vaakaviiva

Jos haluat jakaa tekstiä vaakaviivalla, voit tehdä sen näillä tavoilla:

```
---
tai
***
tai
___
```

## Tehtävälista

```
- [x] Suoritettu tehtävä
- [ ] Keskeneräinen tehtävä
- [ ] Kolmas tehtävä
```

## Merkkien suojaaminen (karkaavat merkit)

```
Käytä kenoviivaa suojataksesi merkkejä: \* \_ \# \`
```

## Rivinvaihto

```
Päätä rivi kahdella (2) välilyönnillä  
luodaksesi rivinvaihdon.

Voit myös jättää tyhjän rivin ennen uutta lausetta.
```
