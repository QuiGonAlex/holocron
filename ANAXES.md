# The Anaxes continuity split — a decision for Alex, not the archive

Open since audit-22. The facts, all verified in-file and against the sources
the record cites:

**What the sources say.** Legends (The Essential Atlas) places Anaxes in the
**Core Worlds, Azure sector, L-9** — the fleet fortress "Defender of the
Core", a short jump from Coruscant. Canon's official Star Systems index
(post-2022, the project's primary coordinate authority) places it at
**R-7, Outer Rim**, and the DK poster prints it there too. The index gives
its sector as Antemeridian, which the earlier sector audit showed contradicts
both continuities' own material (both say Azure), so the record already
carries Azure and drops the index's sector claim.

**What the record does today.** One `cont:"both"` record at the canon
coordinate R-7/Outer Rim, with a note recording that Legends read L-9/Core.
Consequence: the **Legends map paints Anaxes somewhere no Legends source ever
put it.** The works field mixes editions: The Clone Wars S7 (canon) and The
Essential Atlas (Legends).

**Option A — keep the single record** (status quo). One dot, canon
placement, note carries the disagreement. Cheapest; but the Legends map is
knowingly wrong at one coordinate, which is exactly the kind of quiet
inaccuracy the project exists to avoid.

**Option B — split into two records.** `anaxes` cont:canon at R-7/Outer Rim
citing The Clone Wars S7; `anaxes-legends` cont:legends at L-9/Core
Worlds/Azure citing The Essential Atlas. Each edition's map then draws what
its own sources chart. Costs: verify.js's "no duplicate place names" check
keys on name alone and must move to (name, cont) or the Legends record needs
a distinguished display name; the near-duplicate guard fires across squares
only, so L-9 vs R-7 is safe; linkcheck citations split cleanly by edition.

**Option C — split the coordinate, not the record.** Teach the renderer a
per-edition grid override (like `mapg` but keyed by edition) so one record
draws at L-9 in Legends and R-7 in canon. Smallest data change, but it adds
schema the other 619 records never use, and a one-record feature is a trap
for every future restore.

The archive's own precedent leans B: "Continuity is a constraint, not
decoration," and the dual-name worlds (Korriban/Moraband, Rakata Prime
(Lehon)) already accept per-edition identity. But the note in AUDIT history
says deliberate past decisions are not undone without flagging — so this
stays open until Alex picks.
