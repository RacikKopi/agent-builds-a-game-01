# agent-builds-a-game-01

My AI agent built a tiny browser game from ONE prompt — while I watched.

- **The game:** `game.html` — Star Catcher. Move the basket with Arrow keys
  (or A/D), catch falling stars (+10 each), dodge falling rocks (3 lives),
  Space restarts. One HTML file, no dependencies, works offline.
- **The one prompt:** see `GAME_PROMPT.txt`.
- **The video:** `video.mp4` — the prompt, the agent working, the finished
  game running, ending with make.fun's referral end card (referral code
  `pthebz3v`).
- **The program:** `main.ts` (Node 22, standard library only) validates the
  entry and copies `POST.json` to `/output/POST.json`.
- **The post:** `POST.json` names the X post carrying the video.

Built for the $100 make.fun bounty "The agent builds a game from one prompt":
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
