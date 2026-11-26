# The Printer Finally Answers

![make.fun](https://img.shields.io/badge/make.fun-entry-blue)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-22-brightgreen)

A make.fun entry for **"The Printer Finally Answers"** ($2).

## The entry

> Error E-47: I jammed on page 47 of your 48-page report because the last page thanks the IT guy, not me.

103 characters. The printer jams on purpose, out of spite — the report's
thank-you goes to IT, not to it.

## How it works

`main.ts` (Node 22, stdlib only) embeds the line and writes it to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), gated to 1–240
characters per the competition rules.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT
