# Interactive Website

Ontwerp en maak een interactieve website voor een opdrachtgever.

De instructie vind je in: [WIKI](https://github.com/fdnd-task/fix-the-flow-interactive-website/wiki)

# Interactie bouwen - Card Flip
<!-- Geef je project een titel en schrijf in één zin wat het is -->
Laat een kaartje omdraaien zodra iemand erop klikt met behulp van JavaScript
## Inhoudsopgave
* [Introductie](#introductie)
* [Beschrijving](#beschrijving)
* [Kenmerken](#kenmerken)
* [Bronnen](#bronnen)
* [Licentie](#licentie)

## Introductie
Tijdens deze sprint hebben wij ons bezig gehouden met de interactieve onderdelen van de website. Ik heb me gefocust op het om laten draaien van een kaart.

## Beschrijving
<!-- In de Beschrijving staat hoe je project er uit ziet, hoe het werkt en wat je er mee kan. -->
<!-- Voeg een mooie poster visual toe 📸 -->
<!-- Voeg een link toe naar Github Pages 🌐-->
Ik heb me bezig gehouden met een onderdeel van de website: colleagues. In dit onderdeel kun je gebruik maken van een matching systeem om makkelijk collega's te vinden in het werkveld. In dit matching systeem kun je op een kaart klikken voor meer informatie. Zodra je op "More info" klikt, draait het kaartje om en komt er meer info in beeld.
#### Voorkant van een kaart
<img width="393" height="583" alt="image" src="https://github.com/user-attachments/assets/2ff7af9d-854c-4004-8d87-f55f36d04950" />

#### Achterkant van een kaart
<img width="381" height="578" alt="image" src="https://github.com/user-attachments/assets/23c9527a-ce36-4b3c-9fe6-ab4ddcbb3512" />

Dit was de eerste keer werken met JavaScript voor mij, dus dit was een grote uitdaging. Dit onderdeel is gemaakt in de Figma als idee en ik vind dit een zeer uitwerkbaar idee voor wanneer deze app daadwerkelijk lanceert.
Al mijn code is te vinden in mijn GitHub:
https://xinjuliette.github.io/fix-the-flow-interactive-website/

## Kenmerken
<!-- Bij Kenmerken staat welke technieken zijn gebruikt en hoe. Wat is de HTML structuur? Wat zijn de belangrijkste dingen in CSS? Wat is er met JS gedaan en hoe? -->
Deze code bestaat uit HTML, CSS en JavaScript. Tijdens deze sprint heb ik voor het eerst gewerkt met JavaScript en zelf een script geschreven.

### Button voor omdraaien
Deze `button` heb ik toegevoegd aan de kaart op zowel de voorkant als de achterkant van de kaart. Mijn hypothese was dat het niet intuïtief was om op de kaart te klikken voor meer informatie. Tijdens een User Test heb ik dit kunnen bewijzen met een van mijn project-partners. Je kunt meer lezen over dit probleem door op de volgende link te klikken: https://github.com/savannahvdheld/fix-the-flow-interactive-website/issues/8#issue-6998106093

Bij mijn eigen User Test op hetzelfde onderdeel had ik al een knop toegevoegd waarop stond "More info", dit maakte het duidelijk genoeg dat er op het kaartje geklikt kon worden. Uit mijn User Test kon ik concluderen dat de `button` toevoegen goed bleek te werken, maar dat de tekst hierop nog beter kon worden. Ook de styling hiervan kon nog verbeterd worden aangezien de `button` op dat moment nog teveel op de MeSH-terms leken. Dit probleem is nu verholpen door de knop uniek te maken en een icoon toe te voegen. Hier kun je meer lezen over de User Test: https://github.com/XinJuliette/fix-the-flow-interactive-website/issues/12#issuecomment-7616500658 

### Uitleg draaifunctie
De uiteindelijke versie van JavaScript is kort en bondig. Ik heb hier een `addEventListener` toegevoegd aan beide knoppen aan de voor- en achterkant. Zodra iemand op de knop klikt wordt er een `function` geactiveerd: de kaart draait om.

Hiervoor heb ik dus op beide `button` een event listener toegevoegd en de functies `toonMeer` en `toonMinder`. Deze functies heb ik daarna gedefinieerd met de volgende code:
```javascript
function toonMeer() {
    card.classList.add("is-open");
}
function toonMinder() {
    card.classList.remove("is-open");
}
```
Hierin zie je dat de `function` "toonMeer" de actie `classList.add` heeft. Hierdoor wordt aan de kaart de `class` "is-open" toegevoegd. In de css staat het volgende:
```css
backface-visibility: hidden;
````
Hierin kun je zien dat de `backface-visibility` op "hidden" staat. Dit betekent dat alles wat weggedraait staat van de gebruiker ook niet wordt weergegeven. De achterkant van de kaart staat al omgedraaid:
```css
&.back {
    rotate: y 180deg;
}
```
Zodra de class "is-open" wordt toegevoegd door JavaScript worden de `.front` en `.back` allebei zo geroteerd dat de een op 'hidden' gaat en de ander op 'show' door gebruik te maken van de `backface-visibility`.
```css
    .is-open &.back {
        rotate: y 360deg;
    }
    
    .is-open &.front {
        rotate: y 180deg;
    }
```
## Bronnen
De originele leertaak staat in [WIKI](https://github.com/fdnd-task/fix-the-flow-interactive-website/wiki)

### Figma Design
- https://www.figma.com/design/EJEXRWKJcgaRjUzIWEhgq9/OVERDRACHT-Pediaconnect--FINAL-version-NVK-kleuren-?node-id=3407-48541&t=ESQgIHB93kK5txmo-0

Naast mij hebben ook anderen aan dit project gewerkt. Dit zijn de links naar hun werk:

- https://github.com/XinJuliette/fix-the-flow-interactive-website/
- https://github.com/toonicwesley/fix-the-flow-interactive-website/
- https://github.com/Davidoo379/fix-the-flow-interactive-website/
- https://github.com/savannahvdheld/fix-the-flow-interactive-website/
- https://github.com/SambalSamss/fix-the-flow-interactive-website/
- https://github.com/Rickd377/fix-the-flow-interactive-website/
- https://github.com/Chahedddd/fix-the-flow-interactive-website/


## Contributors
- @XinJuliette
- @ToonicWesley
- @Davidoo379
- @savannahvdheld
- @SambalSamss
- @Rickd377
- @Chahedddd

## Licentie

This project is licensed under the terms of the [MIT license](./LICENSE).

