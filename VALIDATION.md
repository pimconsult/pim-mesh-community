# Essais et disponibilité de Community

[Présentation](README.md) · [Guide terrain](GUIDE.md) · [Site de PIM](https://pim-consult.be/)

## Community 9.0

| Vérification | Résultat et limites |
| --- | --- |
| Construction ESP32-S3 | Deux compilations. Contrôle du format des images, du partitionnement et de l’intégrité. |
| Tests logiciels | Deux passages de 52 programmes C++ sur ordinateur, dont la représentation des niveaux de zoom manquants. |
| Essai matériel | Démarrages sur un T-Deck déjà configuré. Stockage chargé, microSD détectée, activité du récepteur observée. Le logiciel précédent a ensuite été rétabli. |
| Bluetooth | Annonces détectées au démarrage. La réception d’une annonce ne valide pas la stabilité d’une conversation. |
| Séparation des éditions | Contrôle d’absence de marqueurs internes connus dans les images Community. Les fonctions de station, de maintenance interne et de pont Duo ne sont pas distribuées. |

## Correctif 9.0.1 en développement

La gestion Bluetooth demande plus tôt une tolérance accrue aux silences radio après authentification. Le logiciel réessaie aussi de transmettre les réponses lorsque les notifications ont été temporairement désactivées. Les essais de reconnexion sur ordinateur utilisent des téléphones simulés.

Deux compilations et deux passages des tests logiciels ont été réalisés. La stabilité en usage réel, notamment téléphone verrouillé et après perte de portée, reste à contrôler.

## Étapes encore ouvertes

- Installer Community sur un T-Deck vierge et parcourir la configuration initiale.
- Vérifier la mise à niveau et le retour arrière depuis cette installation.
- Comparer la réception dans les deux sens sur un itinéraire connu et vérifier l’enregistrement sur microSD.
- Contrôler la jauge de batterie avec une référence indépendante.
- Vérifier les licences et mentions à joindre au paquet avant sa distribution.

Le dépôt public contient la documentation et le code du site. Il ne propose aucun firmware à flasher. Consultez [les publications GitHub](https://github.com/pimconsult/pim-mesh-community/releases) pour vérifier la disponibilité d’un paquet.
