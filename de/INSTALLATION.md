# PIM Mesh Community 9.3 · Installation und Wiederherstellung

[Français](../INSTALLATION.md) · [Nederlands](../nl/INSTALLATION.md) · [English](../en/INSTALLATION.md) · [Deutsch](../de/INSTALLATION.md)

[PIM Mesh](https://pimconsult.github.io/pim-mesh-community/de/?lang=de) · [v9.3.0 (Versionshinweise auf Französisch)](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · [PIM · Drohnenlösungen (auf Englisch)](https://pimdrone.eu/en/) · [Tests und Grenzen](GUIDE.md#tests-und-grenzen)

**Für LILYGO T-Deck oder T-Deck Plus mit ESP32-S3, 16 MiB Flash, 8 MiB PSRAM und SX1262. Prüfen Sie die genaue Revision. Nicht auf Pro oder Max installieren.**

**Das Werksabbild ersetzt alle 16 MiB des internen Speichers. Funkidentität, Kontakte, Gespräche, Kopplungen, Einstellungen und bisherige Software werden gelöscht. Für die Wiederherstellung benötigen Sie Ihre eigene geprüfte Sicherung.**

## Gerät vorbereiten

Wählen Sie unter GitHub Release v9.3.0 die ZIP-Datei von PIM Mesh Community für T-Deck 16 MiB und die SHA-256-Prüfsumme. Die automatischen Quellcodearchive enthalten keine Firmware. Sichern Sie Ihr Gerät vor dem Schreiben.

[PIM-Mesh-Community-9.3-T-Deck-16MB.zip (Versionshinweise auf Französisch)](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · `PIM-Mesh-Community-9.3-T-Deck-16MB.zip.sha256`

Sichern Sie die microSD separat. Speichern Sie die Flash-Sicherung auf einem verschlüsselten, nicht freigegebenen Laufwerk. Sie enthält vertrauliche Daten. Geben Sie sie nicht weiter und verwenden Sie sie nur auf dem Originalgerät.

Schließen Sie die passende Antenne an und verwenden Sie ein USB-Datenkabel und eine stabile Stromversorgung. Schließen Sie andere serielle Programme. Bei Secure Boot, Flash-Verschlüsselung oder Schreibschutz anhalten. Erzwingen Sie keinen Befehl.

Vergleichen Sie den SHA-256-Wert der ZIP-Datei mit der .zip.sha256-Datei der Veröffentlichung. Entpacken Sie das ZIP und prüfen Sie das Abbild mit PowerShell oder unter Linux mit sha256sum.

```powershell
Get-FileHash -Algorithm SHA256 .\PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
```

SHA-256 · 16 777 216 B

```text
f93a2c965b82719f6f8464a771b639f82177cf0ba7bdcc747cbd1220ce29154b
```

## Sichern Sie Ihr T-Deck

[esptool 5 (auf Englisch)](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html) · [verify-flash (auf Englisch)](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/advanced-commands.html)

Ersetzen Sie PORT durch Ihre serielle Schnittstelle. Verwenden Sie einen neuen Sicherungsnamen. Folgen Sie bei Bedarf den Herstellerangaben zum Programmiermodus.

```text
esptool --chip esp32s3 --port PORT flash-id
esptool --chip esp32s3 --port PORT get-security-info
```

Prüfen Sie, ob 16 MB Flash und keine aktiven Schutzfunktionen gemeldet werden. Im Zweifel abbrechen.

```text
esptool --chip esp32s3 --port PORT --after no-reset read-flash 0x0 0x1000000 my-tdeck-backup.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 my-tdeck-backup.bin
```

## Vollständiges Abbild schreiben

Fahren Sie nur nach erfolgreicher Prüfung der Sicherung fort. Bei Fehlern abbrechen. Schreiben Sie aus dem entpackten Verzeichnis nur die .factory.bin-Datei an 0x0. Schreiben Sie niemals ein ZIP, eine Objektdatei oder eine einzelne Anwendung an diese Adresse.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
```

Prüfen Sie die 16 MiB vor dem ersten normalen Start. Anschließend ändert die Initialisierung den Speicher. Warten Sie, bis sie abgeschlossen ist.

## Erster Start

Der Name ist in Ankündigungen und Kanalnachrichten sichtbar. Behalten Sie den Vorschlag oder wählen Sie einen kurzen Namen wie Lynx-27. Vermeiden Sie vollständige Namen, Adressen und Telefonnummern. Der Name ist kein Identitätsnachweis.

GPS und Standortfreigabe sind getrennte Einstellungen. Beim ersten Start ist die Freigabe standardmäßig deaktiviert.

Wählen Sie bei der Einrichtung Land / Netz. Öffnen Sie später Einstellungen → Funkprofil. Blättern Sie durch die Seiten, wählen Sie das Netz Ihrer Kontakte und bestätigen Sie die Auswahl. Sprache und Karte ändern das Funkprofil nicht.

Im letzten Schritt müssen Sie ein Land oder Netz auswählen. Für Auto GPS aktivieren Sie GPS.

GPS bestimmt ein Gebiet, in dem mehrere Netze aktiv sein können. Vergleichen Sie vor dem Senden die Einstellungen mit der örtlichen Gruppe und prüfen Sie die geltenden Vorschriften und das Frequenzband Ihres Geräts. Wir haben Funkverbindungen nicht in jedem Land getestet.

USB-Prüfung mit 115200 Baud, Befehl PIM6 mit Zeilenumbruch

```text
PIMPROD 90300
PIMCOMMUNITY T-Deck
```

[Praxisleitfaden](GUIDE.md)

## Sicherung wiederherstellen

Dieser Vorgang löscht Änderungen seit der Sicherung. Verwenden Sie die geprüfte Sicherung desselben Geräts. Prüfen Sie danach Identität, Kontakte, Einstellungen und microSD.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 my-tdeck-backup.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 my-tdeck-backup.bin
```

## Lizenzen

Arduino-ESP32 und MicroNMEA unterliegen der GNU LGPL. Das Paket enthält die Bibliotheksquellen, Objektdateien zum erneuten Linken und Lizenzen. Lesen Sie NOTICES.md vor der Weitergabe.
