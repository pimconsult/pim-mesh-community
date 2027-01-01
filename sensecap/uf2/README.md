# PIM Mesh RC6 • Fichier USB pour le SenseCAP Solar Node P1-Pro

**[Télécharger l’UF2 dans le navigateur](https://pimconsult.github.io/pim-mesh-community/sensecap/#uf2)**

Cliquez sur « Télécharger la RC6 en UF2 ». Une connexion Internet et un navigateur récent sont nécessaires. Aucun compilateur ni accès au port USB ne sont demandés. Le fichier est destiné au P1-Pro nRF52840 868 MHz. Consultez le guide et préparez une sauvegarde avant de connecter votre appareil. Cette bêta n’a pas été validée sur matériel dans le cadre de cette publication.

## Fonctionnement

PIM fournit les objets de l’application et des bibliothèques séparément, leurs sources et les [notices de licence](NOTICES.txt). Aucun UF2 combiné, chargeur, SoftDevice ou binaire ARM CC310 n’est hébergé dans ce dossier.

1. Le [module de téléchargement](../download.js) charge le plan de liaison et les objets au clic. Le navigateur récupère directement chez [Adafruit](https://github.com/adafruit/Adafruit_nRFCrypto/tree/2be11062ac56cf75a9a8b8ed087ad495421403f4) l’archive CC310 originale, régie par les [conditions ARM](https://github.com/adafruit/Adafruit_nRFCrypto/blob/2be11062ac56cf75a9a8b8ed087ad495421403f4/src/cortex-m4/license.txt). GitHub reçoit les requêtes de téléchargement. Aucun fichier de votre appareil n’est envoyé.
2. Le [module de liaison](../linker.js) vérifie séparément les empreintes des entrées. Il place les sections selon le plan, applique les relocalisations ARM et Thumb, puis produit les blocs UF2 localement. Les groupes `.objpack` contiennent les sections de données et de code avant relocalisation. Le plan `layout.json` fixe pour cette construction les positions, les symboles résolus et les types de relocalisation. Les groupes seuls ne sont pas des images à flasher.
3. L’empreinte du résultat doit être identique à [celle de la compilation de référence](SHA256SUMS). En cas d’écart, aucun fichier n’est proposé. L’empreinte contrôle l’intégrité, elle ne remplace pas une signature. Si la source Adafruit est inaccessible, réessayez plus tard ou utilisez le [kit de compilation](../kit/).

## Modifier et rééditer les liens

Le cœur Arduino nRF52, Arduino_LPS22HB et MicroNMEA sont notamment soumis à la LGPL. Les sources et les textes de licence sont disponibles ici, y compris les conditions propres aux composants Nordic et ARM. La modification pour usage personnel, la réédition des liens et le débogage de ces modifications sont autorisés pour les contributions PIM. Les licences des tiers restent applicables. Conservez les mentions et n’en déduisez pas une autorisation générale de republier l’image combinée.

Téléchargez les [sources de cette construction](pim-rc6-deps.zip) et lisez le README inclus. Pour modifier une bibliothèque, utilisez la chaîne standard et le projet fourni. Le bouton du site est réservé à la version de référence.

- Extrayez dans un chemin court et ouvrez `PIM-RC6/dependencies/project`. Utilisez Python, Git et PlatformIO Core 6.2.0 dans un environnement isolé. La référence utilise Nordic nRF52 11.1.0, GNU Arm 14.2.1 et le cœur Adafruit indiqué dans platformio.ini.
- Lancez `python -m platformio run -e PIM_SenseCap_Solar_repeater -t create_uf2` pour préparer les outils et bibliothèques. Le paquet Adafruit récupère ses propres dépendances, dont la bibliothèque ARM. Le SDK et les outils de compilation ne sont pas fournis sous forme binaire.
- Remplacez les sources dans les emplacements indiqués par le README de l’archive. Vous pouvez par exemple remplacer le cœur nRF52 dans le répertoire des paquets PlatformIO de votre environnement isolé, ou MicroNMEA dans les dépendances du projet.
- Lancez `python -m platformio run -e PIM_SenseCap_Solar_repeater -t clean`, puis répétez la commande de construction. Le nouvel UF2 se trouve dans `.pio/build/PIM_SenseCap_Solar_repeater/`. Ce chemin permet aussi de rééditer les liens après modification sans passer par le plan préétabli du site. L’heure de compilation, les versions et vos changements peuvent modifier l’empreinte.
