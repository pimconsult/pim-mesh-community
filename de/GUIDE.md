# PIM Mesh Community 9.3 · Praxisleitfaden

**[Praxisleitfaden öffnen](https://pimconsult.github.io/pim-mesh-community/de/guide/?lang=de)**

[Français](../GUIDE.md) · [Nederlands](../nl/GUIDE.md) · [English](../en/GUIDE.md) · [Deutsch](../de/GUIDE.md)

[PIM Mesh](https://pimconsult.github.io/pim-mesh-community/de/?lang=de) · [v9.3.0 (Versionshinweise auf Französisch)](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · [PIM · Drohnenlösungen (auf Englisch)](https://pimdrone.eu/en/) · [Tests und Grenzen](#tests-und-grenzen)

[Installation und Wiederherstellung](INSTALLATION.md)

## Erster Start

Der Name ist in Ankündigungen und Kanalnachrichten sichtbar. Behalten Sie den Vorschlag oder wählen Sie einen kurzen Namen wie Lynx-27. Vermeiden Sie vollständige Namen, Adressen und Telefonnummern. Der Name ist kein Identitätsnachweis.

![Namenswahl, LVGL-Prüfstand 9.1](start91.png)

GPS und Standortfreigabe sind getrennte Einstellungen. Beim ersten Start ist die Freigabe standardmäßig deaktiviert.

Wählen Sie bei der Einrichtung Land / Netz. Öffnen Sie später Einstellungen → Funkprofil. Blättern Sie durch die Seiten, wählen Sie das Netz Ihrer Kontakte und bestätigen Sie die Auswahl. Sprache und Karte ändern das Funkprofil nicht.

Im letzten Schritt müssen Sie ein Land oder Netz auswählen. Für Auto GPS aktivieren Sie GPS.

## Länder und MeshCore-Netze

![Länder und MeshCore-Netze](radio91.png)

Auto GPS deckt Belgien, Frankreich, Luxemburg und die Niederlande ab. Prüfen Sie in Frankreich auch Hauts-de-France, Côte d’Opale und Bretagne. Prüfen Sie das Netz an Grenzen, bei Warnungen und außerhalb der Abdeckung manuell. Wählen Sie Deutschland, die Schweiz oder Großbritannien manuell.

Außerhalb des Gebiets behält Auto GPS das letzte Profil bei. Nach drei Positionsbestimmungen außerhalb des Gebiets erscheint eine Warnung. Ohne Position gibt es keine Warnung. Die Warnung verhindert das Senden nicht.

GPS bestimmt ein Gebiet, in dem mehrere Netze aktiv sein können. Vergleichen Sie vor dem Senden die Einstellungen mit der örtlichen Gruppe und prüfen Sie die geltenden Vorschriften und das Frequenzband Ihres Geräts. Wir haben Funkverbindungen nicht in jedem Land getestet.

- [Deutschland · MeshCore Info](https://meshcore-info.eu/de/country/de/#settings)
- [Schweiz · MeshCore Info](https://meshcore-info.eu/de/country/ch/#settings)
- [Belgien · MeshCore Info](https://meshcore-info.eu/de/country/be/#settings)
- [Niederlande · MeshCore Info](https://meshcore-info.eu/de/country/nl/#settings)
- [Luxemburg · MeshCore Info](https://meshcore-info.eu/de/country/lu/#settings)
- [Frankreich · MeshCore Info](https://meshcore-info.eu/de/country/fr/#settings)
- [Vereinigtes Königreich · MeshCore Info](https://meshcore-info.eu/de/country/gb/#settings)

## Profile per microSD aktualisieren

Laden Sie ein Beispiel herunter, legen Sie profiles.txt im Stammverzeichnis der microSD ab und öffnen Sie Einstellungen → Funkprofil → SD. Prüfen Sie das vorgeschlagene Netz und bestätigen Sie Ihre Wahl. Die Datei ergänzt zugelassene Optionen, ohne die Firmware zu ändern.

[Schweiz](../profiles/CH/profiles.txt) · [Großbritannien](../profiles/GB/profiles.txt)

SD ersetzt die gespeicherte Zusatzliste. Das aktive Netz ändert sich erst, wenn Sie ein Profil auswählen und bestätigen.

Sichern Sie die alte Datei vor dem Ersetzen. Verwenden Sie UTF-8 ohne BOM. Tragen Sie nach der ersten Zeile ein bis vier verschiedene Codes aus der Liste ein, einen pro Zeile. Fügen Sie weder Schlüssel noch Frequenzen hinzu.

`PIM91,1`

`ch-fr` · `ch-de` · `ch-it` · `gb-est` · `gb-sco` · `gb-eng`

## Tour vorbereiten

Prüfen Sie Antenne und Funkprofil. Legen Sie die microSD ein und öffnen Sie SD-Karte und dann SD-Gebiete. Schalten Sie GPS ein und warten Sie auf eine gültige Position, um Messwerte zu verorten.

Zitieren Sie eine Nachricht in Ihrer Antwort. Kombinieren Sie Favoriten, letzte Aktivität, GPS-Entfernung und direkten Empfang zur Kontaktsuche. Die Archivierung auf microSD ist optional.

Wischen Sie vom oberen Rand nach unten für den Schnellzugriff. Anzeigeprofile regeln Bildschirm und Hinweise. Prüfen Sie die Kopplung im Bluetooth-Protokoll oder öffnen Sie Funkanalyse und Akkudiagnose.

## Offlinekarten nach Land

[Straßenkarten · Zoom 15](https://pimconsult.github.io/pim-mesh-community/de/t-deck/?lang=de#streets) · Erstellen Sie am Computer eine lokale ZIP-Datei für Zoomstufen 11 bis 15 oder laden Sie ein ganzes Land als ZIP herunter. Eine einzelne PMTiles-Datei funktioniert nicht. Dateien unter /pimmap haben Vorrang vor /tiles.

Wählen Sie am T-Deck über WLAN Land Z15 für eine detaillierte Landeskarte, Klein Z10 für die Übersicht oder Straßen Z15 für einen quadratischen Ausschnitt von 2, 4 oder 6 km um den angezeigten Mittelpunkt.

![Land Z15 · Downloadgröße und freien Speicher prüfen. (LVGL 9.3)](size93.png)

![Straßen Z15 · Prüfen Sie Mittelpunkt und Breite vor dem Tippen auf OK HTTPS. (LVGL 9.2)](streets92.png)

### Kleine Regionalkarten · Zoom 4 bis 10

Laden Sie eine ZIP-Datei für Ihre microSD am Computer herunter. Diese Übersichtskarten dienen der regionalen Orientierung. Sie bieten weder Routenberechnung noch Straßenpläne.

[Belgien](https://pimconsult.github.io/pim-mesh-community/maps/BE.zip) · [Niederlande](https://pimconsult.github.io/pim-mesh-community/maps/NL.zip) · [Luxemburg](https://pimconsult.github.io/pim-mesh-community/maps/LU.zip) · [Frankreich in Europa](https://pimconsult.github.io/pim-mesh-community/maps/FR.zip) · [Deutschland](https://pimconsult.github.io/pim-mesh-community/maps/DE.zip) · [Schweiz](https://pimconsult.github.io/pim-mesh-community/maps/CH.zip) · [Vereinigtes Königreich](https://pimconsult.github.io/pim-mesh-community/maps/GB.zip)

[Regionen](https://pimconsult.github.io/pim-mesh-community/de/t-deck/?lang=de#atlas) · [Größen, Zoomstufen und SHA-256](https://pimconsult.github.io/pim-mesh-community/maps/manifest.json)

[Made with Natural Earth (EN)](https://www.naturalearthdata.com/) · Ortsdaten bearbeitet nach [GeoNames (EN)](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de))

Sichern Sie die Karte, prüfen Sie den SHA-256-Wert und entpacken Sie das Archiv. Kopieren Sie den Ordner tiles in das Stammverzeichnis der microSD. Ersetzen Sie vorhandene Dateien nur gezielt. Für eine Aktualisierung wiederholen Sie dies mit der neuen ZIP-Datei.

Bei gleicher Kachel hat /pimmap Vorrang vor /tiles. Falls Sie das Gebiet bereits per WLAN geladen haben, sichern Sie /pimmap und aktualisieren Sie auch dort die betreffenden Dateien. Behalten Sie andere Karten bei.

### Ein Land über WLAN herunterladen

Schließen Sie das T-Deck an die Stromversorgung an. Sichern Sie die microSD und prüfen Sie das passwortgeschützte WLAN und die Uhrzeit. Öffnen Sie Karte → SD-Gebiete → Land / Wege. Wählen Sie Belgien, die Niederlande, Frankreich, Deutschland, die Schweiz oder das Vereinigte Königreich (Britannien) und dann Land Z15 → Größe. Warten Sie beim WLAN-Start auf die Verbindung und tippen Sie erneut auf Größe.

Die Größe in MB bezieht sich auf das monatliche ZIP-Archiv von Oxed für die Zoomstufen 0 bis 15. Das T-Deck liest es blockweise über HTTPS und speichert die Kacheln unter /pimmap. Vorhandene Dateien unter /pimmap und /tiles bleiben erhalten. Der Server bundle.tiles.coalition.space erhält Ihre IP-Adresse und die Anfrage für das ausgewählte Land.

Prüfen Sie den freien Speicherplatz auf der microSD, bevor Sie auf Laden tippen. Das belgische ZIP-Archiv vom Januar 2027 ist 1,09 GB groß und enthält 81.220 Kacheln, davon 60.507 auf Zoomstufe 15. Bei einer Clustergröße von 32 KiB belegen allein die Kacheln 2,73 GB, ohne Ordner. Planen Sie zusätzlichen Speicherplatz ein. Die Größe hängt vom Monat und von der Speicherkarte ab.

Lassen Sie diese Ansicht geöffnet und den Bildschirm aktiv. Stopp, ein Wechsel der Ansicht oder die PIN-Sperre unterbrechen die Übertragung. Wählen Sie zum Fortsetzen dasselbe Land und dann Land Z15 → Größe → Laden. Der letzte Speicherpunkt gilt nur für dasselbe Archiv. Bei einer neuen Monatsversion beginnt das Lesen von vorn. Vorhandene Kacheln behalten Vorrang.

Oxed bietet für Luxemburg kein Land-Z15-Archiv an. Für die Übersicht eines der sieben Länder wählen Sie Klein Z10 → OK HTTPS (Zoomstufen 4 bis 10).

Wenn „Erneut · HTTPS“ erscheint, prüfen Sie Uhrzeit und WLAN. Warten Sie kurz und wählen Sie erneut dasselbe Land, Größe und Laden. Der T-Deck lehnt unvollständige Blöcke und Antworten ab, die nicht zur angeforderten Datei passen.

„Teilweise“ bedeutet, dass mindestens eine lokale Datei nicht lesbar war. Der T-Deck behält diese Dateien und setzt den Download fort. Sichern Sie die microSD vor einer Reparatur.

### Straßen in der Umgebung herunterladen

Verwenden Sie eine microSD, passwortgeschütztes WLAN und die richtige Uhrzeit. Öffnen Sie für Ihren Standort Werkzeuge → SD-Gebiete. Für einen anderen Ort zentrieren Sie die Karte dort und tippen direkt auf der Karte auf SD-Gebiete. Öffnen Sie Land / Wege → Straßen Z15. Prüfen Sie die angezeigten Koordinaten, wählen Sie eine Breite von 2, 4 oder 6 km und tippen Sie auf OK HTTPS. Wenn das WLAN startet, warten Sie auf die Verbindung und tippen Sie erneut auf OK HTTPS.

Das T-Deck fordert bei Oxed die fehlenden Kacheln der Zoomstufen 11 bis 15 an, höchstens 180 Kacheln. Wählen Sie bei Überschreitung einen kleineren Ausschnitt. Vorhandene Dateien bleiben erhalten. Wenn Sie eine PIN eingerichtet haben, halten Sie das Display aktiv. Tippen Sie zum Unterbrechen auf Stopp. Wählen Sie zum Fortsetzen denselben Ausschnitt erneut aus.

Für 7 × 5 Kacheln nur auf der aktuellen Zoomstufe wählen Sie Regionen und Favoriten → Internet → OK HTTPS. Warten Sie beim WLAN-Start auf die Verbindung und tippen Sie vor der Bestätigung erneut auf Internet. Auf den Zoomstufen 11 bis 15 nutzt diese Funktion standardmäßig Oxed. Nur die Option Internet gibt einem eigenen Server Vorrang.

Beim Laden von Straßenkarten erhält der Oxed-Server (tiles.coalition.space) Ihre IP-Adresse und die angeforderten Kachelnummern. Das T-Deck sendet für diesen Download keine genaue GPS-Position. Die Kachelnummern können das betrachtete Gebiet erkennen lassen.

Für eigene Karten verwenden Sie PNG-Kacheln mit 256 × 256 Pixeln, die Sie offline speichern dürfen.

`/tiles/{z}/{x}/{y}.png` → `/tiles/12/2010/1420.png`

Ordner zeigen Zoomstufen, garantieren jedoch keine vollständige Abdeckung. Prüfen Sie Start und Ziel in mehreren Stufen. Verschieben Sie die Karte und zentrieren Sie sie erneut für die höchste verfügbare Detailstufe an Ihrem Standort. Ohne Kacheln zeigt das Radar bekannte Repeater.

## Eine Tour, beide Richtungen

![GPS-Tour](trip.png)

Empfängt der Repeater Sie genauso gut wie Sie ihn? Die Messwerte können stark voneinander abweichen.

Werkzeuge → GPS-Tour → Freie Tour starten. Bis zu drei Stunden lang ist alle 31 bis 35 Sekunden ein direkter Ruf an Repeater vorgesehen. Ein belegter Funkkanal kann ihn verzögern. Sie können den Bildschirm sperren.

Der Hinweg misst den Empfang am Repeater, der Rückweg am T-Deck. Beide Werte geben den Signal-Rausch-Abstand in dB an. Fehlt die Antwort, bleibt offen, welche Richtung ausgefallen ist.

Bei derselben Verbindung bedeuten etwa −5 dB auf dem Hinweg und −9 dB auf dem Rückweg einen geringeren Signal-Rausch-Abstand auf dem Rückweg. Diese Werte zeigen weder Entfernung noch Zustellrate an.

Beenden und bestätigen Sie die Tour. Warten Sie, bis die microSD fertig beschrieben ist. Bei Schreibfehlern kann das Protokoll unvollständig sein. Entfernen Sie sensible Koordinaten vor der Weitergabe.

## Fehlerbehebung

Die Balken verschwinden mit zunehmendem Alter des Messwerts. Das bedeutet nicht, dass alle Repeater außer Reichweite sind. Ein Name erscheint, wenn sich der Repeater identifizieren lässt.

Testen Sie zuerst im Nahbereich. Ohne GPS-Position fehlen Koordinaten. Notieren Sie bei Bluetooth-Abbrüchen Telefon, System, Sperrzustand und Protokoll. Kalibrieren Sie den Akku nicht allein anhand einer USB-Messung.

Nennen Sie Version, Schritte und Ergebnis. Teilen Sie keine Schlüssel, Kopplungscodes oder privaten Gespräche.

[MeshCore-Gruppen](https://pimconsult.github.io/pim-mesh-community/de/?lang=de#community) · [Softwarefehler auf GitHub melden](https://github.com/pimconsult/pim-mesh-community/issues)

## Tests und Grenzen

Nach dem Update der zweiten Partition startete der T-Deck Plus zweimal mit Version 9.3. Die erste Partition mit 9.2 und die internen Daten blieben erhalten. Bei beiden Starts wurden die Erkennung der microSD-Karte, der Empfangsmodus des Funkmoduls und die Bluetooth-Ankündigungen geprüft. Die Download-Oberfläche wurde im Simulator getestet.

Der vollständige Download über WLAN auf eine echte microSD-Karte und das anschließende Offline-Lesen nach einem Neustart stehen als Gerätetest noch aus. Auch die Installation von 9.3 nach vollständigem Löschen wurde am Gerät noch nicht getestet. Das Werksabbild überschreibt den gesamten Flash-Speicher. Sichern Sie zuerst Ihre Daten.

Die Touch-Bedienung beim ersten Start und längere Bluetooth-Verbindungen müssen noch im praktischen Einsatz geprüft werden. Funkreichweite und Genauigkeit der Akkuanzeige sind nicht zertifiziert.
