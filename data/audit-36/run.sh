#!/bin/sh
# Rebuild audit 36's additions from the research files. Run from the repo root on a data.js without them.
set -e
python3 data/audit-36/decide.py
node data/audit-36/layers.js; node data/audit-36/era.js
(cd data/audit-36/research && node ../import.js ../decisions.json ../add-1.json one-shots.json legends-books.json canon-books.json legends-comics.json audio.json games.json lego.json manga.json canon-comics.json what-ifs.json)
