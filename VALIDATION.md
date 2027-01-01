# Essais et disponibilité de Community

[Présentation](README.md) · [Guide terrain](GUIDE.md) · [Site de PIM](https://pim-consult.be/)

## Community 9.3

| Contrôle | Résultat et limites |
|---|---|
| Logiciel | Deux compilations ESP32-S3 (90300). Deux contrôles du format et des exclusions de la version publique. |
| Catalogue et réseau | Depuis le banc, deux séries de lectures HTTPS par plages sur les six archives nationales, dont des positions au-delà de 4 Gio. Le Luxembourg ne figure pas dans le catalogue national du fournisseur. |
| Pays entier | Deux parcours de l’archive belge du 1er janvier 2027, soit 81 220 PNG uniques et 60 507 au zoom 15. Les autres pays ont été contrôlés par échantillonnage. |
| Interface | Deux parcours par langue sur le simulateur LVGL, avec reprise après interruption, erreur réseau, espace insuffisant, changement de révision et fichier local illisible. Le transport et la microSD sont simulés sur ce banc. |
| Installation sur T-Deck Plus | La 9.3 a démarré deux fois après mise à jour du second emplacement. Les contrôles confirment la 9.2 intacte dans le premier, les données internes conservées, la microSD reconnue, la radio en écoute et des annonces Bluetooth aux deux démarrages. |
| Réponse du fournisseur | Lors d’un contrôle supplémentaire sur ordinateur, le serveur a proposé le ZIP français entier au lieu du bloc demandé. Le contrôle a refusé la réponse. Deux nouvelles séries ont réussi sur les six pays. En cas d’erreur HTTPS, relancez le même pays. |
| Essai à effectuer | Téléchargement complet en Wi-Fi vers une vraie microSD depuis le T-Deck, puis relecture hors ligne après redémarrage. La durée réelle dépend du réseau et de la carte. L’installation 9.3 après effacement intégral n’a pas été testée sur l’appareil. |

## Community 9.2

| Vérification | Résultat et limites |
| --- | --- |
| Construction | Deux compilations ESP32-S3 du build 90200. Les applications ne diffèrent que par l’heure de compilation et les contrôles associés. Deux contrôles du format et des exclusions de la version publique. |
| Cartes réelles | Sur ordinateur, les URL produites par le firmware pour un carré de 2 km à Gembloux ont permis de récupérer 34 PNG chez Oxed en HTTPS avec les autorités de confiance du firmware. Neuf dépassaient l’ancienne limite de 48 Kio. |
| Parcours sur banc | Deux passages dans les quatre langues, sélection de 2, 4 et 6 km, arrêt, refus des réponses incomplètes, redirection et erreur de débit. Le banc LVGL a rejoué les fichiers réels et vérifié la reprise sans recharger les tuiles présentes. Le transport et la carte SD sont simulés sur ce banc. |
| T-Deck Plus | Après sauvegarde et vérification, installation dans le premier emplacement, 9.1 conservée dans le second. Deux démarrages, radio en écoute, microSD reconnue, annonces Bluetooth observées. Identité radio et fichiers contrôlés. |
| À confirmer en utilisation réelle | Le transfert Wi-Fi jusqu’à l’écriture sur microSD avec le T-Deck lui-même, le fonctionnement sous différents points d’accès et l’installation après effacement complet. Le test USB de démarrage ne déclenche aucun téléchargement. |

## Community 9.1

| Vérification | Résultat et limites |
| --- | --- |
| Construction | Deux compilations ESP32-S3 du build 90100. Hors heure de compilation, empreintes et contrôles associés, les applications concordent. Les deux séries ont rejeté les images volontairement altérées. |
| Mise à niveau sur T-Deck Plus | Sauvegarde chiffrée relue deux fois. Application 9.1 installée dans le second emplacement, 9.0.1 conservée dans le premier. Identité, réglages et stockage de fichiers vérifiés après redémarrage. Cette procédure interne ne correspond pas à l’installation d’usine proposée au public. |
| Deux démarrages | Version, validation de l’emplacement, microSD, activité de la radio en réception et annonces Bluetooth contrôlées à chaque démarrage. Ces observations ne mesurent ni la portée ni la stabilité d’une conversation. |
| Assistant et profils | Parcours simulés dans les quatre langues. Contrôles logiciels du choix manuel et des profils. Ni les réseaux réels dans chaque pays ni le comportement à toutes les frontières n’ont été vérifiés. |
| Cartes | Deux contrôles du catalogue de sept pays et de 74 régions. Les 3 351 tuiles uniques ont été décodées et comparées aux archives. Les index ont été contrôlés avec des cas invalides. Le transfert Wi-Fi complet sur T-Deck reste à essayer. |
| Distribution | L’image d’usine a été reconstruite et vérifiée hors appareil. L’application qu’elle contient est celle testée sur le T-Deck Plus. Le premier démarrage après effacement complet n’a pas été essayé sur le matériel en 9.1. |

## Community 9.0.1

| Vérification | Résultat et limites |
| --- | --- |
| Construction | Deux compilations ESP32-S3 du build 90003. Format, partitions et intégrité des images contrôlés sur le poste de compilation puis sur le poste de test. |
| Logiciel | Deux passages de 52 programmes C++, trois contrôles complémentaires de la liaison et cinq scripts Python par passage. Les scénarios Bluetooth sur ordinateur utilisent des téléphones simulés. |
| Premier écran | Assistant parcouru deux fois par langue en français, néerlandais, anglais et allemand sur banc LVGL. Accueil atteint sans partage de position. |
| Appareil | Deux démarrages sur mémoire vierge, chacun suivi d’un redémarrage, sur un même T-Deck Plus. Seuls les secteurs différents ont été réécrits. Comparaison intégrale à l’image distribuée avant chaque cycle. |
| Radio et stockage | Compteurs de réception en progression, microSD détectée, historique initial vide, commandes de maintenance privées bloquées. |
| Bluetooth | Annonces détectées dans chaque cycle. L’écoute passive ne valide pas une conversation prolongée avec un téléphone. |

## Community 9.0

| Vérification | Résultat et limites |
| --- | --- |
| Construction ESP32-S3 | Deux compilations. Contrôle du format des images, du partitionnement et de l’intégrité. |
| Tests logiciels | Deux passages de 52 programmes C++ sur ordinateur, dont la représentation des niveaux de zoom manquants. |
| Installation vierge | Deux cycles sur le même T-Deck. Le chargeur et la table de partitions déjà identiques ont été conservés. Comparaison des 16 Mio à l’image distribuée avant démarrage, stockage initialisé au premier lancement, puis redémarrage. |
| Retour arrière | Restauration intégrale de la sauvegarde après chaque cycle, double comparaison avant redémarrage et vérification de la version précédente, du stockage, du jumelage enregistré et de l’index des sorties sur microSD. |
| Premier démarrage | Sur ordinateur, parcours de l’assistant avec gestes simulés, retour en arrière et arrivée à l’accueil avec partage de position désactivé. Sur appareil, contrôles par USB. |
| Essai matériel | Démarrages sur un T-Deck déjà configuré. Stockage chargé, microSD détectée, activité du récepteur observée. Le logiciel précédent a ensuite été rétabli. |
| Bluetooth | Sur mémoire vierge, une première écoute de dix secondes n’a pas capté d’annonce. Au second essai, la première a été détectée après 18,6 secondes. Annonces détectées aux deux redémarrages. La réception d’une annonce ne valide pas la stabilité d’une conversation. |
| Séparation des éditions | Contrôle d’absence de marqueurs internes connus dans les images Community. Les fonctions de station, de maintenance interne et de pont Duo ne sont pas distribuées. |

## Limites des essais

- L’image d’usine remplace toute la flash. Sauvegardez vos données avant d’utiliser le paquet public.
- L’utilisation tactile du premier démarrage et les conversations Bluetooth prolongées restent à évaluer en situation réelle.
- La portée sur le terrain et l’étalonnage de la jauge avec une référence indépendante ne sont pas certifiés.

## Distribution

[Télécharger la version 9.3](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · [Sauvegarder et installer](INSTALLATION.md)

Le paquet contient l’image d’usine, les licences, les mentions d’attribution et un kit de réédition des liens. Deux reconstructions avec ce kit ont produit des applications ESP32-S3 valides au contrôle de format. Les fichiers de reconstruction sont décrits dans le guide inclus dans l’archive. Les applications reconstruites avec le kit n’ont pas été installées sur le T-Deck.
