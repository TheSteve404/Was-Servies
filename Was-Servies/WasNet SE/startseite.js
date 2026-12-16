/* =========================================================
   WasNet – globale Startseite (normales Internet)
   ---------------------------------------------------------
   - Eingabe wird mit Google gesucht
   - Im Element #splash-text erscheint bei jedem Laden ein
     zufälliger Splash-Text aus splash.json
   ========================================================= */

/* ----- Einstellungen ----- */
const GOOGLE_SUCH_URL = "https://www.google.com/search?q=";
const SPLASH_DATEI = "splash.json";

/* Text, falls splash.json fehlt oder nicht lesbar ist
   (leer lassen = es wird dann nichts angezeigt) */
const SPLASH_FEHLER_TEXT = "splash.json nicht gefunden";

/* Seltenheitsstufen: Gewicht = relative Wahrscheinlichkeit.
   Je höher die Zahl, desto häufiger erscheint der Text.
   Die Stufen kannst du frei umbenennen, ergänzen oder ändern.
   In splash.json trägst du dann den Namen der Stufe ein.
   Statt eines Namens darf dort auch direkt eine Zahl stehen. */
const SELTENHEIT = {
  haeufig:    100,
  ungewoehnlich: 40,
  selten:      15,
  episch:       5,
  legendaer:    1
};
const STANDARD_GEWICHT = 100;   /* wenn die Stufe unbekannt/leer ist */


/* =========================================================
   DATUM UND UHRZEIT
   ---------------------------------------------------------
   Die Elemente stehen in index.html:
     #uhrzeit  -> oben: Stunde:Minute
     #datum    -> darunter: Wochentag plus Datum
   Das Skript setzt nur den Text hinein (Update jede Sekunde).
   ========================================================= */
const SPRACHE = "de-DE";

/* Formate kannst du hier anpassen.
   Mit Sekunden: second: "2-digit" zu UHRZEIT_FORMAT ergänzen.
   Ohne Wochentag: weekday weglassen. */
const UHRZEIT_FORMAT = { hour: "2-digit", minute: "2-digit" };
const DATUM_FORMAT = { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" };

function aktualisiereUhr() {
  const uhrzeit = document.getElementById("uhrzeit");
  const datum = document.getElementById("datum");
  const jetzt = new Date();
  if (uhrzeit) uhrzeit.textContent = jetzt.toLocaleTimeString(SPRACHE, UHRZEIT_FORMAT);
  if (datum) datum.textContent = jetzt.toLocaleDateString(SPRACHE, DATUM_FORMAT);
}

function starteUhr() {
  aktualisiereUhr();
  setInterval(aktualisiereUhr, 1000);
}


/* =========================================================
   SPLASH-TEXT
   ========================================================= */
function gewichtVon(eintrag) {
  const s = eintrag.seltenheit;
  if (typeof s === "number" && s > 0) return s;
  if (typeof s === "string" && Object.prototype.hasOwnProperty.call(SELTENHEIT, s)) {
    return SELTENHEIT[s];
  }
  return STANDARD_GEWICHT;
}

/* Wählt einen Eintrag zufällig, gewichtet nach Seltenheit */
function waehleSplash(eintraege) {
  const gueltig = eintraege.filter(function (e) {
    return e && typeof e.text === "string" && e.text.trim() !== "";
  });
  if (gueltig.length === 0) return null;

  let summe = 0;
  for (const e of gueltig) summe += gewichtVon(e);

  let wurf = Math.random() * summe;
  for (const e of gueltig) {
    wurf -= gewichtVon(e);
    if (wurf < 0) return e;
  }
  return gueltig[gueltig.length - 1];
}

async function zeigeSplash() {
  const feld = document.getElementById("splash-text");
  if (!feld) return;

  try {
    const antwort = await fetch(SPLASH_DATEI, { cache: "no-store" });
    if (!antwort.ok) throw new Error("HTTP " + antwort.status);
    const daten = await antwort.json();
    if (!Array.isArray(daten)) throw new Error("splash.json ist keine Liste");

    const gewaehlt = waehleSplash(daten);
    feld.textContent = gewaehlt ? gewaehlt.text : SPLASH_FEHLER_TEXT;
  } catch (fehler) {
    console.warn("Splash-Text konnte nicht geladen werden:", fehler);
    feld.textContent = SPLASH_FEHLER_TEXT;
  }
}


/* =========================================================
   GOOGLE-SUCHE
   ========================================================= */
function suche(eingabe) {
  const text = eingabe.trim();
  if (text === "") return;
  window.location.href = GOOGLE_SUCH_URL + encodeURIComponent(text);
}

document.addEventListener("DOMContentLoaded", function () {
  starteUhr();
  zeigeSplash();

  const formular = document.getElementById("alias-form");
  const eingabe = document.getElementById("alias-input");
  if (!formular || !eingabe) return;

  /* Enter-Taste löst die Suche aus */
  formular.addEventListener("submit", function (ereignis) {
    ereignis.preventDefault();
    suche(eingabe.value);
  });
});
