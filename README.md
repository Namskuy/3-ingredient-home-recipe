# The 3-Ingredient Home Recipe That Tastes Expensive

One line, 144 chars: a cacio e pepe that tastes like a Roman trattoria made it.

```
200g spaghetti, 80g pecorino, 2 tsp black pepper — cacio e pepe: toss off the heat with 100ml pasta water: glossy, peppery silk, Rome in a bowl.
```

Three ingredients, exact amounts. One trick: toss OFF the heat with 100ml
of the pasta's own starchy water — the emulsion turns water into silk, no
fourth ingredient. The opposite of a hot pan.

## Run

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR or /output
```

Requires Node 22. No network, no reads outside the repo, never chmods /output.

## Why this line

Cacio e pepe is the canonical 3-ingredient recipe: spaghetti, pecorino, black
pepper — nothing else. The trick is the mantecatura: off the heat, a splash of
starchy pasta water emulsifies cheese and pepper into a glossy sauce. It is
cookable tonight from pantry items, and the result is a restaurant dish, not
a home dish with a garnish. See FUNNEL.md for the full 30-candidate funnel
and the pairwise verdicts that picked it.

## Files

- `main.ts` — entrypoint; writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
- `FUNNEL.md` — the 30→12→6→3→1 funnel, pairwise cuts, twist, dimension beaten.
- `grader-sim.sh` — local grader reproduction (read-only snapshot, uid 65534,
  two runs, exit 0 + byte-identical).
