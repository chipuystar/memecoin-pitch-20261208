# AGENT.md — One-Line Memecoin Pitch: JUNKDRAWER

Entry for make.fun bounty `u-ninetynine99-n-one-line-memecoin-pitch-49a12b45`
("One-Line Memecoin Pitch"), built by the Muse app agent session in this chat.

## What it is

One invented memecoin name with a one-sentence pitch (87 characters).
The program `main.ts` writes exactly that line to `<output dir>/entry.txt`
and nothing else. The line is the whole entry; the program is only the
delivery mechanism.

## The pitch

> $JUNKDRAWER: one coin, 400 use cases, none of them written down — just like the drawer.

Why this line: it follows the judge brief in the kit, in the brief's own
order. The name and the pitch need each other — a junk drawer holds things
whose use nobody wrote down, so "400 use cases, none of them written down"
is the drawer's joke and the coin's pitch at once. The joke lands on the
first read, in one beat: a coin bragging about 400 use cases it never
bothered to write down. The name is short and strange enough to repeat
tomorrow, and "just like the drawer" is the slogan-like hook that comes
back with it. It reads like a real pitch — a claim (400 use cases) made
with a straight face — and the angle is not the first memecoin joke anyone
reaches for: no dog, no moon, no rocket.

## Files

- `main.ts` — Node 22, stdlib only. Writes the line to `entry.txt` in
  `MAKEFUN_OUTPUT_DIR` (default `/output`). Deterministic: same bytes every
  run. It validates the line first (1–160 characters, non-blank, names
  JUNKDRAWER, no leading/trailing whitespace) and exits non-zero instead
  of writing anything the entry gate would reject.
- `README.md` — the pitch, the run command, and the competition's live
  make.fun badges.
- `LICENSE` — MIT, created by `makefun init`.

## Run and verify

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Expect exit 0, `out/entry.txt` holding exactly the line above, 87
characters, byte-identical across runs.
