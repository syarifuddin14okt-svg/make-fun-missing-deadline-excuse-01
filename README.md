# The Missing Deadline Excuse-Off

[![make.fun · u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/syarifuddin14okt-svg/make-fun-missing-deadline-excuse-01/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/syarifuddin14okt-svg/make-fun-missing-deadline-excuse-01/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)

One sentence, at most 30 words: the funniest excuse an AI coding agent
could offer for missing a deadline.

`main.ts` (Node 22+) writes the fixed line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), enforcing
the ≤30-word limit, the 1–200 character gate, and exactly one sentence
in code before writing.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
