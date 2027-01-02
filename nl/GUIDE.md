# PIM Mesh Community 9.3 · Veldgids

**[Veldgids openen](https://pimconsult.github.io/pim-mesh-community/nl/guide/?lang=nl)**

[Français](../GUIDE.md) · [Nederlands](../nl/GUIDE.md) · [English](../en/GUIDE.md) · [Deutsch](../de/GUIDE.md)

[PIM Mesh](https://pimconsult.github.io/pim-mesh-community/nl/?lang=nl) · [v9.3.0 (versie-informatie in het Frans)](https://github.com/pimconsult/pim-mesh-community/releases/tag/v9.3.0) · [PIM · Droneoplossingen](https://pimdrone.eu/nl/) · [Tests en beperkingen](#tests-en-beperkingen)

[Installatie en herstel](INSTALLATION.md)

## Eerste start

De naam is zichtbaar in aankondigingen en kanaalberichten. Behoud de voorgestelde naam of kies een korte bijnaam zoals Lynx-27. Vermijd volledige namen, adressen en telefoonnummers. De naam bewijst de identiteit van een contact niet.

![Bijnaam kiezen, LVGL-test 9.1](start91.png)

Gps en het delen van uw positie zijn afzonderlijke instellingen. Delen is bij de eerste start standaard uitgeschakeld.

Kies bij de eerste configuratie Land / netwerk. Open later Instellingen → Radioprofiel. Blader door de pagina’s, kies het netwerk van uw contactpersonen en bevestig. De taal of kaart bepaalt het radioprofiel niet.

Kies bij de laatste stap verplicht een land of netwerk. Schakel gps in voor Auto GPS.

## Landen en MeshCore-netwerken

![Landen en MeshCore-netwerken](radio91.png)

Auto GPS omvat België, Frankrijk, Luxemburg en Nederland. Controleer in Frankrijk ook de profielen Hauts-de-France, Côte d’Opale en Bretagne. Controleer aan de grens, bij een waarschuwing of buiten dit gebied het netwerk handmatig. Kies Duitsland, Zwitserland of Groot-Brittannië handmatig.

Buiten het gebied behoudt Auto GPS het laatste profiel. Na drie positiebepalingen buiten het gebied verschijnt een waarschuwing. Zonder positiebepaling krijg je geen waarschuwing. De waarschuwing blokkeert het zenden niet.

Gps bepaalt een geografisch gebied waarin meerdere netwerken actief kunnen zijn. Vergelijk voor het zenden de instellingen met de lokale groep en controleer de geldende regels en de band van uw toestel. Niet in elk land zijn radioverbindingen getest.

- [België · BEmesh](https://meshcore.radio-actief.be/instellingen/)
- [Nederland · MeshCore Nederland](https://www.meshcore.nl/)
- [Luxemburg · MeshCore Info](https://meshcore-info.eu/nl/country/lu/#settings)
- [Frankrijk · MeshCore Info](https://meshcore-info.eu/nl/country/fr/#settings)
- [Duitsland · MeshCore Info](https://meshcore-info.eu/nl/country/de/#settings)
- [Zwitserland · MeshCore Info](https://meshcore-info.eu/nl/country/ch/#settings)
- [Verenigd Koninkrijk · MeshCore Info](https://meshcore-info.eu/nl/country/gb/#settings)

## Profielen op microSD bijwerken

Download een voorbeeld, plaats profiles.txt in de hoofdmap van de microSD en open Instellingen → Radioprofiel → SD. Controleer het voorgestelde netwerk en bevestig uw keuze. Het bestand voegt toegestane opties toe zonder de firmware te wijzigen.

[Zwitserland](../profiles/CH/profiles.txt) · [Groot-Brittannië](../profiles/GB/profiles.txt)

SD vervangt de opgeslagen extra lijst. Het actieve netwerk verandert pas als u een profiel kiest en bevestigt.

Bewaar het oude bestand voor u het vervangt. Gebruik UTF-8 zonder BOM. Zet na de eerste regel één tot vier verschillende codes uit de lijst, één per regel. Voeg geen sleutel of frequentie toe.

`PIM91,1`

`ch-fr` · `ch-de` · `ch-it` · `gb-est` · `gb-sco` · `gb-eng`

## De route voorbereiden

Controleer de antenne en het radioprofiel. Plaats de microSD, open SD-kaart en daarna SD-zones. Schakel gps in en wacht op een geldige positie om metingen te lokaliseren.

Citeer een bericht in uw antwoord. Combineer favorieten, recente activiteit, gps-afstand en directe ontvangst om een contact te vinden. Archivering op microSD is optioneel.

Veeg van boven naar beneden voor snelkoppelingen. Schermprofielen regelen de weergave en meldingen. Het Bluetooth-logboek helpt bij de koppeling. Bekijk ook de radioanalyse en de batterij.

## Offlinekaarten per land

[Stratenkaart · Zoom 15](https://pimconsult.github.io/pim-mesh-community/nl/t-deck/?lang=nl#streets) · Maak op uw computer een lokale ZIP voor zoomniveau 11 tot 15 of download een heel land als ZIP. Een los PMTiles-bestand werkt niet. Bestanden in /pimmap hebben voorrang op /tiles.

Kies op de T-Deck via wifi Land Z15 voor een gedetailleerde landkaart, Licht Z10 voor een overzicht of Straten Z15 voor een vierkant van 2, 4 of 6 km rond het getoonde middelpunt.

![Land Z15 · Controleer de downloadgrootte en de vrije ruimte. (LVGL 9.3)](size93.png)

![Straten Z15 · Controleer het middelpunt en de breedte voordat u op OK HTTPS tikt. (LVGL 9.2)](streets92.png)

### Lichte regiokaarten · Zoom 4 tot 10

Download een ZIP om de microSD op uw computer voor te bereiden. Deze kaarten bieden regionaal overzicht, zonder routeberekening of stratenplan.

[België](https://pimconsult.github.io/pim-mesh-community/maps/BE.zip) · [Nederland](https://pimconsult.github.io/pim-mesh-community/maps/NL.zip) · [Luxemburg](https://pimconsult.github.io/pim-mesh-community/maps/LU.zip) · [Europees Frankrijk](https://pimconsult.github.io/pim-mesh-community/maps/FR.zip) · [Duitsland](https://pimconsult.github.io/pim-mesh-community/maps/DE.zip) · [Zwitserland](https://pimconsult.github.io/pim-mesh-community/maps/CH.zip) · [Verenigd Koninkrijk](https://pimconsult.github.io/pim-mesh-community/maps/GB.zip)

[Regio’s](https://pimconsult.github.io/pim-mesh-community/nl/t-deck/?lang=nl#atlas) · [Grootte, zoom en SHA-256](https://pimconsult.github.io/pim-mesh-community/maps/manifest.json)

[Made with Natural Earth (EN)](https://www.naturalearthdata.com/) · Plaatsnamen bewerkt op basis van [GeoNames (EN)](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.nl))

Maak een back-up van de kaart, controleer de SHA-256 en pak het ZIP-bestand uit. Kopieer de map tiles naar de hoofdmap van de microSD. Behoud bestaande bestanden tenzij u ze wilt vervangen. Herhaal dit met het nieuwe ZIP-bestand voor een update.

Voor dezelfde tegel gaat /pimmap voor op /tiles. Hebt u het gebied al via wifi gedownload? Maak dan eerst een back-up van /pimmap en werk ook de overeenkomstige bestanden in die map bij. Bewaar uw andere kaarten.

### Een land downloaden via wifi

Sluit de T-Deck aan op de stroom, maak een back-up van de microSD en controleer de beveiligde wifi en de klok. Open Kaart → SD-zones → Land / straat. Kies België, Nederland, Frankrijk, Duitsland, Zwitserland of het Verenigd Koninkrijk (Britannië) en tik op Land Z15 → Grootte. Als wifi opstart, wacht dan op de verbinding en tik opnieuw op Grootte.

De grootte in MB geldt voor de maandelijkse ZIP van Oxed voor zoomniveau 0 tot 15. De T-Deck leest het bestand in delen via HTTPS en bewaart de tegels in /pimmap. Bestaande bestanden in /pimmap en /tiles blijven behouden. De server bundle.tiles.coalition.space ontvangt uw IP-adres en de aanvraag voor het gekozen land.

Controleer de vrije ruimte op de microSD voordat u op Download tikt. De Belgische ZIP van januari 2027 is 1,09 GB groot en bevat 81.220 tegels, waarvan 60.507 op zoomniveau 15. Met clusters van 32 KiB nemen de tegels alleen al 2,73 GB in beslag, zonder de mappen. Houd extra ruimte vrij. De grootte verschilt per maand en per kaart.

Houd dit scherm open en actief. De overdracht stopt als u op Stop tikt, het scherm verlaat of de pincodevergrendeling ingaat. Kies om te hervatten hetzelfde land en daarna Land Z15 → Grootte → Download. Het laatste hervattingspunt geldt alleen voor hetzelfde archief. Als de maandversie verandert, begint het lezen van voren af aan en blijven bestaande tegels voorrang houden.

Oxed biedt geen Land Z15-archief voor Luxemburg. Kies voor een overzicht van een van de zeven landen Licht Z10 → OK HTTPS (zoomniveau 4 tot 10).

Verschijnt « Opnieuw · HTTPS »? Controleer de klok en de wifi. Wacht even en selecteer hetzelfde land, Grootte en Download. De T-Deck weigert onvolledige blokken en antwoorden die niet bij het gevraagde bestand passen.

Bij « Deels » zijn een of meer lokale bestanden onleesbaar. De T-Deck bewaart ze en gaat verder met downloaden. Maak een back-up van de microSD voordat u bestanden herstelt.

### Straten in de buurt downloaden

Gebruik een microSD, beveiligde wifi en de juiste tijd. Open Tools → SD-zones voor uw huidige positie. Voor een andere plaats centreert u de kaart op die plaats en tikt u op SD-zones op de kaart. Open Land / straat → Straten Z15. Controleer de getoonde coördinaten, kies een breedte van 2, 4 of 6 km en tik op OK HTTPS. Als wifi opstart, wacht dan op de verbinding en tik opnieuw op OK HTTPS.

De T-Deck vraagt de ontbrekende tegels op zoomniveau 11 tot 15 op bij Oxed, met een maximum van 180 tegels. Kies een kleiner gebied als u de limiet overschrijdt. Bestaande bestanden blijven behouden. Houd het scherm actief als u een pincode hebt ingesteld. Tik op Stop om te onderbreken. Selecteer hetzelfde gebied opnieuw om verder te gaan.

Kies voor 7 × 5 tegels op alleen het huidige zoomniveau Regio’s en favorieten → Internet → OK HTTPS. Als wifi opstart, wacht dan op de verbinding en tik voor de bevestiging opnieuw op Internet. Op zoomniveau 11 tot 15 gebruikt deze optie standaard Oxed. Alleen de optie Internet geeft voorrang aan een eigen server.

Voor stratenkaarten ontvangt de server van Oxed (tiles.coalition.space) uw IP-adres en de nummers van de opgevraagde tegels. De T-Deck stuurt uw exacte gps-positie niet mee met deze download. De tegelnummers kunnen het bekeken gebied onthullen.

Gebruik voor eigen kaarten PNG-bestanden van 256 × 256 pixels die u offline mag opslaan.

`/tiles/{z}/{x}/{y}.png` → `/tiles/12/2010/1420.png`

De mappen tonen zoomniveaus, zonder dekking van elke plek te garanderen. Controleer vertrek en aankomst op meerdere niveaus. Versleep de kaart en centreer opnieuw voor het hoogste beschikbare detail bij uw positie. Zonder tegels toont de radar bekende repeaters.

## Eén route, twee richtingen

![GPS-rit](trip.png)

Hoort de repeater u even goed als u hem hoort? De twee metingen kunnen sterk verschillen.

Tools → GPS-rit → Vrije rit starten. Gedurende maximaal drie uur staat elke 31 tot 35 seconden een directe oproep naar repeaters gepland. Een bezette radio kan de oproep vertragen. U kunt het scherm vergrendelen.

Heen meet de ontvangst bij de repeater en Terug die bij de T-Deck. Beide waarden geven de signaal-ruisverhouding in dB. Zonder antwoord blijft onduidelijk in welke richting de verbinding uitviel.

Voorbeeld op dezelfde verbinding, −5 dB heen en −9 dB terug. De signaal-ruisverhouding is lager op de terugweg. Deze waarden geven geen afstand of afleverpercentage aan.

Beëindig de rit, bevestig en wacht tot het schrijven op de microSD klaar is. Bij een fout kan het logboek onvolledig zijn. Verwijder gevoelige coördinaten voordat u het deelt.

## Problemen oplossen

De balkjes verdwijnen als de meting veroudert. Dat betekent niet dat alle repeaters buiten bereik zijn. De naam verschijnt als de repeater herkenbaar is.

Test eerst een uitwisseling dichtbij. Zonder gps-positie ontbreken de coördinaten. Noteer bij een Bluetooth-storing het toestel, systeem, de vergrendeling en het logboek. Kalibreer de batterij niet alleen op basis van een USB-meting.

Vermeld versie, stappen en resultaat. Deel geen sleutels, koppelcodes of privégesprekken.

[MeshCore-groepen](https://pimconsult.github.io/pim-mesh-community/nl/?lang=nl#community) · [Een softwarefout melden op GitHub](https://github.com/pimconsult/pim-mesh-community/issues)

## Tests en beperkingen

Op de T-Deck Plus is versie 9.3 tweemaal gestart na een update van de tweede partitie. De eerste partitie met 9.2 en de interne gegevens bleven behouden. De microSD-kaart, radio-ontvangstmodus en Bluetooth-aankondigingen werden bij beide starts gecontroleerd. De tests van de downloadinterface gebruikten een simulator.

Een volledige download via wifi naar een echte microSD-kaart en het offline lezen na een herstart moeten nog op het toestel worden getest. Dat geldt ook voor de installatie van 9.3 na volledig wissen. De fabrieksimage overschrijft het hele flashgeheugen. Maak eerst een back-up.

De bediening via het aanraakscherm bij de eerste start en langdurig gebruik van Bluetooth vragen nog praktijktests. Het bereik en de nauwkeurigheid van de batterijmeter zijn niet gecertificeerd.
