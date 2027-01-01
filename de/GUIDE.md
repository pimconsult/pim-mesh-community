# PIM Mesh Community 9.1 · Praxisleitfaden

**[Praxisleitfaden öffnen](https://pimconsult.github.io/pim-mesh-community/de/guide/?lang=de)**

[Français](../GUIDE.md) · [Nederlands](../nl/GUIDE.md) · [English](../en/GUIDE.md) · [Deutsch](../de/GUIDE.md)

[PIM Mesh](https://pimconsult.github.io/pim-mesh-community/de/?lang=de) · [v9.1.0](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.1.0) · [PIM Consult](https://pim-consult.be/) · [Tests und Grenzen (FR)](../VALIDATION.md)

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

- [Belgien · MeshCore België](https://meshcore.radio-actief.be/instellingen/)
- [Niederlande · Mesh-Up](https://www.mesh-up.nl/sf7/)
- [Luxemburg · MeshCore Info](https://meshcore-info.eu/en/country/lu/)
- [Frankreich in Europa · Gaulix](https://gaulix.fr/docs-parametrage/regles-de-nommage-regions-canaux-meshcore/)
- [Deutschland · Mesh Rheinland](https://www.meshrheinland.de/meshcore/companion-setup)
- [Schweiz · MeshCore Switzerland](https://www.meshcore.ch/regions/)
- [Großbritannien · Essex MeshCore](https://essexmesh.uk/meshcore-settings/)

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

[Straßenkarten · Zoom 15](https://pimconsult.github.io/pim-mesh-community/de/?lang=de#streets) · Für Straßen erstellen Sie eine lokale ZIP-Datei mit Zoom 11 bis 15 oder laden ein ganzes Land als ZIP herunter. Eine einzelne PMTiles-Datei funktioniert nicht.

Dateien unter /pimmap haben Vorrang. Über WLAN lädt das T-Deck mit Version 9.1 Übersichtskarten der Zoomstufen 4 bis 10. Erstellen Sie die Detailkarten hier am Computer.

### Kleine Regionalkarten · Zoom 4 bis 10

Laden Sie eine ZIP-Datei für Ihre microSD am Computer herunter. Diese Übersichtskarten dienen der regionalen Orientierung. Sie bieten weder Routenberechnung noch Straßenpläne.

[Belgien](https://pimconsult.github.io/pim-mesh-community/maps/BE.zip) · [Niederlande](https://pimconsult.github.io/pim-mesh-community/maps/NL.zip) · [Luxemburg](https://pimconsult.github.io/pim-mesh-community/maps/LU.zip) · [Frankreich in Europa](https://pimconsult.github.io/pim-mesh-community/maps/FR.zip) · [Deutschland](https://pimconsult.github.io/pim-mesh-community/maps/DE.zip) · [Schweiz](https://pimconsult.github.io/pim-mesh-community/maps/CH.zip) · [Vereinigtes Königreich](https://pimconsult.github.io/pim-mesh-community/maps/GB.zip)

[Regionen](https://pimconsult.github.io/pim-mesh-community/de/?lang=de#atlas) · [Größen, Zoomstufen und SHA-256](https://pimconsult.github.io/pim-mesh-community/maps/manifest.json)

[Made with Natural Earth](https://www.naturalearthdata.com/) · Ortsdaten bearbeitet nach [GeoNames](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

Sichern Sie die Karte, prüfen Sie den SHA-256-Wert und entpacken Sie das Archiv. Kopieren Sie den Ordner tiles in das Stammverzeichnis der microSD. Ersetzen Sie vorhandene Dateien nur gezielt. Für eine Aktualisierung wiederholen Sie dies mit der neuen ZIP-Datei.

Bei gleicher Kachel hat /pimmap Vorrang vor /tiles. Falls Sie das Gebiet bereits per WLAN geladen haben, sichern Sie /pimmap und aktualisieren Sie auch dort die betreffenden Dateien. Behalten Sie andere Karten bei.

Sie benötigen eine microSD, passwortgeschütztes WLAN und die richtige Uhrzeit. Öffnen Sie Werkzeuge → SD-Gebiete → Länder, wählen Sie ein Land und bestätigen Sie den HTTPS-Download. Für 7 × 5 Kacheln in der aktuellen Zoomstufe wählen Sie Regionen und Favoriten → Internet → OK HTTPS. Erneut starten, um fehlende Kacheln zu ergänzen. Vorhandene Kacheln bleiben erhalten.

Warten Sie beim WLAN-Start auf die Verbindung und tippen Sie je nach Modus erneut auf OK HTTPS oder Internet. Halten Sie das Display während der Übertragung aktiv. Der Katalog deckt Zoomstufen 4 bis 10 ab. Für höhere Stufen benötigen Sie eigene Karten.

Der Kartenserver erhält Ihre IP-Adresse und die angeforderten Kachelnummern. Diese können das betrachtete Gebiet erkennen lassen.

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

[Kontakt mit PIM](https://pim-consult.be/#contact)
