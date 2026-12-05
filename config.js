// =====================================================================
// Maltrom Media – dina uppgifter (config.js)
//
// Det här är filen du oftast behöver ändra. Ändra bara texten mellan
// citattecknen "…". Spara filen och ladda om sidan.
// Uppgifterna fylls i på alla sidor automatiskt.
// =====================================================================

const SITE_CONFIG = {

  // ---- Kontakt (visas i sidfot, villkor, kontaktsektioner och på knappar) ----
  email: "maltrommedia@gmail.com",
  phone: "+46739083952",          // används i länken (utan mellanslag, med +46)
  phoneDisplay: "0739083952",     // så som numret visas på sidan

  // ---- Org.nummer (visas längst ner på alla sidor) ----
  // För en enskild firma är org.numret ditt personnummer.
  // Vill du dölja det: sätt orgNr till "" (tomt) så visas ingen siffra.
  orgNr: "040829-9000",

  // ---- Sociala medier (ikonerna i sidfoten) ----
  // Varje ikon länkar hit. Är en länk tom ("") döljs ikonen.
  instagram: "https://www.instagram.com/maltrommedia",
  tiktok: "https://www.tiktok.com/@maltrommedia",
  facebook: "",                   // t.ex. "https://www.facebook.com/dinsida" – tomt = Facebook-ikonen visas inte

  // ---- SIFFROR PÅ STARTSIDAN ----
  // perDay = hur många personer som kan se annonsen per dag.
  // Visas i rubriken ("Synas av … personer varje dag") och i den första rutan.
  // Ersätt "[ANTAL]" med din riktiga siffra, t.ex. "2 000".
  // Så länge det står "[ANTAL]" visas det gulmarkerat så att du ser att det saknas.
  stats: {
    perDay: "[ANTAL]",
  },

  // ---- Beställningsformuläret ----
  // Tomt = kundens e-postprogram öppnas med ett färdigt mejl till dig.
  // Fyll i adressen från en formulärtjänst (t.ex. Formspree) så skickas beställningen direkt
  // som e-post till dig. Se README.md.
  formEndpoint: "https://formspree.io/f/mwlbernw",   // t.ex. "https://formspree.io/f/xxxxxxxx"
};
