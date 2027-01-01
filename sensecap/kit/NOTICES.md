# Origine et conditions de réutilisation

Le fichier [LICENSE.txt](LICENSE.txt) accompagne les sources de ce kit, les modifications PIM et le générateur. Conservez les mentions et avis présents dans chaque fichier.

- [MeshCore Repeater 1.19.0](https://github.com/meshcore-dev/MeshCore/tree/repeater-v1.19.0), Scott Powell / rippleradios.com, MIT. Le kit fournit les fichiers modifiés et additionnels. Le générateur télécharge la base et ajuste localement les guillemets des chemins du convertisseur UF2.
- [BatteryGate](https://github.com/Dutch-MeshCore/MeshCore/tree/dmc-dev), projet Dutch-MeshCore, sous [licence MIT](https://github.com/Dutch-MeshCore/MeshCore/blob/dmc-dev/license.txt). Les références techniques complémentaires sont conservées dans les sources.

## Composants obtenus pendant la construction

Le ZIP ne contient ni bibliothèque compilée, ni chargeur de démarrage, ni SoftDevice, ni micrologiciel UF2. Les dépendances téléchargées séparément conservent leurs licences respectives. Consultez leurs fichiers de licence et les listes dans les fichiers platformio.ini avant toute utilisation ou redistribution. En particulier, vérifiez les éléments suivants.

- [RadioLib 7.8.1](https://github.com/jgromes/RadioLib/tree/7.8.1), MIT.
- [Cœur Arduino nRF52 utilisé](https://github.com/meshcore-dev/Adafruit_nRF52_Arduino/tree/d541301665b40959682252911e57b11df3ee651a), LGPL 2.1 ou ultérieure pour le cœur, avec avis distincts pour certains composants. Voir notamment les conditions de réédition des liens de la [section 6](https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html#section6).
- [Adafruit nRFCrypto et bibliothèque ARM CryptoCell CC310](https://github.com/adafruit/Adafruit_nRFCrypto/blob/master/src/cortex-m4/license.txt), conditions spécifiques pour le code objet ARM. Respectez également les licences Nordic applicables au matériel et aux composants S140.
- [PlatformIO Core](https://github.com/platformio/platformio-core), les outils de compilation, bibliothèques de capteurs et autres dépendances restent couverts par leurs propres avis.

La licence MIT de ce kit ne vaut pas autorisation de redistribuer un binaire combiné. Cette publication concerne les sources et la construction locale pour le matériel visé. PIM Mesh est un développement indépendant de Seeed Studio et de l’équipe MeshCore.
