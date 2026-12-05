# Maltrom Media – hemsida

Vanlig hemsida i HTML, CSS och JavaScript. Inga program behövs för att ändra den, bara en textredigerare.
Öppna `index.html` i webbläsaren för att se sidan.

## Var ändrar jag vad?

| Jag vill ändra… | Fil | Var |
|---|---|---|
| E-post, telefon, org.nr, Instagram, TikTok, Facebook | `config.js` | Överst i filen |
| Siffran "[ANTAL] personer per dag" | `config.js` | `stats` > `perDay` |
| Hur formuläret skickas (direkt som e-post) | `config.js` | `formEndpoint` |
| Priser | `index.html` | Sektionen "PRISER" och listan "Paket" i formuläret (ändra båda) |
| Villkor (kort text på sidan) | `index.html` | Sektionen "VILLKOR" (3–4 meningar) och engelska i `lang.js` (`terms.summary`) |
| Villkor (hela texten) | `assets/pdf/villkor.pdf` | Byt filen mot en ny PDF med samma namn. Knappen "Läs mer" öppnar den |
| Text på startsidan, Produktion, Om oss | `index.html`, `produktion.html`, `om-oss.html` | Texten står i klartext, kommentarerna visar vilken sektion som är vilken |
| Engelsk text | `lang.js` | Hitta nyckeln (`data-i18n="…"` i HTML) och ändra texten |
| Färger, neonljus, bakgrundens styrka och bredd | `style.css` | Överst, under `:root` |
| Färger i mörkt läge (dark mode) | `style.css` | Blocket `html[data-theme="dark"]` precis under `:root` |
| Typsnitt | `style.css` | `h1, h2, h3` (Tektur) och `body` (Cabin) |
| Ikonen på webbläsarens flik | `assets/favicon.png` | Byt filen mot en ny med samma namn |
| Logotyp | `assets/logo.png` (ljust läge) och `assets/logo-white.png` (mörkt läge) | Byt filerna mot nya med samma namn |
| Ikoner för sociala medier | `assets/social/` | Byt filen mot en ny med samma namn (svart ikon på genomskinlig bakgrund) |
| Text om Milad (Om oss) | `om-oss.html` och `lang.js` | Sektionen "OM MILAD MIRI" (`about.m1`–`about.m4` i `lang.js` för engelska) |
| PDF för villkor, politisk reklam och spelreklam | `assets/pdf/` | Byt filerna mot nya med samma namn |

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
| `script.js` | Funktioner: språkknapp, mörkt läge, formulär, fyller i uppgifter från config.js |
| `assets/` | Logotyper (svart och vit), ikon, ikoner för sociala medier, typsnitten Tektur och Cabin, PDF-filer |

## Språkknappen (SV / EN)

Texten i HTML-filerna är svenska. Den engelska texten står i `lang.js`. Ändrar du en svensk text behöver du ofta ändra den engelska också.
Lägger du till en ny text som ska kunna översättas: ge elementet `data-i18n="min.nyckel"` och lägg till `"min.nyckel": "English text"` i `lang.js`.

## Mörkt läge (dark mode)

Det lilla reglaget uppe i menyn (bredvid SV/EN) byter mellan ljust och mörkt läge. Valet sparas i besökarens webbläsare.
Färgerna för mörkt läge står i `style.css` under `html[data-theme="dark"]`. Det blå neonljuset är samma i båda lägena.
Den vita logotypen är `assets/logo-white.png`.

## Platshållare (det som saknas)

- **Bilder:** alla rutor med texten "Bild kommer" är platshållare. Byt ut en ruta mot en bild genom att ersätta
  `<div class="ph wide" …>Bild kommer</div>` med `<img src="assets/min-bild.jpg" alt="Beskrivning av bilden" style="width:100%;border-radius:14px">`.
  Lägg bildfilen i mappen `assets/`.
- **Siffran per dag:** står som `[ANTAL]` (gulmarkerat) tills du fyller i den i `config.js`.
- **Sociala medier:** ikonerna i sidfoten (Instagram, TikTok, Facebook) länkar till adresserna i `config.js`.
  Är en adress tom (`""`) visas inte ikonen. Facebook är tom just nu, fyll i `facebook: "https://www.facebook.com/…"` så visas ikonen.
  Kontrollera att Instagram- och TikTok-länkarna stämmer. Ikonfilerna ligger i `assets/social/`.

## Org.nummer

Org.numret i sidfoten kommer från `config.js` (`orgNr`). För en enskild firma är det ditt personnummer och det syns då för alla som besöker sidan.
Vill du dölja det, sätt `orgNr: ""`.

## Beställningsformuläret

- Om `formEndpoint` i `config.js` är tom öppnas kundens e-postprogram med ett färdigt mejl till din adress.
- För att få beställningen direkt som e-post: skapa ett formulär hos en tjänst som Formspree, kopiera adressen de ger dig (ser ut som `https://formspree.io/f/xxxxxxxx`) och klistra in den i `formEndpoint`.

## Publicera på GitHub Pages

1. Skapa ett konto på github.com och ett nytt repository. Döp det till `hemsida` (inte samma namn som ditt användarnamn, för då visas README-filen på din profilsida).
2. Ladda upp alla filer och mappar från den här mappen (`Add file` > `Upload files`).
3. Gå till `Settings` > `Pages`, välj `Deploy from a branch`, grenen `main` och mappen `/ (root)`, och spara.
4. Efter någon minut får du en adress. För att använda `maltrommedia.se` lägger du till domänen under `Custom domain` och pekar domänens DNS enligt instruktionen där.

## Saknas fortfarande

Integritetspolicy (formuläret samlar in namn och e-postadress) och avtalsvillkor om betalningstid, avbokning, ansvar och uteblivet visande.
