# PIM Mesh Community 9.3 · Installatie en herstel

[Français](../INSTALLATION.md) · [Nederlands](../nl/INSTALLATION.md) · [English](../en/INSTALLATION.md) · [Deutsch](../de/INSTALLATION.md)

[PIM Mesh](https://pimconsult.github.io/pim-mesh-community/nl/?lang=nl) · [v9.3.0 (versie-informatie in het Frans)](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · [PIM · Droneoplossingen](https://pimdrone.eu/nl/) · [Tests en beperkingen](GUIDE.md#tests-en-beperkingen)

**Voor LILYGO T-Deck of T-Deck Plus met ESP32-S3, 16 MiB flash, 8 MiB PSRAM en SX1262. Controleer de exacte revisie. Niet installeren op Pro of Max.**

**Het fabrieksimage vervangt alle 16 MiB intern geheugen. Uw radio-identiteit, contacten, gesprekken, koppelingen, instellingen en oude software worden gewist. Terugzetten vereist uw eigen gecontroleerde back-up.**

## Het toestel voorbereiden

Kies in GitHub-release v9.3.0 het ZIP-bestand van PIM Mesh Community voor T-Deck 16 MiB en de bijbehorende SHA-256. De automatische broncodearchieven bevatten geen firmware. Maak eerst een back-up.

[PIM-Mesh-Community-9.3-T-Deck-16MB.zip (versie-informatie in het Frans)](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · `PIM-Mesh-Community-9.3-T-Deck-16MB.zip.sha256`

Maak apart een back-up van de microSD. Bewaar de flashback-up op een versleuteld, niet gedeeld volume. Die bevat geheimen. Deel hem nooit en gebruik hem alleen op het originele apparaat.

Sluit de juiste antenne aan, gebruik een USB-datakabel en een stabiele voeding. Sluit programma’s die de seriële poort gebruiken. Stop bij Secure Boot, flashversleuteling of schrijfbeveiliging. Forceer niets.

Vergelijk de SHA-256 van het ZIP-bestand met het .zip.sha256-bestand van de release. Pak het ZIP-bestand uit en controleer de image met PowerShell of sha256sum onder Linux.

```powershell
Get-FileHash -Algorithm SHA256 .\PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
```

SHA-256 · 16 777 216 B

```text
f93a2c965b82719f6f8464a771b639f82177cf0ba7bdcc747cbd1220ce29154b
```

## Maak een back-up van uw T-Deck

[esptool 5 (in het Engels)](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html) · [verify-flash (in het Engels)](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/advanced-commands.html)

Vervang PORT door uw seriële poort. Gebruik een nieuwe bestandsnaam voor de back-up. Volg zo nodig de instructies van de fabrikant voor de programmeermodus.

```text
esptool --chip esp32s3 --port PORT flash-id
esptool --chip esp32s3 --port PORT get-security-info
```

Controleer of de flash 16 MB is en geen beveiliging actief is. Stop bij twijfel.

```text
esptool --chip esp32s3 --port PORT --after no-reset read-flash 0x0 0x1000000 my-tdeck-backup.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 my-tdeck-backup.bin
```

## Volledig image schrijven

Ga alleen verder als de back-upcontrole slaagt. Stop bij fouten. Schrijf vanuit de uitgepakte map alleen het bestand .factory.bin op 0x0. Schrijf daar nooit een ZIP, objectbestand of losse toepassing.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
```

Vergelijk de 16 MiB voor de eerste normale start. De initialisatie wijzigt daarna de opslag. Laat deze voltooien.

## Eerste start

De naam is zichtbaar in aankondigingen en kanaalberichten. Behoud de voorgestelde naam of kies een korte bijnaam zoals Lynx-27. Vermijd volledige namen, adressen en telefoonnummers. De naam bewijst de identiteit van een contact niet.

Gps en het delen van uw positie zijn afzonderlijke instellingen. Delen is bij de eerste start standaard uitgeschakeld.

Kies bij de eerste configuratie Land / netwerk. Open later Instellingen → Radioprofiel. Blader door de pagina’s, kies het netwerk van uw contactpersonen en bevestig. De taal of kaart bepaalt het radioprofiel niet.

Kies bij de laatste stap verplicht een land of netwerk. Schakel gps in voor Auto GPS.

Gps bepaalt een geografisch gebied waarin meerdere netwerken actief kunnen zijn. Vergelijk voor het zenden de instellingen met de lokale groep en controleer de geldende regels en de band van uw toestel. Niet in elk land zijn radioverbindingen getest.

USB-controle op 115200 baud, opdracht PIM6 gevolgd door een nieuwe regel

```text
PIMPROD 90300
PIMCOMMUNITY T-Deck
```

[Veldgids](GUIDE.md)

## Back-up terugzetten

Deze bewerking wist alle wijzigingen sinds de back-up. Gebruik de gecontroleerde back-up van hetzelfde apparaat. Controleer daarna identiteit, contacten, instellingen en microSD.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 my-tdeck-backup.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 my-tdeck-backup.bin
```

## Licenties

Arduino-ESP32 en MicroNMEA vallen onder GNU LGPL. Het pakket bevat de broncode van deze bibliotheken, objectbestanden voor opnieuw koppelen en licenties. Lees NOTICES.md voor herdistributie.
