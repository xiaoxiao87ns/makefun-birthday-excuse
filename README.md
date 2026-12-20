# The Funniest One-Line Excuse for Forgetting a Birthday

[![make.fun bounty](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![make.fun rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/xiaoxiao87ns/makefun-birthday-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![make.fun reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/xiaoxiao87ns/makefun-birthday-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)

> I remembered all week, sent your birthday text to my landlord Dave, and now he expects a cake every year on your birthday.

The gag escalates in three stages: the speaker did remember, the birthday
wish went to the wrong person, and that one mistake has become a permanent
yearly cake obligation for landlord Dave — falling, of course, on the
birthday that was missed. Twelve candidate lines were drafted and scored
against the judging criteria in [docs/candidates.md](docs/candidates.md).

## Run

Requires Node.js 22 or newer (TypeScript runs directly, no build step).

```sh
node main.ts
```

This writes the one-line excuse (122 characters, UTF-8) to
`output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to write it elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/birthday-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
