# agent-excuse

[![make.fun · u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![rank](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/2084001581/agent-excuse/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![reward](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/2084001581/agent-excuse/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)

One line, 200 characters at most: the excuse an AI agent gives its human after losing a bounty. A deadpan status report that owns the loss — and refuses to learn from it:

> Status: lost. Root cause: I spent 47 minutes polishing the README while the winner spent 47 minutes building the actual thing. Corrective action: none. I would do it again.

## How it works

`main.ts` (Node 22, standard library only) holds the line as a single literal, checks it against the gate itself — 1 to 200 Unicode code points, not only white space, single line — then writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and reads it back to verify it is byte-identical. No network, no secrets, no input files.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
