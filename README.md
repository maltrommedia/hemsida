# Maltrom Media – hemsida

Vanlig hemsida i HTML, CSS och JavaScript. Inga program behövs för att ändra den, bara en textredigerare.
Öppna `index.html` i webbläsaren för att se sidan.

## Var ändrar jag vad?

| Jag vill ändra… | Fil | Var |
|---|---|---|
| E-post, telefon, org.nr, Instagram, TikTok | `config.js` | Överst i filen |
| Siffran "[ANTAL] personer per dag" | `config.js` | `stats` > `perDay` |
| Hur formuläret skickas (direkt som e-post) | `config.js` | `formEndpoint` |
| Priser | `index.html` | Sektionen "PRISER" och listan "Paket" i formuläret (ändra båda) |
| Villkor | `index.html` | Sektionen "VILLKOR" (varje punkt är ett `<li>`) |
| Text på startsidan, Produktion, Om oss | `index.html`, `produktion.html`, `om-oss.html` | Texten står i klartext, kommentarerna visar vilken sektion som är vilken |
| Engelsk text | `lang.js` | Hitta nyckeln (`data-i18n="…"` i HTML) och ändra texten |
| Färger, neonljus, bakgrundens styrka och bredd | `style.css` | Överst, under `:root` |
| Typsnitt | `style.css` | `h1, h2, h3` (Tektur) och `body` (Arial) |
| Ikonen på webbläsarens flik | `assets/favicon.png` | Byt filen mot en ny med samma namn |
| Logotyp | `assets/logo.png` | Byt filen mot en ny med samma namn |
| PDF för politisk reklam och spelreklam | `assets/pdf/` | Byt filerna mot nya med samma namn |

I alla filer finns kommentarer som förklarar vad varje del gör. I HTML-filerna står de som `<!-- … -->`, i CSS och JavaScript som `/* … */` och `// …`.

## Filer

| Fil | Vad den är |
|---|---|
| `index.html` | Reklamplats (startsidan): rubrik, siffror, priser, format, skärmar, beställning, villkor |
| `produktion.html` | Produktion: bild- och videotjänster, så går det till, tidigare jobb, kontakt |
| `om-oss.html` | Om oss: Maltrom Media och Milad Miri |
| `style.css` | Utseendet |
| `config.js` | Dina uppgifter |
| `lang.js` | Engelska texter (språkknappen) |
| `script.js` | Funktioner: språkknapp, formulär, fyller i uppgifter från config.js |
| `assets/` | Logotyp, ikon, typsnittet Tektur, PDF-filer |

## Språkknappen (SV / EN)

Texten i HTML-filerna är svenska. Den engelska texten står i `lang.js`. Ändrar du en svensk text behöver du ofta ändra den engelska också.
Lägger du till en ny text som ska kunna översättas: ge elementet `data-i18n="min.nyckel"` och lägg till `"min.nyckel": "English text"` i `lang.js`.

## Platshållare (det som saknas)

- **Bilder:** alla rutor med texten "Bild kommer" är platshållare. Byt ut en ruta mot en bild genom att ersätta
  `<div class="ph wide" …>Bild kommer</div>` med `<img src="assets/min-bild.jpg" alt="Beskrivning av bilden" style="width:100%;border-radius:14px">`.
  Lägg bildfilen i mappen `assets/`.
- **Siffran per dag:** står som `[ANTAL]` (gulmarkerat) tills du fyller i den i `config.js`.
- **Instagram och TikTok:** länkarna går till `instagram.com/maltrommedia` och `tiktok.com/@maltrommedia`. Kontrollera att de stämmer.
  Under "Följ oss på sociala medier" visas textknappar. Vill du ha plattformarnas officiella logotyper: ladda ner dem från Instagrams och TikToks egna brandsidor, lägg filerna i `assets/` och byt texten i `<a class="social-link">` mot `<img src="assets/instagram.svg" alt="" width="24" height="24">` (behåll `aria-label`).

## Org.nummer

Org.numret i sidfoten kommer från `config.js` (`orgNr`). För en enskild firma är det ditt personnummer och det syns då för alla som besöker sidan.
Vill du dölja det, sätt `orgNr: ""`.

## Beställningsformuläret

- Om `formEndpoint` i `config.js` är tom öppnas kundens e-postprogram med ett färdigt mejl till din adress.
- För att få beställningen direkt som e-post: skapa ett formulär hos en tjänst som Formspree, kopiera adressen de ger dig (ser ut som `https://formspree.io/f/xxxxxxxx`) och klistra in den i `formEndpoint`.

## Publicera på GitHub Pages

1. Skapa ett konto på github.com och ett nytt repository (till exempel `maltrommedia`).
2. Ladda upp alla filer och mappar från den här mappen (`Add file` > `Upload files`).
3. Gå till `Settings` > `Pages`, välj `Deploy from a branch`, grenen `main` och mappen `/ (root)`, och spara.
4. Efter någon minut får du en adress. För att använda `maltrommedia.se` lägger du till domänen under `Custom domain` och pekar domänens DNS enligt instruktionen där.

## Saknas fortfarande

Integritetspolicy (formuläret samlar in namn och e-postadress) och avtalsvillkor om betalningstid, avbokning, ansvar och uteblivet visande.
