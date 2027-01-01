# PIM Mesh Community 9.3 pour LILYGO T-Deck

[Français](https://pimconsult.github.io/pim-mesh-community/?lang=fr) · [Nederlands](https://pimconsult.github.io/pim-mesh-community/nl/?lang=nl) · [English](https://pimconsult.github.io/pim-mesh-community/en/?lang=en) · [Deutsch](https://pimconsult.github.io/pim-mesh-community/de/?lang=de)

Vous utilisez un **SenseCAP Solar Node P1-Pro** ? [Téléchargez la RC6 en UF2 sans compiler](https://pimconsult.github.io/pim-mesh-community/sensecap/#uf2) et consultez le [guide illustré du répéteur](https://pimconsult.github.io/pim-mesh-community/sensecap/). Les fichiers du T-Deck et du répéteur sont incompatibles.

[Débuter sans matériel et trouver un groupe indépendant](https://pimconsult.github.io/pim-mesh-community/#community)

PIM Mesh Community est un firmware pour le **LILYGO T-Deck ESP32-S3 avec radio LoRa**. Il associe la messagerie [MeshCore](https://github.com/meshcore-dev/MeshCore), des cartes hors ligne sur microSD et un test de réception GPS dans les deux sens. La messagerie fonctionne sans téléphone et sans réseau mobile lorsqu’un correspondant est joignable.

[![PIM Mesh Community sur la photo du T-Deck Plus de LILYGO](apercu.png)](https://pimconsult.github.io/pim-mesh-community/)

**[Explorer les menus](https://pimconsult.github.io/pim-mesh-community/t-deck/#demo)** · [Guide terrain illustré](https://pimconsult.github.io/pim-mesh-community/guide/) · [Résultats et limites des essais](VALIDATION.md) · [Historique](CHANGELOG.md)

## [Télécharger Community 9.3 pour T-Deck](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0)

**L’image d’usine efface les données internes.** Lisez [la procédure de sauvegarde et d’installation](INSTALLATION.md) avant toute écriture. Vérifiez le modèle ESP32-S3, la radio SX1262 et la capacité de 16 Mio. Téléchargez le fichier **PIM-Mesh-Community-9.3-T-Deck-16MB.zip** de la publication et sa somme SHA-256. Les archives de code créées automatiquement par GitHub ne contiennent pas le firmware du T-Deck.

La distribution inclut les licences et le kit de réédition des liens pour Arduino-ESP32 et MicroNMEA sous GNU LGPL. Le code source complet de l’application PIM n’est pas publié.

## Cartes et réseaux en 9.3

Au premier démarrage, sélectionnez le pays et le réseau de vos correspondants. En dehors des zones reconnues par Auto GPS, vérifiez le profil manuellement. Téléchargez les cartes indépendamment du firmware et complétez les tuiles manquantes en Wi-Fi avec le T-Deck.

- [Pays Z15 en Wi-Fi](https://pimconsult.github.io/pim-mesh-community/t-deck/?lang=fr#wifi-maps) · **Carte → Zones SD → Pays / rues**. Choisissez un pays puis **Pays Z15 → Voir taille → Télécharger**. Les archives Oxed couvrent les zooms 0 à 15 pour la Belgique, les Pays-Bas, la France, l’Allemagne, la Suisse et le Royaume-Uni. Prévoyez plus de place sur la microSD que la taille du ZIP affichée. Gardez le T-Deck alimenté et l’écran actif. En cas d’interruption, relancez le même pays pour reprendre avec la même archive. **Léger Z10** reste disponible pour les sept pays, Luxembourg compris.
- [Cartes détaillées OSM Bright jusqu’au zoom 15](https://pimconsult.github.io/pim-mesh-community/t-deck/?lang=fr#streets) · Sur le T-Deck, ouvrez **Outils → Zones SD → Pays / rues → Rues Z15**. Vérifiez le centre, choisissez une largeur de 2, 4 ou 6 km et confirmez avec **OK HTTPS**. Oxed reçoit les références des tuiles demandées, qui peuvent révéler la zone consultée. Le T-Deck complète les zooms 11 à 15. Le ZIP pour microSD reste disponible sur ordinateur.
- [Cartes hors ligne par pays et par région](https://pimconsult.github.io/pim-mesh-community/t-deck/?lang=fr#atlas)
- [Communautés, profils radio et exemples de listes sur microSD](https://pimconsult.github.io/pim-mesh-community/t-deck/?lang=fr#radio)

| Langue | Guide terrain | Installation |
| --- | --- | --- |
| Français | [Guide](https://pimconsult.github.io/pim-mesh-community/guide/) | [Installation](INSTALLATION.md) |
| Nederlands | [Veldgids](https://pimconsult.github.io/pim-mesh-community/nl/guide/) | [Installatie](nl/INSTALLATION.md) |
| English | [Field guide](https://pimconsult.github.io/pim-mesh-community/en/guide/) | [Installation](en/INSTALLATION.md) |
| Deutsch | [Praxisleitfaden](https://pimconsult.github.io/pim-mesh-community/de/guide/) | [Installation](de/INSTALLATION.md) |

| Premier démarrage | Profil radio |
| --- | --- |
| ![Premier démarrage](start91.png) | ![Choix du profil](radio91.png) |

Ces deux écrans proviennent du banc LVGL de la 9.1. Les données affichées sont des exemples.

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

### Les menus de Community 9.1

Dans la [galerie interactive](https://pimconsult.github.io/pim-mesh-community/t-deck/#demo), sélectionnez un menu pour l’afficher sur la [photo officielle du T-Deck Plus de LILYGO](https://wiki.lilygo.cc/products/t-deck-series/t-deck-plus/).

| Accueil | Accès rapide | Outils |
| --- | --- | --- |
| ![Accueil](home.png) | ![Raccourcis](quick.png) | ![Outils](outils.png) |
| **Sortie GPS** | **Profils** | **Réglages** |
| ![Sortie GPS](trip.png) | ![Profils](profiles.png) | ![Réglages](settings.png) |

Les écrans de 320 × 240 pixels sont produits par le moteur graphique LVGL à partir du code de Community 9.1 sur banc de test. L’heure, les messages et les mesures de réception sont des données d’exemple. La photo est celle du fabricant, avec l’écran de PIM Mesh intégré sur la page.

## Périmètre et matériel

- Le projet vise les **LILYGO T-Deck et T-Deck Plus** équipés d’un ESP32-S3, d’une radio SX1262 et de 16 Mio de flash.
- Le GPS est nécessaire pour géolocaliser les mesures. Le partage de position est désactivé par défaut au premier paramétrage.
- Prévoyez une **microSD** pour les fonds de carte et la conservation des sorties.
- Community utilise **MeshCore**. Le pont Duo vers Meshtastic, les photos, la météo de station et les outils de mise à jour internes de PIM sont exclus de cette édition.

## Utiliser ce dépôt

Ouvrez [la démo du T-Deck](https://pimconsult.github.io/pim-mesh-community/t-deck/) ou téléchargez les fichiers du site et ouvrez `t-deck/index.html`. La photo et les menus sont inclus dans le dépôt. Aucune installation sur le T-Deck n’est nécessaire.

Pour signaler un bug logiciel, précisez le modèle, la version, les étapes, le résultat attendu et le résultat observé. Masquez vos identifiants, clés, messages privés et coordonnées GPS. [Signaler un bug logiciel sur GitHub](https://github.com/pimconsult/pim-mesh-community/issues).

## À propos de PIM

PIM développe l’interface et les outils de terrain de PIM Mesh à partir de [MeshCore](https://github.com/meshcore-dev/MeshCore). Merci à Scott Powell et aux contributeurs de MeshCore pour le projet d’origine.
