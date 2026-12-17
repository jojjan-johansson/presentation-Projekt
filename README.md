# En resa genom digitalisering och effektivisering inom Sektor Välfärd

## Syfte och målgrupp

En webbaserad presentation om systemteamets arbete och pågående digitalisering.
Den är avsedd för politiker och enhetschefer inom kommunen.

> **Åtkomst:** Målgruppen begränsar inte vem som kan se materialet. Webbplatsen
> har ingen inloggning, så det som publiceras öppet kan läsas av alla.

## Funktionalitet

- Presentationssidor med en gemensam meny där aktuell sida markeras.
- Diagram över supportkapacitet (`support.html`).
- Sidan APN (`apn.html`) förklarar privat APN från Telia med en egen, förenklad flödesbild (HTML/CSS/SVG). Animationen stannar efter cirka fem sekunder och stängs av vid minskad rörelse.
- Sidan Freja OrganisationsID (`freja.html`) förklarar tjänstelegitimation för medarbetare, även på delade arbetstelefoner, med egna schematiska bilder.
- Sidan Treserva-appen (`treserva.html`) beskriver även de utökade mobilfunktionerna: sökning, sekretess och samtycke, Att göra och skanning. Skisserna är schematiska.
- Sidan Tal till text (`tal-till-text.html`) beskriver pilot med tal-till-text i Treserva mobil-app tillsammans med CGI. Ljudvågsanimationen stannar efter cirka fem sekunder och stängs av vid minskad rörelse.
- Sidan Framtid (`framtid.html`) presenterar egenutvecklade lösningar (Workflow, Nivilk, JJStatistik och presentationen), värdet av intern kompetens, säkerhet, AI och principen Human in the Loop. Skisserna är schematiska och innehåller ingen verklig data.
- Knapp för att scrolla till toppen. Den finns på sidor som laddar `script.js`.

## Teknik och arkitektur

Statisk webbplats med HTML, CSS och JavaScript. Det finns ingen server-kod,
databas eller byggprocess. Menyn skapas av `navbar.js`, så JavaScript krävs för
navigeringen.

## Projektstruktur

| Fil eller mapp | Innehåll |
|---|---|
| `index.html` | Startsida |
| Övriga `*.html` | Presentationssidor |
| `style.css` | Gemensam stil. Vissa sidor har även egen stil |
| `navbar.js` | Meny, markering av aktuell sida och hoppa-över-länk |
| `script.js` | Knappen "Till toppen" |
| `support.js` | Diagrammen |
| `img/` | Bilder. Sidorna använder WebP-kopior av de största bilderna |
| `tests/check.py` | Enkel kontroll av länkar och alt-texter |

### Filer som inte ingår i menyn

- `stadning.html`, `footer.html` och `header.js`.
- Flera bilder i `img/` används inte, bland annat PNG-original som har
  WebP-kopior.

Allt i den publicerade mappen går att hämta, även filer som ingen sida länkar till.

## Köra lokalt

Ingen installation behövs. Öppna `index.html` i en webbläsare, eller starta en
lokal server från projektets rot:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Öppna sedan <http://127.0.0.1:8000/>. Diagrammen kräver internetanslutning.
Projektet har inga miljövariabler eller hemligheter.

## Testning

```bash
python3 tests/check.py
for f in *.js; do node --check "$f"; done   # kräver Node.js
```

Kontrollera manuellt i webbläsaren före en presentation eller publicering:

1. Alla menylänkar fungerar och rätt sida markeras.
2. Konsolen (F12) visar inga fel.
3. Diagrammen visas på sidan Supportärenden.
4. Sidorna går att läsa i mobilbredd (320 px) och vid 200 % zoom.
5. Menyn går att använda med Tab och Enter. Första Tab visar "Hoppa till innehållet".

## Säkerhet och externa beroenden

Webbplatsen har inga formulär, ingen inloggning och ingen egen kod som sparar
uppgifter i webbläsaren.

