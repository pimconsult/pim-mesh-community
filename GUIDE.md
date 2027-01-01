# Guide terrain de PIM Mesh Community 9.0.1

[Accueil](README.md) · [Galerie des menus](https://pimconsult.github.io/pim-mesh-community/#demo) · [État des essais](VALIDATION.md) · [PIM Consult](https://pim-consult.be/)

Pour installer le firmware, commencez par [sauvegarder votre T-Deck](INSTALLATION.md). Pour voir le menu de mesure sans T-Deck, choisissez **Sortie GPS** dans la galerie interactive.

## Quel nom donner au T-Deck ?

Le nom est visible par les personnes qui reçoivent vos annonces ou vos messages sur les canaux. Choisissez un pseudo court et reconnaissable, comme **Lynx-27**. Évitez votre nom complet, votre adresse, votre numéro de téléphone et tout lieu précis. Vous pouvez aussi garder le nom proposé. Ce nom ne prouve pas l’identité de votre correspondant.

![Écran de choix du pseudo de la 9.0.1, export LVGL avec nom d’exemple](premier-demarrage.png)

## Avant de partir

1. Vérifiez le modèle de T-Deck, la présence de l’antenne et la compatibilité du profil radio avec les correspondants et les relais que vous souhaitez joindre.
2. Insérez une microSD lisible et vérifiez sa détection dans **Outils → Carte SD**. La sortie libre écrit son journal sur cette carte.
3. En haut de l’écran, glissez vers le bas pour ouvrir les raccourcis. Activez le GPS si vous souhaitez localiser les mesures. Attendez une position valide. L’utilisation du GPS et le partage de votre position sont deux réglages distincts.
4. Si vous préparez un essai à deux, envoyez un court message à proximité puis demandez une réponse. Une réception dans un seul sens ne suffit pas à valider l’échange.

## Préparer la carte

Utilisez des tuiles PNG de 256 × 256 pixels que vous avez le droit de conserver hors ligne. Respectez le chemin `/tiles/{z}/{x}/{y}.png`. Le dossier `z` représente le niveau de zoom, `x` la colonne et `y` la ligne.

Par exemple, pour une tuile de niveau 12, colonne 2010 et ligne 1420, le chemin est `/tiles/12/2010/1420.png`. Ces nombres illustrent l’organisation des fichiers.

- **Carte SD** liste les dossiers de zoom. Si elle affiche `10-12, 14`, le dossier 13 manque.
- **Zones SD** permet d’examiner la couverture. Vérifiez le départ et l’arrivée à plusieurs niveaux avant de quitter le réseau.
- Faites glisser la carte avec le doigt, puis touchez **Recentrer**. Avec une position valide, le logiciel recherche le zoom le plus détaillé disponible à cet endroit. Une zone vide peut indiquer qu’une tuile manque même si le dossier existe.

## Mesurer un parcours

Ouvrez **Outils → Sortie GPS → Démarrer la sortie libre**. Le bouton **Aide** rappelle le principe. Les appels directs aux relais sont programmés à intervalles de 31 à 35 secondes pendant trois heures au maximum. Une radio occupée peut retarder le prochain appel. Vous pouvez verrouiller l’écran.

| Indication | Lecture |
| --- | --- |
| Aller | Rapport signal sur bruit de l’appel reçu par le relais. |
| Retour | Rapport signal sur bruit de la réponse reçue par le T-Deck. |
| Sans réponse | L’échange n’a pas abouti. Impossible de désigner le sens de la perte avec ce seul relevé. |
| Sans position GPS | Les mesures radio peuvent continuer mais leur emplacement précis manque. |

Les valeurs en dB se comparent pour une même liaison. Par exemple, avec −5 dB à l’aller et −9 dB au retour, le retour présente le rapport signal sur bruit le plus faible. Ce n’est ni une distance ni un pourcentage de livraison.

Choisissez **Terminer**, confirmez et laissez l’enregistrement se finir. Si le logiciel signale une erreur d’écriture, ne supposez pas que toutes les mesures ont été sauvegardées. Une trace GPS peut révéler votre domicile ou un site sensible. Retirez les coordonnées avant de la partager.

## Comprendre un problème

- **Pas de barres radio** — Vérifiez l’ancienneté de la dernière réception. MeshCore ne maintient pas une connexion permanente à une antenne comme un téléphone mobile.
- **Relais sans nom** — Une trame peut être reçue sans permettre d’identifier le relais. Consultez l’analyse radio et les contacts.
- **Bluetooth interrompu** — Notez le modèle du téléphone, son système, l’état de verrouillage et les compteurs du journal avant de redémarrer.
- **Batterie** — Une mesure pendant l’alimentation USB ne permet pas à elle seule d’étalonner la cellule. Évitez les corrections sans mesure de référence.

[Transmettre un retour à PIM](https://pim-consult.be/#contact) en précisant la version, les étapes et le comportement observé. Ne transmettez ni clé, ni code d’appairage, ni conversation privée.
