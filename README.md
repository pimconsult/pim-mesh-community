# PIM Mesh Community 9.0.1 pour LILYGO T-Deck

Vous utilisez un **SenseCAP Solar Node P1-Pro** ? [Téléchargez la RC6 en UF2 sans compiler](https://pimconsult.github.io/pim-mesh-community/sensecap/#uf2) et consultez le [guide illustré du répéteur](https://pimconsult.github.io/pim-mesh-community/sensecap/). Les fichiers du T-Deck et du répéteur sont incompatibles.

**[PIM Consult](https://pim-consult.be/) · Belgique** &nbsp; / &nbsp; [Nos logiciels](https://pim-consult.be/#plateforme) &nbsp; / &nbsp; [L’équipe](https://pim-consult.be/#equipe) &nbsp; / &nbsp; [Contacter PIM](https://pim-consult.be/#contact)

PIM Mesh Community est un firmware pour le **LILYGO T-Deck ESP32-S3 avec radio LoRa**. Il associe la messagerie [MeshCore](https://github.com/meshcore-dev/MeshCore), des cartes hors ligne sur microSD et un test de réception GPS dans les deux sens. La messagerie fonctionne sans téléphone et sans réseau mobile lorsqu’un correspondant est joignable.

[![PIM Mesh Community sur la photo du T-Deck Plus de LILYGO](apercu.png)](https://pimconsult.github.io/pim-mesh-community/)

**[Explorer les menus](https://pimconsult.github.io/pim-mesh-community/#demo)** · [Guide terrain](GUIDE.md) · [Résultats et limites des essais](VALIDATION.md) · [Historique](CHANGELOG.md)

## [Télécharger Community 9.0.1 pour T-Deck](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.0.1)

**L’image d’usine efface les données internes.** Lisez [la procédure de sauvegarde et d’installation](INSTALLATION.md) avant toute écriture. Vérifiez le modèle ESP32-S3, la radio SX1262 et la capacité de 16 Mio. Téléchargez le fichier **PIM-Mesh-Community-9.0.1-T-Deck-16MB.zip** de la publication et sa somme SHA-256. Les archives de code créées automatiquement par GitHub ne contiennent pas le firmware du T-Deck.

La distribution inclut les licences et le kit de réédition des liens pour Arduino-ESP32 et MicroNMEA sous GNU LGPL. Le code source complet de l’application PIM n’est pas publié.

## Ce qui change en 9.0.1

Le premier écran explique comment choisir un nom visible sur le réseau. Après authentification, le T-Deck demande plus tôt au téléphone de tolérer les interruptions radio. Les réponses en attente sont conservées pendant une coupure temporaire des notifications, dans la limite des tentatives prévues.

![Écran de choix du pseudo de la 9.0.1, export LVGL avec nom d’exemple](premier-demarrage.png)

Les six menus de la galerie proviennent de la version 9.0. Le premier écran ci-dessus est exporté du moteur graphique de la 9.0.1.

## Ce que vous pouvez faire avec le T-Deck

| Sur le terrain | Fonction de Community |
| --- | --- |
| Répondre à une équipe | Écrire au clavier, citer le message d’origine et retrouver les conversations. Activer au besoin l’archivage sur microSD. |
| Trouver un correspondant | Combiner favoris, activité récente, distance GPS et réception directe. |
| Se repérer sans Internet | Lire les tuiles PNG de la microSD, vérifier les niveaux de zoom et recentrer la carte sur sa position. |
| Comprendre une liaison radio | Identifier le relais lorsque les données le permettent et distinguer un signal récent d’une ancienne réception. |
| Tester une zone en marchant | Utiliser **Sortie GPS** pour comparer la qualité du signal à l’aller et au retour et conserver les mesures sur microSD. |
| Adapter l’appareil | Ouvrir les raccourcis tactiles, changer de profil, programmer le silence et verrouiller l’écran. |
| Diagnostiquer un incident | Consulter le journal Bluetooth, l’analyse radio et les informations batterie. |

### Pourquoi mesurer les deux sens ?

Vous entendez un relais depuis un sentier. Cela suffit-il pour qu’il reçoive votre réponse ? Quand une sonde obtient une réponse, **Aller** indique comment le relais a reçu l’appel et **Retour** indique comment le T-Deck a reçu la réponse. Quand rien ne revient, les deux situations restent possibles.

### Les menus de Community 9.0

Dans la [galerie interactive](https://pimconsult.github.io/pim-mesh-community/#demo), sélectionnez un menu pour l’afficher sur la [photo officielle du T-Deck Plus de LILYGO](https://wiki.lilygo.cc/products/t-deck-series/t-deck-plus/).

| Accueil | Accès rapide | Outils |
| --- | --- | --- |
| ![Accueil](home.png) | ![Raccourcis](quick.png) | ![Outils](outils.png) |
| **Sortie GPS** | **Profils** | **Réglages** |
| ![Sortie GPS](trip.png) | ![Profils](profiles.png) | ![Réglages](settings.png) |

Les écrans de 320 × 240 pixels sont produits par le moteur graphique LVGL à partir du code de Community 9.0 sur banc de test. L’heure, les messages et les mesures de réception sont des données d’exemple. La photo est celle du fabricant, avec l’écran de PIM Mesh intégré sur la page.

## Périmètre et matériel

- Le projet vise le **LILYGO T-Deck** avec un profil radio compatible avec vos correspondants. Les autres variantes ne sont pas qualifiées ici.
- Le GPS est nécessaire pour géolocaliser les mesures. Le partage de position est désactivé par défaut au premier paramétrage.
- Prévoyez une **microSD** pour les fonds de carte et la conservation des sorties.
- Community utilise **MeshCore**. Le pont Duo vers Meshtastic, les photos, la météo de station et les outils de mise à jour internes de PIM sont exclus de cette édition.

## Utiliser ce dépôt

Ouvrez [la page publique](https://pimconsult.github.io/pim-mesh-community/) ou téléchargez les fichiers du site et ouvrez `index.html`. Les menus sont inclus dans le dépôt. La photo du T-Deck Plus est chargée depuis la documentation LILYGO si une connexion est disponible. Aucune installation sur le T-Deck n’est nécessaire.

Pour signaler un problème, précisez le modèle, la version, les étapes, le résultat attendu et le résultat observé. Masquez vos identifiants, clés, messages privés et coordonnées GPS. [Contacter PIM](https://pim-consult.be/#contact).

## À propos de PIM

[PIM Consult](https://pim-consult.be/) est un intégrateur et consultant drone basé à Nivelles, en Belgique. PIM développe l’interface et les outils de terrain de PIM Mesh à partir de [MeshCore](https://github.com/meshcore-dev/MeshCore). Merci à Scott Powell et aux contributeurs de MeshCore pour le projet d’origine.

[Découvrir PIM](https://pim-consult.be/) · [Logiciels PIM](https://pim-consult.be/#plateforme) · [L’équipe](https://pim-consult.be/#equipe) · [Parler de votre projet](https://pim-consult.be/#contact)
