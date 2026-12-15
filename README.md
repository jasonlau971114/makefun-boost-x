# Two replies to @makefunai

[![Competition](https://make.fun/badge/boost-x-daily-20261215-2000.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261215-2000/Evil-DrPork/boost-x-daily-20261215-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261215-2000/Evil-DrPork/boost-x-daily-20261215-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000)

[POSTS.json](POSTS.json) lists the two replies in this entry for the
[December 15 make.fun X competition](https://make.fun/bounty/boost-x-daily-20261215-2000).

1. [Reply at 20:23 UTC](https://x.com/JasonLauwi/status/2132934567485137259)
2. [Reply at 20:21 UTC](https://x.com/JasonLauwi/status/2132934082497847649)

## Check the manifest

Run with Node.js 22.18 or later from the repository root in PowerShell.

```powershell
$env:MAKEFUN_BOT_DIR = "."
$env:MAKEFUN_OUTPUT_DIR = "out"
node main.ts
```

The program checks the URL format, account, number of posts and unique IDs
before copying the original bytes to `out/POSTS.json`. The competition reads
the committed manifest and checks the posts directly on X.