| Beroende | Version | Licens | Användning |
|---|---|---|---|
| [Chart.js](https://www.chartjs.org/) | 4.4.0 | MIT | Diagram, hämtas från jsDelivr |

Chart.js hämtas med fast version och Subresource Integrity (SRI). Vid byte av
version måste `integrity`-värdet i `support.html` bytas. Använd en statisk fil
från npm-paketet (`dist/chart.umd.js`), inte jsDelivrs dynamiskt skapade
`.min.js`. Om biblioteket inte kan laddas visas ett meddelande i stället för
diagrammen. En sökning i OSV vid granskningen i november 2026 gav inga kända
sårbarheter för version 4.4.0. Kontrollera igen vid uppdateringar.

Lägg aldrig lösenord, nycklar eller personuppgifter från verksamhetssystem i
projektet. Kontrollera även innehållet i skärmbilder.

## Tillgänglighet

Målet är att följa WCAG 2.1 nivå AA. **Efterlevnad är inte verifierad.**

Infört: hoppa-över-länk, namngiven meny, markering av aktuell sida, textalternativ
för diagram och skärmbilder, riktiga rubriker och listor, en puls som stannar efter fyra sekunder, förbättrad textkontrast på supportsidan, stöd för minskad rörelse
och bilder som anpassas till skärmbredden.

Kända begränsningar:

- Skärmbilderna av Mitt Treserva innehåller liten text som blir svår att läsa
  vid förstoring.
- Webbplatsen är inte testad med skärmläsarprogram.
- Rubriknivåerna är inte konsekventa, och flera sidor har två `h1`.

Tillgänglighetsredogörelsen finns i `tillganglighet.html` och länkas från
sidfoten. Den är ett utkast: kommunen behöver fastställa den och ange en
kontaktfunktion. Uppdatera den när innehållet eller bedömningen ändras.

## Personuppgifter och bilder

Enligt projektägaren innehåller presentationen inga verkliga personuppgifter från
Treserva eller larmsystemet, och bilderna är egenskapade. Detta har inte
verifierats oberoende.

Foton där personer kan kännas igen är i sig personuppgifter. Inför publicering
behöver rättslig grund och information till de avbildade bedömas.

Webbplatsen hämtar Chart.js från jsDelivr. Både jsDelivr och den som driftar
webbplatsen får då tekniska uppgifter från besökaren, till exempel IP-adress.

## Lagar och regelverk

Detta är en preliminär översikt. Den är **inte verifierad mot officiella källor**
och ersätter inte juridisk bedömning.

| Område | Preliminär bedömning |
|---|---|
| GDPR | Relevant på grund av bilder på personer |
| DOS-lagen, WCAG, EN 301 549 | Behöver bedömas utifrån vem som publicerar och för vilka |
| Offentlighet, sekretess, informationsklassning, arkivering | Bedöms enligt kommunens rutiner |
| Upphovsrätt och licenser | Chart.js har MIT-licens. Se även uppgiften om bilder ovan |
| Cookies | Ingen egen kod för cookies eller lagring. Tredje part är inte utredd |
| EU AI Act | Eventuella transparenskrav för AI-bearbetade bilder behöver bedömas |
| NIS2 och svensk cybersäkerhetslag | Gäller i så fall verksamheten. Inte bedömt här |
| Cyber Resilience Act | Sannolikt inte tillämplig, eftersom presentationen inte säljs som produkt |

Ingen licens har fastställts för projektet.

## Publicering och underhåll

Vid granskningen var GitHub Pages aktiverat för roten av grenen `main`. Det
innebär att en push till `main` publiceras. Det finns inget eget CI/CD-flöde.

- Kör testerna ovan före push.
- Återställ en felaktig ändring med `git revert`. Git är även projektets
  versionshistorik.
- Uppdatera datum, planer och uppgifter i presentationen när de ändras.
