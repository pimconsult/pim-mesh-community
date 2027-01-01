# PIM Mesh • Répéteur RC6 pour SenseCAP Solar Node P1-Pro

Bêta publique pour le P1-Pro nRF52840 / SX1262 avec antenne 868 MHz. Projet indépendant basé sur MeshCore Repeater 1.19.0. Ce kit ne convient ni au T-Deck, ni au Heltec, ni aux autres modèles SenseCAP.

[Guide illustré et commandes](https://pimconsult.github.io/pim-mesh-community/sensecap/) · [Dépendances et licences](NOTICES.md)

## Créer le fichier USB

1. Vérifiez le SHA-256 du ZIP avec la somme publiée sur GitHub, puis extrayez-le dans un dossier court, sans espace. Utilisez un dossier neuf et laissez le répéteur débranché.
2. Installez Python 3.9 minimum (3.11 ou 3.12 conseillés, avec pip et venv) et Git. Prévoyez Internet pour MeshCore, PlatformIO et les dépendances. Consultez leurs licences avant utilisation.
3. Sous Windows, double-cliquez sur `Construire.cmd` ou lancez `py -3 -B construire.py`. Sur les autres systèmes, utilisez `python3 -B construire.py` dans ce dossier. Le programme vérifie l’archive MeshCore, ajoute les fichiers de `sources/`, installe PlatformIO 6.2.0 dans un environnement isolé et compile la cible P1-Pro. Il ne flashe rien.
4. Attendez le message de réussite. Conservez le nouveau `PIM-Mesh-RC6-*.uf2` et son SHA-256. Les dépendances ou chemins de compilation peuvent changer cette somme. `python3 construire.py --verify fichier.uf2` vérifie la structure, les adresses et la version, sans authentifier la provenance.

Pour réutiliser un environnement PlatformIO déjà configuré, passez `--pio`. L’option `--archive chemin.zip` accepte le ZIP officiel du tag `repeater-v1.19.0` téléchargé depuis codeload.github.com, contrôlé par SHA-256. Les dépendances doivent alors être présentes pour une compilation hors ligne. Le dossier local `construction/` contient les sources assemblées et les outils de travail.

## Essayer sur table et pouvoir revenir en arrière

- Réservez un appareil accessible aux essais. Notez le modèle, la version et les paramètres. Sauvegardez l’identité, les accès et les régions avec les outils de votre firmware. Gardez une image antérieure compatible et une méthode de restauration vérifiée. Si ces éléments manquent, arrêtez-vous avant le flash.
- Antenne adaptée en place, vérifiez la réglementation locale, la fréquence, la puissance et l’alimentation. Une annonce radio peut partir dès le démarrage. Protégez la console USB, qui permet la gestion des clés. Utilisez un câble USB-C de données. Appuyez deux fois rapidement sur RST. Si le volume UF2 du P1-Pro n’apparaît pas, arrêtez-vous. Copiez seulement le fichier UF2 sur ce volume. Laissez le transfert et le redémarrage se terminer. Ne formatez pas le volume.
- Ouvrez la console USB à 115200 bauds. Vérifiez `ver` (v1.19.0-pim1rc6), `get radio`, `clock` et `get radio.diag`. Définissez en privé `password <secret>` avec 8 à 15 caractères ASCII uniques et aléatoires. La réponse affiche le secret. Vérifiez aussi les anciens accès. Consultez le guide pour le profil pays puis testez réception, émission autorisée et redémarrage avant installation.
- En cas d’échec, repassez par RST et remettez l’UF2 compatible conservé, puis restaurez et vérifiez les réglages. La conservation des données n’est pas garantie. Si le volume n’apparaît plus, suivez l’assistance de Seeed pour votre modèle.
- Bêta contrôlée hors ligne. Pas de garantie de portée, d’autonomie ou de récupération. Aucune mise à jour par le réseau LoRa. Ne diffusez jamais les secrets, coordonnées, journaux bruts ou sauvegardes de votre installation.
