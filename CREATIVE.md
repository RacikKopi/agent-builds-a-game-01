# Creative decision — "The agent builds a game from one prompt"

## Subject (from the brief)
A short video about an AI coding agent building a tiny browser game from ONE
prompt while you watch, posted as a video on X. It must show: the prompt, the
agent working, and the finished game running — and end with make.fun's referral
end card from the press pack, with referral code `pthebz3v` typed in its field.

## Why this creative
- Hook in the first frame: the whole prompt on screen, nothing else. A viewer
  who has never used an AI coding agent gets the idea in one second: one
  sentence in, a game out.
- Proof, not a claim: the middle shows the agent actually working (terminal:
  prompt received, `game.html` written, server up) and then the real game
  running — frames rendered by the real `game.html` in a real browser, not a
  mockup. If the game were faked, the video would be off the brief.
- Ending on the game running, then the referral card, exactly as the brief
  orders: game running → call to build on make.fun.
- No voiceover, no music: on-screen text only, so the clip works muted (how
  most X video is watched) and needs no audio tooling.

## Structure (16:9, 1280x720, silent, ~25 s)
1. 0–4 s — THE PROMPT: the one prompt, typed on a dark card.
2. 4–12 s — THE AGENT WORKING: terminal lines appearing as the agent writes
   `game.html` and starts it.
3. 12–22 s — THE GAME RUNNING: real renders of `game.html` (basket catching
   falling stars, dodging rocks, score climbing), autopilot on, seeded so the
   run stays alive.
4. 22–25.5 s — REFERRAL END CARD: the press-pack 16:9 transparent card over
   magenta, code `pthebz3v` typed into its field.

## The game
`game.html` — single file, no dependencies, canvas. Catch falling stars in a
basket; Arrow keys / A,D to move; a star is +10, a rock costs one of 3 lives;
0 lives ends the game; Space restarts. `?t=<seconds>&shot=1` fast-forwards the
deterministic simulation (seeded RNG + autopilot) to that moment and freezes
it, so the video frames are honest renders of the game code.

## Post
- Account: @god_dji (public), video uploaded natively to the post.
- Text carries the required line word for word plus the play code for this
  competition (see X_POST.txt).
- Score: views + 10 × (likes + reposts + quotes + replies); top 50 share $100.
