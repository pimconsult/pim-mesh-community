# PIM Mesh Community 9.3 · Installation and recovery

[Français](../INSTALLATION.md) · [Nederlands](../nl/INSTALLATION.md) · [English](../en/INSTALLATION.md) · [Deutsch](../de/INSTALLATION.md)

[PIM Mesh](https://pimconsult.github.io/pim-mesh-community/en/?lang=en) · [v9.3.0 (release notes in French)](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · [PIM · Drone solutions](https://pimdrone.eu/en/) · [Tests and limitations](GUIDE.md#tests-and-limitations)

**For LILYGO T-Deck or T-Deck Plus with ESP32-S3, 16 MiB flash, 8 MiB PSRAM and SX1262. Check the exact revision. Do not install on Pro or Max.**

**The factory image replaces all 16 MiB of internal flash. It erases your radio identity, contacts, conversations, pairings, settings and previous software. You need your own verified backup to roll back.**

## Prepare your device

On the GitHub v9.3.0 release page, select the PIM Mesh Community ZIP for T-Deck 16 MiB and its SHA-256 checksum. Automatic source archives do not include the firmware. Back up your device before writing.

[PIM-Mesh-Community-9.3-T-Deck-16MB.zip (release notes in French)](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · `PIM-Mesh-Community-9.3-T-Deck-16MB.zip.sha256`

Back up the microSD separately. Keep the flash backup on an encrypted, unshared volume. It contains secrets. Never share it or restore it to another device.

Attach the correct antenna and use a USB data cable with stable power. Close other serial tools. Stop if Secure Boot, flash encryption or write protection is active. Never force a command.

Compare the ZIP SHA-256 to the release .zip.sha256 file. Unzip and verify the raw image with PowerShell or sha256sum on Linux.

```powershell
Get-FileHash -Algorithm SHA256 .\PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
```

SHA-256 · 16 777 216 B

```text
f93a2c965b82719f6f8464a771b639f82177cf0ba7bdcc747cbd1220ce29154b
```

## Back up your T-Deck

[esptool 5](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html) · [verify-flash](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/advanced-commands.html)

Replace PORT with your serial port. Use a new backup filename. Follow the manufacturer’s instructions if programming mode is required.

```text
esptool --chip esp32s3 --port PORT flash-id
esptool --chip esp32s3 --port PORT get-security-info
```

Check for 16 MB flash with no active protections. Stop if unsure.

```text
esptool --chip esp32s3 --port PORT --after no-reset read-flash 0x0 0x1000000 my-tdeck-backup.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 my-tdeck-backup.bin
```

## Write the full image

Only continue after successful backup verification. Stop on any error. From the extracted directory write only the .factory.bin file at 0x0. Never write a ZIP, object or standalone application at this address.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 PIM-Mesh-Community-9.3-T-Deck-16MB.factory.bin
```

Verify all 16 MiB before the first normal boot. Initialisation then modifies storage. Let it finish.

## First start

The name appears in adverts and channel messages. Keep the suggested name or pick a short nickname such as Lynx-27. Avoid full names, addresses and phone numbers. A name does not prove a contact’s identity.

GPS and location sharing are separate settings. Sharing is off by default at first start.

At first setup choose Country / network. Later, open Settings → Radio profile. Browse the pages, select the network your contacts use and confirm. Choosing a language or map does not set the radio profile.

The last step requires a country or network choice. Enable GPS to use Auto GPS.

GPS identifies a geographic area. Several networks may share that area. Before transmitting, compare settings with your local group and check local rules and your hardware band. We have not tested radio links in every country.

USB check at 115200 baud, command PIM6 followed by a newline

```text
PIMPROD 90300
PIMCOMMUNITY T-Deck
```

[Field guide](GUIDE.md)

## Restore your backup

This erases changes since the backup. Use the verified backup of the same device. After reboot check identity, contacts, settings and microSD.

```text
esptool --chip esp32s3 --port PORT --after no-reset write-flash 0x0 my-tdeck-backup.bin
esptool --chip esp32s3 --port PORT verify-flash 0x0 my-tdeck-backup.bin
```

## Licences

Arduino-ESP32 and MicroNMEA are used under the GNU LGPL. The package includes their library sources, relinking objects and licences. Read NOTICES.md before redistribution.
