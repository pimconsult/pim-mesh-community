# PIM Mesh Community 9.3 · Installation et restauration

[Français](INSTALLATION.md) · [Nederlands](nl/INSTALLATION.md) · [English](en/INSTALLATION.md) · [Deutsch](de/INSTALLATION.md)

[PIM Mesh](https://pimconsult.github.io/pim-mesh-community/?lang=fr) · [v9.3.0](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · [PIM · Solutions drones](https://pimdrone.eu/) · [Essais et limites (FR)](VALIDATION.md)

**Pour LILYGO T-Deck ou T-Deck Plus avec ESP32-S3, 16 Mio de flash, 8 Mio de PSRAM et SX1262. Vérifiez la révision exacte. Ne pas installer sur Pro ou Max.**

**L’image d’usine remplace les 16 Mio de mémoire interne. Identité radio, contacts, conversations, jumelages, réglages et anciens logiciels seront effacés. Pour revenir en arrière, il vous faut votre propre sauvegarde vérifiée.**

## Préparer le matériel

Dans la publication GitHub v9.3.0, choisissez le ZIP de PIM Mesh Community pour T-Deck 16 Mio et sa somme SHA-256. Les archives de code automatiques ne contiennent pas le firmware. Sauvegardez votre appareil avant toute écriture.

[PIM-Mesh-Community-9.3-T-Deck-16MB.zip](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · `PIM-Mesh-Community-9.3-T-Deck-16MB.zip.sha256`

Sauvegardez séparément la microSD. Conservez la sauvegarde de la flash sur un volume chiffré, hors de tout partage. Elle contient des secrets. Ne la communiquez jamais et réservez-la à l’appareil d’origine.

Branchez l’antenne adaptée, utilisez un câble de données USB et une alimentation stable. Fermez les logiciels utilisant le port série. Si Secure Boot, le chiffrement de la flash ou une protection en écriture sont actifs, arrêtez-vous. Ne forcez aucune opération.

Comparez le SHA-256 du ZIP au fichier .zip.sha256 de la publication. Extrayez le ZIP et vérifiez l’image brute avec PowerShell ou sha256sum sous Linux.

```powershell
Get-FileHash -Algorithm SHA256 .\PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
```

SHA-256 · 16 777 216 B

```text
f93a2c965b82719f6f8464a771b639f82177cf0ba7bdcc747cbd1220ce29154b
```

## Sauvegardez votre T-Deck

[esptool 5 (en anglais)](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html) · [verify-flash (en anglais)](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/advanced-commands.html)

Remplacez PORT par votre port série. Utilisez un nom de sauvegarde neuf. Pour entrer en mode de programmation, suivez si nécessaire les instructions du fabricant.

```text
esptool --chip esp32s3 --port PORT flash-id
esptool --chip esp32s3 --port PORT get-security-info
```

Vérifiez que la flash fait 16 MB et qu’aucune protection n’est active. En cas de doute, arrêtez-vous.

```text
esptool --chip esp32s3 --port PORT --after no-reset read-flash 0x0 0x1000000 my-tdeck-backup.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 my-tdeck-backup.bin
```

## Écrire l’image complète

Attendez la vérification réussie de la sauvegarde. En cas d’erreur, arrêtez-vous. Depuis le répertoire extrait, écrivez uniquement le fichier .factory.bin à 0x0. Ne placez jamais un ZIP, un objet ou une application seule à cette adresse.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
```

Comparez les 16 Mio avant le premier démarrage normal. L’initialisation modifie ensuite le stockage. Laissez-la se terminer.

## Premier démarrage

Le nom est visible dans les annonces et les messages de canal. Gardez le nom proposé ou choisissez un pseudo court comme Lynx-27. Évitez les noms complets, adresses ou numéros de téléphone. Ce nom ne prouve pas l’identité de votre correspondant.

Le GPS et le partage de position se règlent séparément. Le partage est désactivé par défaut au premier démarrage.

À la première configuration, choisissez Pays / réseau. Plus tard, ouvrez Réglages → Profil radio. Parcourez les pages, sélectionnez le réseau de vos correspondants, puis validez. Le choix de la langue ou d’une carte ne règle pas la radio.

Le choix du pays ou du réseau est obligatoire à la dernière étape. Activez le GPS si vous souhaitez utiliser Auto GPS.

Le GPS repère une zone géographique. Plusieurs réseaux peuvent y coexister. Avant d’émettre, comparez les paramètres avec ceux du groupe local et vérifiez les règles en vigueur et la bande de votre matériel. Nos essais ne couvrent pas les liaisons dans chaque pays.

Vérification USB à 115200 bauds, commande PIM6 suivie d’un retour à la ligne

```text
PIMPROD 90300
PIMCOMMUNITY T-Deck
```

[Guide terrain](GUIDE.md)

## Revenir à la version sauvegardée

Cette opération supprime tous les changements depuis la sauvegarde. Utilisez la sauvegarde vérifiée du même appareil. Après redémarrage, contrôlez identité, contacts, réglages et microSD.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 my-tdeck-backup.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 my-tdeck-backup.bin
```

## Licences

Arduino-ESP32 et MicroNMEA sont sous GNU LGPL. Le paquet fournit les sources de ces bibliothèques, les objets de réédition des liens et les licences. Consultez NOTICES.md avant toute redistribution.
