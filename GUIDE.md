# PIM Mesh Community 9.3 · Guide terrain

**[Ouvrir le guide terrain](https://pimconsult.github.io/pim-mesh-community/guide/?lang=fr)**

[Français](GUIDE.md) · [Nederlands](nl/GUIDE.md) · [English](en/GUIDE.md) · [Deutsch](de/GUIDE.md)

[PIM Mesh](https://pimconsult.github.io/pim-mesh-community/?lang=fr) · [v9.3.0](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · [PIM · Solutions drones](https://pimdrone.eu/) · [Essais et limites (FR)](VALIDATION.md)

[Installation et restauration](INSTALLATION.md)

## Premier démarrage

Le nom est visible dans les annonces et les messages de canal. Gardez le nom proposé ou choisissez un pseudo court comme Lynx-27. Évitez les noms complets, adresses ou numéros de téléphone. Ce nom ne prouve pas l’identité de votre correspondant.

![Choix du pseudo, banc LVGL 9.1](start91.png)

Le GPS et le partage de position se règlent séparément. Le partage est désactivé par défaut au premier démarrage.

À la première configuration, choisissez Pays / réseau. Plus tard, ouvrez Réglages → Profil radio. Parcourez les pages, sélectionnez le réseau de vos correspondants, puis validez. Le choix de la langue ou d’une carte ne règle pas la radio.

Le choix du pays ou du réseau est obligatoire à la dernière étape. Activez le GPS si vous souhaitez utiliser Auto GPS.

## Pays et réseaux MeshCore

![Pays et réseaux MeshCore](radio91.png)

Auto GPS couvre la Belgique, la France, le Luxembourg et les Pays-Bas. En France, vérifiez aussi les profils Hauts-de-France, Côte d’Opale et Bretagne. Près d’une frontière, en cas d’avertissement ou hors zone, vérifiez le réseau manuellement. Choisissez manuellement l’Allemagne, la Suisse ou la Grande-Bretagne.

Hors zone, Auto GPS conserve le dernier profil et avertit après trois positions hors zone. Sans position, il ne peut pas avertir. Cette alerte ne bloque pas les émissions.

Le GPS repère une zone géographique. Plusieurs réseaux peuvent y coexister. Avant d’émettre, comparez les paramètres avec ceux du groupe local et vérifiez les règles en vigueur et la bande de votre matériel. Nos essais ne couvrent pas les liaisons dans chaque pays.

- [Belgique · MeshCore Info](https://meshcore-info.eu/fr/country/be/#settings)
- [France · Gaulix](https://gaulix.fr/docs-parametrage/regles-de-nommage-regions-canaux-meshcore/)
- [Luxembourg · MeshCore Info](https://meshcore-info.eu/fr/country/lu/#settings)
- [Pays-Bas · MeshCore Info](https://meshcore-info.eu/fr/country/nl/#settings)
- [Allemagne · MeshCore Info](https://meshcore-info.eu/fr/country/de/#settings)
- [Suisse · MeshCore Info](https://meshcore-info.eu/fr/country/ch/#settings)
- [Royaume-Uni · MeshCore Info](https://meshcore-info.eu/fr/country/gb/#settings)

## Mettre les profils à jour sur microSD

Téléchargez un exemple, placez profiles.txt à la racine de la microSD puis ouvrez Réglages → Profil radio → SD. Vérifiez le réseau proposé et validez votre choix. Le fichier ajoute des choix autorisés, sans modifier le firmware.

[Suisse](profiles/CH/profiles.txt) · [Grande-Bretagne](profiles/GB/profiles.txt)

SD remplace la liste supplémentaire enregistrée. Le réseau actif ne change que lorsque vous choisissez un profil et validez.

Sauvegardez l’ancien fichier avant de le remplacer. Utilisez du texte UTF-8 sans BOM. Après la première ligne, indiquez un à quatre codes distincts de la liste, un par ligne. N’ajoutez ni clé ni fréquence.

`PIM91,1`

`ch-fr` · `ch-de` · `ch-it` · `gb-est` · `gb-sco` · `gb-eng`

## Préparer le trajet

Vérifiez l’antenne et le profil radio. Insérez votre microSD, ouvrez Carte SD puis Zones SD. Activez le GPS et attendez une position valide pour localiser les mesures.

Citez un message dans votre réponse. Combinez favoris, activité récente, distance GPS et réceptions directes pour retrouver un contact. L’archivage sur microSD est facultatif.

Glissez depuis le haut pour accéder aux raccourcis. Les profils d’affichage règlent l’écran et les alertes. Le journal Bluetooth aide à suivre le jumelage. Consultez aussi l’analyse radio et la batterie.

## Cartes hors ligne par pays

[Cartes de rues · Zoom 15](https://pimconsult.github.io/pim-mesh-community/t-deck/?lang=fr#streets) · Sur ordinateur, préparez un ZIP local aux zooms 11 à 15 ou téléchargez un pays complet au format ZIP. Le fichier PMTiles seul ne convient pas. Le dossier /pimmap est prioritaire sur /tiles.

En Wi-Fi sur le T-Deck, choisissez Pays Z15 pour un pays détaillé, Léger Z10 pour un aperçu ou Rues Z15 pour un carré de 2, 4 ou 6 km autour du centre affiché.

![Pays Z15 · Vérifiez le volume et l’espace libre avant de télécharger. (LVGL 9.3)](size93.png)

![Rues Z15 · Contrôlez le centre et la largeur avant de toucher OK HTTPS. (LVGL 9.2)](streets92.png)

### Cartes régionales légères · Zooms 4 à 10

Téléchargez un ZIP pour préparer la microSD sur ordinateur. Ces cartes servent à l’orientation régionale. Elles ne calculent pas d’itinéraires et ne détaillent pas les rues.

[Belgique](https://pimconsult.github.io/pim-mesh-community/maps/BE.zip) · [Pays-Bas](https://pimconsult.github.io/pim-mesh-community/maps/NL.zip) · [Luxembourg](https://pimconsult.github.io/pim-mesh-community/maps/LU.zip) · [France métropolitaine](https://pimconsult.github.io/pim-mesh-community/maps/FR.zip) · [Allemagne](https://pimconsult.github.io/pim-mesh-community/maps/DE.zip) · [Suisse](https://pimconsult.github.io/pim-mesh-community/maps/CH.zip) · [Royaume-Uni](https://pimconsult.github.io/pim-mesh-community/maps/GB.zip)

[Régions](https://pimconsult.github.io/pim-mesh-community/t-deck/?lang=fr#atlas) · [Tailles, zooms et SHA-256](https://pimconsult.github.io/pim-mesh-community/maps/manifest.json)

[Made with Natural Earth (EN)](https://www.naturalearthdata.com/) · Villes adaptées de [GeoNames (EN)](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr))

Sauvegardez la carte, vérifiez le SHA-256 puis extrayez le ZIP. Copiez le dossier tiles à la racine de la microSD. Conservez les fichiers existants sauf si vous souhaitez les remplacer. Pour actualiser un atlas, répétez cette opération avec le nouveau ZIP.

Pour une même tuile, /pimmap a priorité sur /tiles. Si vous avez déjà téléchargé la zone par Wi-Fi, sauvegardez /pimmap puis actualisez aussi les fichiers correspondants de ce dossier. Ne supprimez pas les autres cartes.

### Télécharger un pays en Wi-Fi

Branchez le T-Deck, sauvegardez la microSD et vérifiez le Wi-Fi protégé et l’heure. Ouvrez Carte → Zones SD → Pays / rues. Choisissez la Belgique, les Pays-Bas, la France, l’Allemagne, la Suisse ou le Royaume-Uni (G.-Bretagne), puis Pays Z15 → Voir taille. Si le Wi-Fi démarre, attendez la connexion et touchez de nouveau Voir taille.

La taille en MB correspond au ZIP mensuel d’Oxed pour les zooms 0 à 15. Le T-Deck le lit par blocs en HTTPS et enregistre les tuiles dans /pimmap. Les fichiers existants dans /pimmap et /tiles sont conservés. Le serveur bundle.tiles.coalition.space reçoit votre adresse IP et la demande du pays choisi.

Vérifiez la place libre sur la microSD avant de toucher Télécharger. Pour la Belgique en janvier 2027, le ZIP de 1,09 Go contient 81 220 tuiles, dont 60 507 au zoom 15. Avec des unités d’allocation de 32 Kio, les tuiles seules occupent 2,73 Go, hors dossiers. Prévoyez une marge. Les tailles varient selon le mois et la carte.

Laissez cet écran ouvert et actif. Le transfert s’interrompt si vous touchez Arrêter, si vous quittez la page ou si le verrouillage par PIN se déclenche. Pour reprendre, sélectionnez à nouveau le même pays, puis Pays Z15 → Voir taille → Télécharger. Le dernier point enregistré ne vaut que pour la même archive. Si la version mensuelle a changé, la lecture repart du début et les tuiles existantes restent prioritaires.

L’archive Pays Z15 n’est pas disponible pour le Luxembourg chez Oxed. Pour un aperçu de l’un des sept pays, choisissez Léger Z10 → OK HTTPS (zooms 4 à 10).

Si « Relancer · HTTPS » apparaît, vérifiez l’heure et le Wi-Fi. Attendez quelques instants, puis choisissez à nouveau le même pays, Voir taille et Télécharger. Le T-Deck refuse les blocs incomplets et les réponses qui ne correspondent pas au fichier demandé.

Si « Partiel » apparaît, un ou plusieurs fichiers locaux sont illisibles. Le T-Deck les conserve et poursuit le téléchargement. Sauvegardez la microSD avant toute réparation.

### Télécharger les rues autour d’un lieu

Prévoyez une microSD, un Wi-Fi protégé et une heure correcte. Pour votre position, ouvrez Outils → Zones SD. Pour un autre lieu, centrez la carte sur ce lieu et touchez Zones SD directement sur la carte. Ouvrez Pays / rues → Rues Z15. Vérifiez les coordonnées affichées, choisissez une largeur de 2, 4 ou 6 km puis touchez OK HTTPS. Si le Wi-Fi démarre, attendez la connexion puis touchez de nouveau OK HTTPS.

Le T-Deck demande à Oxed les tuiles manquantes aux zooms 11 à 15, dans la limite de 180 tuiles. Si la limite est dépassée, réduisez la zone. Les fichiers existants sont conservés. Si un code PIN est défini, gardez l’écran actif. Pour interrompre le transfert, touchez Arrêter. Pour le reprendre, sélectionnez de nouveau la même zone.

Pour télécharger uniquement le zoom courant sur 7 × 5 tuiles, ouvrez Régions et favoris → Internet → OK HTTPS. Si le Wi-Fi démarre, attendez la connexion puis touchez Internet avant de confirmer. Aux zooms 11 à 15, cette commande utilise Oxed par défaut. Seule la commande Internet donne priorité à un serveur personnalisé.

Pour les rues, le serveur d’Oxed (tiles.coalition.space) reçoit votre adresse IP et les références des tuiles demandées. Le T-Deck ne transmet pas votre position GPS précise pour ce téléchargement. Les tuiles peuvent révéler la zone consultée.

Pour vos propres cartes, utilisez des PNG de 256 × 256 pixels autorisés pour un usage hors ligne.

`/tiles/{z}/{x}/{y}.png` → `/tiles/12/2010/1420.png`

Les dossiers indiquent les zooms présents, sans garantir la couverture de chaque lieu. Contrôlez le départ et l’arrivée à plusieurs niveaux. Déplacez la carte puis touchez Recentrer pour retrouver le meilleur détail disponible à votre position. Sans tuile, le radar situe les relais connus.

## Une sortie, deux sens de réception

![Sortie GPS](trip.png)

Le relais vous entend-il aussi bien que vous l’entendez ? Les deux mesures peuvent être très différentes.

Outils → Sortie GPS → Démarrer la sortie libre. Un appel direct aux relais est prévu toutes les 31 à 35 secondes pendant trois heures maximum. Une radio occupée peut retarder un appel. Vous pouvez verrouiller l’écran.

Aller mesure la réception par le relais et Retour celle du T-Deck. Les valeurs sont des rapports signal sur bruit en dB. Sans réponse, on ignore lequel des deux trajets a échoué.

Exemple pour la même liaison, −5 dB à l’aller et −9 dB au retour. Le rapport signal sur bruit est plus faible au retour. Ces valeurs ne mesurent ni distance ni taux de livraison.

Terminez la sortie, confirmez et attendez la fin de l’écriture sur microSD. En cas d’erreur, le journal peut être incomplet. Retirez les coordonnées sensibles avant de le partager.

## Dépannage

Les barres s’effacent quand la mesure vieillit. Leur absence ne signifie pas que tous les relais sont hors de portée. Le nom apparaît si le relais est identifiable.

Testez d’abord un échange à proximité. Sans position GPS, les mesures manquent de coordonnées. Pour une coupure Bluetooth, notez le téléphone, son système, son verrouillage et le journal. Ne corrigez pas la batterie à partir de la seule mesure USB.

Précisez la version, les étapes et le résultat. Ne partagez ni clé, ni code de jumelage, ni conversation privée.

[Groupes MeshCore](https://pimconsult.github.io/pim-mesh-community/?lang=fr#community) · [Signaler un bug logiciel sur GitHub](https://github.com/pimconsult/pim-mesh-community/issues)
