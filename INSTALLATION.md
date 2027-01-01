# Installer PIM Mesh Community 9.0.1

**Image d’usine pour LILYGO T-Deck avec ESP32-S3, 16 Mio de flash, 8 Mio de PSRAM et radio SX1262.** Les essais ont porté sur un T-Deck Plus. Vérifiez le matériel avant toute écriture. Les T-Deck Pro et Max ne sont pas couverts par cette image. La photo du T-Deck Plus illustre les menus. Elle ne qualifie pas toutes les révisions matérielles.

**L’installation remplace toute la mémoire interne**, y compris les identités radio, contacts, conversations, jumelages, réglages et anciens logiciels. Il ne s’agit pas d’une mise à jour conservant les données. Le retour à votre version précédente nécessite votre propre sauvegarde. Ce paquet ne contient aucune sauvegarde d’appareil.

## Préparer le matériel

- Téléchargez l’archive de la [version 9.0.1](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.0.1) et le fichier de sommes SHA-256 de la même publication. Utilisez l’archive publiée par PIM. Les archives de code générées par GitHub ne contiennent pas le firmware du T-Deck.
- Comparez le SHA-256 de l’archive avec la valeur publiée. Après extraction, vérifiez l’image avec la commande ci-dessous sous PowerShell, ou avec `sha256sum` sous Linux.
- Sauvegardez séparément la microSD. Conservez votre sauvegarde de flash sur un volume chiffré, hors de tout dossier partagé. Elle contient des secrets. Ne la communiquez jamais et ne la restaurez que sur l’appareil d’origine.
- Utilisez un câble USB de données, une alimentation stable et l’antenne adaptée à la bande du module. Fermez les logiciels utilisant le port série. Si Secure Boot, le chiffrement matériel de la flash ou une protection en écriture sont actifs, arrêtez-vous. Ne forcez aucune opération.

```powershell
Get-FileHash -Algorithm SHA256 .\PIM-Mesh-Community-9.0.1-T-Deck-16MB.factory.bin
```

SHA-256 de l’image brute de 16 777 216 octets

```text
f2769cd150edca843850d03a219a5f20c980e706349257b51905531c4b2c2f45
```

## Sauvegarder avant d’écrire

Ces exemples utilisent [esptool 5](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html). Remplacez `PORT` dans chaque commande par le port de votre appareil. Utilisez un nom de sauvegarde neuf. Pour entrer en mode de programmation si nécessaire, suivez les consignes du fabricant pour votre modèle.

```text
esptool --chip esp32s3 --port PORT flash-id
esptool --chip esp32s3 --port PORT get-security-info
```

Vérifiez que la mémoire détectée est bien de 16 MB et qu’aucune protection n’est active. En cas de doute, n’écrivez rien.

```text
esptool --chip esp32s3 --port PORT --after no-reset read-flash 0x0 0x1000000 sauvegarde-personnelle.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 sauvegarde-personnelle.bin
```

Exigez une vérification réussie avant de poursuivre. Un fichier incomplet, une erreur de lecture ou un échec de comparaison imposent de s’arrêter.

## Écrire l’image complète

Exécutez la commande depuis le dossier contenant le fichier `.factory.bin`. L’adresse est **0x0**. Cette écriture couvre les 16 Mio. N’installez pas l’archive ZIP, un objet de reconstruction ou une application seule à cette adresse.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 PIM-Mesh-Community-9.0.1-T-Deck-16MB.factory.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 PIM-Mesh-Community-9.0.1-T-Deck-16MB.factory.bin
```

Vérifiez la mémoire avant le premier démarrage normal. Celui-ci initialise le stockage et modifie des secteurs de données. Le contrôle intégral de l’image vierge ne s’applique plus après cette initialisation.

## Premier démarrage

Laissez le T-Deck initialiser le stockage.

Le nouvel écran propose un exemple. Le nom est visible par les personnes qui reçoivent vos annonces ou vos messages sur les canaux. Choisissez un pseudo court et reconnaissable, comme **Lynx-27**. Évitez votre nom complet, votre adresse, votre numéro de téléphone et tout lieu précis. Vous pouvez aussi garder le nom proposé. Ce nom ne prouve pas l’identité de votre correspondant.

Réglez le GPS puis le partage de position, désactivé par défaut. Vérifiez le profil et les paramètres radio avant toute émission. Utilisez uniquement des réglages autorisés dans votre région et compatibles avec votre antenne. Le profil de vos correspondants doit être compatible.

La commande de diagnostic USB `PIM6` à 115200 bauds, suivie d’un retour à la ligne, permet de vérifier les identifiants `PIMPROD 90003` et `PIMCOMMUNITY T-Deck`. Les cartes hors ligne ne sont pas fournies. Consultez le [guide terrain](https://github.com/pimconsult/pim-mesh-community/blob/main/GUIDE.md).

## Revenir à la version sauvegardée

Cette opération remplace également tout le contenu interne et supprime les changements effectués depuis la sauvegarde. Réservez-la au même appareil et à sa sauvegarde complète vérifiée. Après le retour, contrôlez l’identité, les contacts, les réglages et la lecture de la microSD.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 sauvegarde-personnelle.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 sauvegarde-personnelle.bin
```

## Licences

Arduino-ESP32 et MicroNMEA sont utilisés sous GNU LGPL. Le paquet fournit les sources correspondantes, les objets destinés à la réédition des liens et les textes des licences. Consultez `NOTICES.md` et les instructions de reconstruction avant toute redistribution.
