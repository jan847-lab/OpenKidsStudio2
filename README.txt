OpenKidsStudio – GitHub-Pages-Paket mit Offline-Modus

ENTHALTEN
- index.html: die Musikstudio-App
- sw.js: Service Worker für den Offline-Betrieb
- sounds/: Instrumente, Tiergeräusche und Schlagzeug-Samples

UPLOAD AUF GITHUB PAGES
1. ZIP-Datei entpacken.
2. Alle enthaltenen Dateien und den Ordner sounds/ in das Hauptverzeichnis (Root) des Repositorys OpenKidsStudio2 hochladen.
3. Vorhandene index.html ersetzen und sw.js neu hinzufügen. Den Ordner sounds/ vollständig aktualisieren/ersetzen.
4. Änderungen auf dem Branch main speichern (Commit changes).

OFFLINE-NUTZUNG
- Die App einmal mit Internetverbindung öffnen und vollständig laden lassen.
- Der Browser installiert dann den Service Worker und speichert index.html sowie alle benötigten Sounddateien.
- Für den allerersten Start des Offline-Modus die Seite nach dem Upload einmal online neu laden. Danach kann sie auch ohne Internet geöffnet werden.
- Der Offline-Cache gilt jeweils nur für diesen Browser auf diesem Gerät.
- Eigene Mikrofonaufnahmen bleiben wie bisher in der lokalen IndexedDB des Browsers gespeichert.

AKTUALISIERUNGEN
Wenn später neue App-Dateien oder Sounds hinzukommen, muss die Dateiliste APP_FILES in sw.js entsprechend ergänzt werden. Für eine neue Cache-Version die Zeichenfolge in CACHE_NAME (z. B. v1 auf v2) erhöhen. Beim nächsten Online-Besuch wird der neue Cache installiert und der alte entfernt.

HINWEIS
Der Service Worker funktioniert auf GitHub Pages über HTTPS. Beim ersten Online-Besuch müssen alle Dateien erreichbar sein, damit die Offline-Installation vollständig abgeschlossen werden kann.
