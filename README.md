# Web Services
Dies ist das Sammel Repo für meine  Homepage die einzelnen Readme sind Hier drunter:
Die Core Domain ist: https://was-servies.pages.dev

# MC Style Library
Die Show Case URL ist : https://was-servies.pages.dev/PRO/Mc%20Style/showcase

Die MC Style Library bietet verschiedene Elemente im Minecraft-Stil, die du auf deiner eigenen Webseite verwenden kannst.

Unter der Showcase-Webseite kannst du sehen, wie die einzelnen Elemente aussehen.

## Einbindung

Um die MC Style Library zu verwenden, musst du sie zunächst in deine HTML-Seite einbinden.

### CSS einbinden

Füge folgenden Code innerhalb von `<head>` ein:

```html
<link rel="stylesheet" href="https://raw.githubusercontent.com/TheSteve404/Was-Servies/main/PRO/Mc%20Style/mc-style.css">
```

Damit werden die Minecraft-Designs der Library geladen.

### 3D Player Viewer einbinden

Für den 3D Player Viewer wird zusätzlich eine JavaScript-Datei benötigt. Füge diesen Code vor dem schließenden `</body>`-Tag ein:

```html
<script src="https://raw.githubusercontent.com/TheSteve404/Was-Servies/main/PRO/Mc%20Style/Player.js"></script>
```

Die benötigte 3D-Bibliothek skinview3d wird automatisch geladen. Eine separate Einbindung ist nicht notwendig.

## 1. Text

### Normaler Text

Normaler Text wird automatisch im Minecraft-Stil dargestellt.

```html
<p>Hallo Minecraft!</p>
```

### Grauer Text

Mit der Klasse `grey` kannst du Text grau darstellen. Das eignet sich beispielsweise für Hinweise oder zusätzliche Informationen.

```html
<p class="grey">Das ist ein Hinweis.</p>
```

### Linksbündiger Text

Normalerweise wird der Text zentriert. Mit `nocenter` kannst du diese Ausrichtung für ein Element ändern.

```html
<p class="nocenter">Dieser Text ist linksbündig.</p>
```

## 2. Dark

Die Klasse `Dark` erstellt einen dunkleren Bereich mit Minecraft-Dirt-Hintergrund.

```html
<div class="Dark">
    <p>Inhalt des dunklen Bereichs</p>
</div>
```

Du kannst innerhalb des Bereichs beliebige HTML-Elemente verwenden.

## 3. Eingabefelder

Eingabefelder erhalten automatisch die Minecraft-Menüoptik.

```html
<input type="text" placeholder="Weltname">
```

Weitere mögliche Eingabetypen:

```html
<input type="password" placeholder="Passwort">
<input type="number" placeholder="Zahl">
```

## 4. Buttons

Ein normaler Button wird automatisch im Minecraft-Menüstil dargestellt.

```html
<button>Spiel starten</button>
```

### Deaktivierter Button

Mit dem HTML-Attribut `disabled` kannst du einen Button deaktivieren.

```html
<button disabled>Spiel starten</button>
```

Ein deaktivierter Button kann nicht angeklickt werden.

## 5. Inventar und Slots

### Inventar

Die Klasse `Inventory` erstellt den hellgrauen Hintergrund des Inventars.

```html
<div class="Inventory">
    <div class="SlotRow">
        <div class="Slot"></div>
        <div class="Slot"></div>
        <div class="Slot"></div>
    </div>
</div>
```

Jedes Element mit der Klasse `Slot` stellt einen Inventar-Slot dar.

### Anzahl der Slots ändern

Mit der CSS-Variablen `--slots-per-row` kannst du festlegen, wie viele Slots in einer Reihe angezeigt werden.

```html
<div class="SlotRow" style="--slots-per-row: 5;">
    <div class="Slot"></div>
    <div class="Slot"></div>
    <div class="Slot"></div>
    <div class="Slot"></div>
    <div class="Slot"></div>
</div>
```

In diesem Beispiel werden fünf Slots pro Reihe festgelegt.

## 6. 3D Player Viewer

Mit der Klasse `Player` kannst du einen Minecraft-Spieler als 3D-Modell anzeigen.

```html
<div class="Player"></div>
```

Der Viewer zeigt standardmäßig einen Minecraft-Skin. Der Kopf folgt der Mausbewegung, während der Körper ruhig bleibt.

### Eigenen Skin verwenden

Du kannst auch einen eigenen Minecraft-Skin anzeigen lassen. Dafür verwendest du das HTML-Attribut `data-skin`.

```html
<div class="Player" data-skin="skins/mein-skin.png"></div>
```

Ersetze `skins/mein-skin.png` durch den Pfad oder die URL deines eigenen Skins.

Der Skin wird dann anstelle des Standard-Skins im Player Viewer angezeigt.

**Wichtig:** Damit der Viewer funktioniert, muss zusätzlich `Player.js` eingebunden sein. Die Einbindung findest du oben im Abschnitt „3D Player Viewer einbinden“.


