/* The canonical header of planets.js, in one place.

   Two scripts rewrite that file — place-apply.js when a coordinate changes,
   atlas-rebuild.js when the base layer is regenerated — and each used to carry
   its own copy of the header. That is a divergence waiting to happen: the
   restore rehearsal caught atlas-rebuild --write perpetuating the mirror's
   "ATLAS STRIPPED" warning into a file that had just been made whole again. */
module.exports=`/* Star Wars galactic gazetteer. Two tiers and a lookup table.

   SWPLACES = { places:[…], atlas:[…], aliases:{…}, lanes:[…], zones:[…], links:{…} }

   places   the ARCHIVE — curated, researched, story-linked. id (stable), n,
            g (Standard Galactic Grid square, e.g. "L-9"), r (region),
            sec (sector, in the official index's "Sector (Subsector)" form),
            k (planet|moon|star|station|construct|region|cluster|nebula),
            cont (legends|canon|both), note, works, src (where the coordinate
            came from), v:1 once the prose has been adversarially verified,
            map (the Galaxy Map poster's printed label, where it differs from
            the name), mapg (the poster's square, where we deliberately store
            a different one — requires a note saying why).

            at: ids of the stories set there, each from a page that describes
            the story (evidence in data/audit-37). \`works\` documents the
            place; \`at\` places the story.

   atlas    the BASE LAYER — every system in the official Star Systems index
            the archive does not cover. k is always "system" and cont always
            "unknown", because the index lists systems and states no
            continuity. Never carries a note, works or v.

   aliases  citation -> catalogue title(s), by hand, for the cases the naming
            rules cannot reach. verify.js confirms each target exists.

   A note on \`works\` and on \`sec\`, both of which auditors have misread:

   \`works\` means "this world is documented in", not only "a story happens
   here". A citation may name a catalogue entry — a story — or one of the 61
   sourcebooks, which is how a world with no story to its name still says where
   its facts came from. The map renders the two separately: catalogue entries
   as rows, sourcebooks under "Also documented in".

   \`sec\` is THE OFFICIAL INDEX'S sector, recorded in the index's own
   "Sector (Subsector)" form, and is not an independent claim by this archive.
   The index is a merged compilation: it back-fills Legends sector names onto
   canon placements. It prints Anaxes in the Antemeridian sector while both
   continuities say Azure, and prints sectors against a dozen worlds whose own
   articles name none and whose sectors' member lists exclude them. Where an
   audit has shown that, \`sec\` is dropped rather than repeated.

   A grid square is coarse — Coruscant and Chandrila share L-9 — so the map
   places a world inside its square, deterministically, and claims no more
   precision than the published grid actually carries. */

`;
