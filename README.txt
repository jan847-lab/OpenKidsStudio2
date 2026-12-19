OpenKidsStudio – GitHub Pages Paket mit Offline-Modus und App-Installation

ENTHALTEN
- index.html: die Musikstudio-App mit PWA-Metadaten
- sw.js: Service Worker für Offline-Betrieb (Cache-Version v2)
- manifest.webmanifest: App-Name, Farben, Startadresse und Anzeigemodus
- icons/: App-Symbole in 192x192 und 512x512 Pixeln
- sounds/: Instrumente, Tiergeräusche und Schlagzeug-Samples

UPLOAD AUF GITHUB PAGES
1. ZIP-Datei entpacken.
2. Alle enthaltenen Dateien und Ordner in das Hauptverzeichnis (Root) des Repositorys OpenKidsStudio2 hochladen.
3. Die vorhandene index.html und sw.js ersetzen. Die neuen Dateien manifest.webmanifest und icons/ hinzufügen. Den Ordner sounds/ vollständig aktualisieren/ersetzen.
4. Änderungen auf dem Branch main speichern (Commit changes).

INSTALLATION AUF ANDROID / CHROME
1. OpenKidsStudio nach dem GitHub-Commit online öffnen.
2. Warten, bis die Seite vollständig geladen ist und der Offline-Cache aktualisiert wurde.
3. Im Chrome-Menü „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen (Bezeichnung je nach Gerät/Chrome-Version).
4. Das neue OpenKidsStudio-Symbol erscheint auf dem Startbildschirm. Die App startet dann im Standalone-Modus ohne normale Browser-Adressleiste.

INSTALLATION AUF IPHONE / IPAD (SAFARI)
1. Seite in Safari öffnen.
2. Teilen-Symbol antippen.
3. „Zum Home-Bildschirm“ wählen und bestätigen.

OFFLINE-NUTZUNG
- Vor dem ersten Offline-Start muss die App einmal online geöffnet und vollständig geladen werden.
- Der Service Worker speichert App, Manifest, Symbole und Sounds lokal im Browser.
- Der Offline-Cache gilt jeweils nur für diesen Browser auf diesem Gerät.
- Eigene Mikrofonaufnahmen bleiben wie bisher in der lokalen IndexedDB des Browsers gespeichert.

AKTUALISIERUNGEN
- Der Service Worker verwendet jetzt openkidsstudio-offline-v2. Beim ersten Online-Besuch nach dem Upload wird die neue Cache-Version installiert und der alte Cache ersetzt.
- Für spätere Änderungen an Dateien oder Sounds die Dateiliste APP_FILES in sw.js entsprechend ergänzen und CACHE_NAME erhöhen.

HINWEIS
- GitHub Pages stellt die App über HTTPS bereit; das ist Voraussetzung für Service Worker und Installation.
- Die Installationsoptionen unterscheiden sich je nach Browser und Betriebssystem.
