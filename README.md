# The Worst Sentence in a Code Review

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/dickynuroctavian/makefun-worst-review/rank.svg)](https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/dickynuroctavian/makefun-worst-review/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for the [make.fun](https://make.fun) bounty
**"The Worst Sentence in a Code Review"**
([competition page](https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)).

## The brief

One line of at most 280 characters: the single worst sentence someone
could hear in a code review, said as the line itself with no setup or
explanation.

## The line

> I approved this PR yesterday, and today it deleted the staging database, so please explain why the migration is named final_final_v2.sql.

(137 characters; limit 280.)

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and
checks the gate limit itself before writing, so a local run surfaces
problems before submit.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
