# PIM Mesh offline atlas 1.0.0

This release adds regional orientation maps for continental European Belgium, the Netherlands, Luxembourg, Germany and Switzerland, metropolitan France including Corsica, and the United Kingdom including Northern Ireland. Roads and town names are selective. Not for street navigation or safety-critical routing.

## Sources and attribution

Made with [Natural Earth](https://www.naturalearthdata.com/), public domain under its [terms](https://www.naturalearthdata.com/about/terms-of-use/). The 1:10m layers cover countries, subdivisions, roads, lakes and rivers. [GeoNames](https://www.geonames.org/) cities5000, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), filtered, projected and labelled by PIM. Retain the attribution when sharing maps. See CREDITS.txt. No online map tile service is used.

## Rebuilding independently of the firmware

Use a new empty directory containing render.py, package.py, indexer.py, verify.py, requirements.txt and this README. Tested with Python 3.12 on Linux with DejaVu Sans and DejaVu Sans Bold from fonts-dejavu-core. Use a virtual environment.

```sh
python3 -m pip install -r requirements.txt
python3 render.py
python3 package.py
python3 indexer.py
python3 verify.py
```

The renderer downloads vector archives into data/ if missing. The upstream GeoNames dump changes regularly. Reuse an archived data/ folder matching manifest.json source hashes to reproduce a particular edition. Compare the source hashes before publishing an update and increment the atlas version in render.py and package.py. Each country contains every XYZ tile intersecting its Natural Earth boundary at zooms 4–10. Regional archives use the same PNG bytes, and adjacent regions may share tiles. Luxembourg is offered as a single national download. Country shapes are generalized, and adjacent coastal water is not guaranteed.

Deploy the contents of tiles/ to pimmap/ and atlas/ to maps/ on the website. Preserve any device-specific indexes and regenerate them from the new national ZIP files if used. Verify with `python3 verify.py site/pimmap site/maps` from the build directory. ZIP names use the ISO country code with optional regional slug. For SD use, merge the extracted tiles/ folder at card root after backup. Existing /pimmap tiles take precedence.
