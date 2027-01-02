# PIM Mesh Community 9.3 · Field guide

**[Open the field guide](https://pimconsult.github.io/pim-mesh-community/en/guide/?lang=en)**

[Français](../GUIDE.md) · [Nederlands](../nl/GUIDE.md) · [English](../en/GUIDE.md) · [Deutsch](../de/GUIDE.md)

[PIM Mesh](https://pimconsult.github.io/pim-mesh-community/en/?lang=en) · [v9.3.0 (release notes in French)](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · [PIM · Drone solutions](https://pimdrone.eu/en/) · [Tests and limitations](#tests-and-limitations)

[Installation and recovery](INSTALLATION.md)

## First start

The name appears in adverts and channel messages. Keep the suggested name or pick a short nickname such as Lynx-27. Avoid full names, addresses and phone numbers. A name does not prove a contact’s identity.

![Nickname selection, LVGL test bench 9.1](start91.png)

GPS and location sharing are separate settings. Sharing is off by default at first start.

At first setup choose Country / network. Later, open Settings → Radio preset. Browse the pages, select the network your contacts use and confirm. Choosing a language or map does not set the radio profile.

The last step requires a country or network choice. Enable GPS to use Auto GPS.

## Countries and MeshCore networks

![Countries and MeshCore networks](radio91.png)

Auto GPS covers Belgium, France, Luxembourg and the Netherlands. In France, also check the Hauts-de-France, Côte d’Opale and Brittany profiles. Near a border, on a warning or outside these areas, check the network manually. Select Germany, Switzerland or Great Britain manually.

Outside the covered area, Auto GPS keeps the last profile and warns after three out-of-area fixes. Without a fix there is no warning. The warning does not prevent transmission.

GPS identifies a geographic area. Several networks may share that area. Before transmitting, compare settings with your local group and check local rules and your hardware band. We have not tested radio links in every country.

- [United Kingdom · MeshCore Info](https://meshcore-info.eu/en/country/gb/#settings)
- [Belgium · MeshCore Info](https://meshcore-info.eu/en/country/be/#settings)
- [Netherlands · MeshCore Info](https://meshcore-info.eu/en/country/nl/#settings)
- [Luxembourg · MeshCore Info](https://meshcore-info.eu/en/country/lu/#settings)
- [France · MeshCore Info](https://meshcore-info.eu/en/country/fr/#settings)
- [Germany · MeshCore Info](https://meshcore-info.eu/en/country/de/#settings)
- [Switzerland · MeshCore Info](https://meshcore-info.eu/en/country/ch/#settings)

## Update profiles on microSD

Download a sample, put profiles.txt at the root of the microSD card, then open Settings → Radio preset → SD. Check the proposed network and confirm your choice. The file adds permitted choices without changing the firmware.

[Switzerland](../profiles/CH/profiles.txt) · [Great Britain](../profiles/GB/profiles.txt)

SD replaces the saved extra list. The active network changes only after you select and confirm a profile.

Back up the old file before replacing it. Use UTF-8 without a BOM. After the first line, enter one to four distinct codes from the list, one per line. Do not add a key or frequency.

`PIM91,1`

`ch-fr` · `ch-de` · `ch-it` · `gb-est` · `gb-sco` · `gb-eng`

## Plan your walk

Check your antenna and radio profile. Insert your microSD card and open SD card, then SD areas. Turn GPS on and wait for a valid fix to locate your readings.

Quote a message in your reply. Combine favourites, recent activity, GPS distance and direct receptions to find a contact. You can optionally archive conversations on microSD.

Swipe down from the top for shortcuts. Display profiles adjust the screen and alerts. Use the Bluetooth log to check pairing, or open radio analysis and battery diagnostics.

## Offline maps by country

[Street maps · Zoom 15](https://pimconsult.github.io/pim-mesh-community/en/t-deck/?lang=en#streets) · On a computer, prepare a local ZIP for zoom levels 11 to 15 or download an entire country as a ZIP. A standalone PMTiles file will not work. Files in /pimmap take priority over /tiles.

Over Wi-Fi on the T-Deck, select Country Z15 for a detailed country map, Light Z10 for an overview or Streets Z15 for a 2, 4 or 6 km square around the displayed centre.

![Country Z15 · Check the download size and free space first. (LVGL 9.3)](size93.png)

![Streets Z15 · Check the centre and width before tapping OK HTTPS. (LVGL 9.2)](streets92.png)

### Lightweight regional maps · Zoom 4 to 10

Download a ZIP to prepare your microSD card on a computer. These regional overview maps do not include routing or street-level detail.

[Belgium](https://pimconsult.github.io/pim-mesh-community/maps/BE.zip) · [Netherlands](https://pimconsult.github.io/pim-mesh-community/maps/NL.zip) · [Luxembourg](https://pimconsult.github.io/pim-mesh-community/maps/LU.zip) · [Metropolitan France](https://pimconsult.github.io/pim-mesh-community/maps/FR.zip) · [Germany](https://pimconsult.github.io/pim-mesh-community/maps/DE.zip) · [Switzerland](https://pimconsult.github.io/pim-mesh-community/maps/CH.zip) · [United Kingdom](https://pimconsult.github.io/pim-mesh-community/maps/GB.zip)

[Regions](https://pimconsult.github.io/pim-mesh-community/en/t-deck/?lang=en#atlas) · [Sizes, zoom levels and SHA-256](https://pimconsult.github.io/pim-mesh-community/maps/manifest.json)

[Made with Natural Earth](https://www.naturalearthdata.com/) · Town data adapted from [GeoNames](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en))

Back up the card, check the SHA-256 and unzip the archive. Copy the tiles folder to the root of the microSD card. Keep existing files unless you intend to replace them. Repeat with a new ZIP to update an atlas.

For the same tile, /pimmap takes precedence over /tiles. If you have downloaded the area over Wi-Fi, back up /pimmap and update the matching files there too. Keep unrelated maps intact.

### Download a country over Wi-Fi

Connect the T-Deck to power, back up your microSD card and check your password-protected Wi-Fi and clock. Open Map → SD areas → Maps / streets. Select Belgium, the Netherlands, France, Germany, Switzerland or the United Kingdom (Great Britain), then Country Z15 → Check size. If Wi-Fi is starting, wait for the connection and tap Check size again.

The size in MB is the size of the monthly Oxed ZIP for zoom levels 0 to 15. The T-Deck reads it in chunks over HTTPS and saves tiles in /pimmap. It keeps existing files in /pimmap and /tiles. The server at bundle.tiles.coalition.space receives your IP address and the request for the selected country.

Check the free space on the microSD card before tapping Download. The January 2027 Belgium ZIP is 1.09 GB and contains 81,220 tiles, including 60,507 at zoom 15. With 32 KiB allocation units, the tiles alone take 2.73 GB, excluding folders. Allow extra space. Sizes vary by month and card.

Keep this screen open and awake. Tapping Stop, leaving the page or triggering the PIN lock interrupts the transfer. To resume, select the same country, then Country Z15 → Check size → Download. The last checkpoint only applies to the same archive. If the monthly version changes, reading restarts from the beginning and existing tiles keep priority.

Oxed does not provide a Country Z15 archive for Luxembourg. For an overview of any of the seven countries, select Light Z10 → OK HTTPS (zoom levels 4 to 10).

If “Retry · HTTPS” appears, check the clock and Wi-Fi. Wait a moment, then select the same country, Check size and Download. The T-Deck rejects incomplete blocks and responses that do not match the requested file.

“Partial” means one or more local files could not be read. The T-Deck keeps them and continues downloading. Back up the microSD before repairing any files.

### Download nearby streets

Use a microSD card, password-protected Wi-Fi and the correct time. For your current position, open Tools → SD areas. For a different location, centre the map there and tap SD areas directly on the map. Open Maps / streets → Streets Z15. Check the displayed coordinates, choose a width of 2, 4 or 6 km and tap OK HTTPS. If Wi-Fi is starting, wait for the connection and tap OK HTTPS again.

The T-Deck requests missing tiles at zoom levels 11 to 15 from Oxed, up to 180 tiles. If the area exceeds the limit, select a smaller one. Existing files are kept. If you have set a PIN, keep the screen awake. Tap Stop to interrupt the download. Select the same area again to resume.

For a 7 × 5 tile area at the current zoom only, open Regions and favorites → Internet → OK HTTPS. If Wi-Fi is starting, wait for the connection and tap Internet again before confirming. At zoom levels 11 to 15, this option uses Oxed by default. Only the Internet option gives priority to a custom server.

For street maps, the Oxed server (tiles.coalition.space) receives your IP address and the requested tile IDs. The T-Deck does not send your precise GPS position for this download. The tile IDs can reveal the area you are viewing.

For custom maps use 256 × 256 PNG tiles licensed for offline storage.

`/tiles/{z}/{x}/{y}.png` → `/tiles/12/2010/1420.png`

Folders show zoom levels but cannot guarantee local coverage. Check your start and end points at several levels. Drag the map and tap Recenter for the best available detail at your position. The radar can locate known repeaters without tiles.

## One walk, both directions

![GPS trip](trip.png)

Can the repeater hear you as well as you can hear it? The readings can be very different.

Tools → GPS trip → Start free trip. Direct calls to repeaters are scheduled every 31 to 35 seconds for up to three hours. A busy radio can delay a call. You can lock the screen.

Outbound measures reception at the repeater. Return measures reception at the T-Deck. Both show signal-to-noise ratio in dB. A missing reply does not tell you which direction failed.

For example, −5 dB outbound and −9 dB return on the same link indicate a lower signal-to-noise ratio on the return path. These readings do not measure distance or delivery rate.

End the trip, confirm and wait for the microSD write to finish. A write error may leave the log incomplete. Remove sensitive coordinates before sharing it.

## Troubleshooting

Bars fade as the reading ages. Missing bars do not mean every repeater is out of range. A name appears when the repeater can be identified.

Test a nearby exchange first. Without a GPS fix, readings lack coordinates. For Bluetooth drops, note the phone, system, lock state and log. Do not calibrate the battery from a USB reading alone.

Include the version, steps and result. Never share keys, pairing codes or private conversations.

[MeshCore groups](https://pimconsult.github.io/pim-mesh-community/en/?lang=en#community) · [Report a software bug on GitHub](https://github.com/pimconsult/pim-mesh-community/issues)

## Tests and limitations

After updating the second partition, the T-Deck Plus booted version 9.3 twice. The first partition with 9.2 and the internal data were preserved. Both checks confirmed microSD detection, radio listening mode and Bluetooth advertising. The download interface was tested in a simulator.

A complete Wi-Fi download to a physical microSD card and offline use after a restart still need testing on the device. Installation of 9.3 after a full erase has not been tested on the device either. The factory image overwrites all flash memory. Back up your data first.

Touch input during initial setup and prolonged Bluetooth sessions still need field testing. Neither radio range nor battery gauge accuracy has been certified.
