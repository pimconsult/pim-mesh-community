# Essais et disponibilité de Community

[Présentation](README.md) · [Guide terrain](GUIDE.md) · [Site de PIM](https://pim-consult.be/)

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

- L’image d’usine remplace toute la flash. La mise à niveau conservant les données n’est pas couverte.
- L’utilisation tactile du premier démarrage et les conversations Bluetooth prolongées restent à évaluer en situation réelle.
- La portée sur le terrain et l’étalonnage de la jauge avec une référence indépendante ne sont pas certifiés.

## Distribution

[Télécharger la version 9.0.1](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.0.1) · [Sauvegarder et installer](INSTALLATION.md)

Le paquet contient l’image d’usine testée, les licences, les mentions d’attribution et un kit de réédition des liens. Deux reconstructions avec ce kit ont produit des applications ESP32-S3 valides au contrôle de format. Les fichiers de reconstruction sont décrits dans le guide inclus dans l’archive. Seule l’image d’usine fournie a été testée sur le T-Deck.
