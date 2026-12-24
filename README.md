# Golden Delta 喜坤记 · Butter Crab Open World

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Laowang-588/makefun-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Laowang-588/makefun-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

One day on a Zhuhai butter-crab farm delta. The 喜坤记 (Xikunji) farm
wakes at 07:00 and the boat sails at sunset — help 坤哥 (Brother Kun)
gather white clams （白蚬）, feed the crab ponds, catch the runaway
golden crab and load the crate before 19:00, in a free-roaming open
world you can cross in any order you like.

Contest entry for make.fun:
https://make.fun/bounty/best-open-world-game-20261224-0000

## The world

Seven discoverable landmarks across one continuous 3600×2600 delta,
split by a river with two plank bridges:

- **Village Market 村口市集** — houses, striped stalls, chickens, Grandma Lin
- **Xikunji HQ 喜坤记总部** — farm office, feed sheds, water tower, the dog
- **Crab Pond Grid 黄油蟹塘** — 3×3 ponds, walkable dikes, bobbing green
  crab cages, ducks and jumping fish
- **Mangrove Flats 红树林滩涂** — mudflats, egrets, scuttling small crabs
- **Golden Beach 金沙滩** — palms and clam beds
- **Lighthouse Hill 灯塔山** — a striped lighthouse with a rotating dusk beam
- **Boat Dock 出海码头** — the blue work boat that sails at sunset

A living day: seven NPCs wander and chat, ducks paddle the ponds,
egrets flush when you run at them, the weather cycles through clear /
breeze / cloudy / rain, and the light runs from dawn gold to dusk
amber to lamplit blue hour.

## How to play

Open `game/index.html` in any modern browser — it is a single offline
file with no external assets, fonts or CDN calls.

Quest chain: talk to 坤哥 → collect 10 white-clam piles → feed the
four marked ponds (2 clams each) → sprint-catch the golden crab with
your net → pick up the packed crate at HQ → load it on the boat
before the 19:00 sunset. Side goals: 18 golden shells, 7 landmarks,
greet every neighbour. Finish (or run out of day) for a graded
settlement screen, then free-roam or start the next day.

## Controls

- **WASD / arrow keys** — move · **Shift** — sprint
- **E / Space** — talk, feed, catch, pick up, load
- **Click / tap** — walk there · **Mouse wheel / + −** — camera zoom
- **Touch** — left virtual joystick + E button
- **P / Esc** — pause · **M** — mute (WebAudio sound effects)

## Build

The game needs no build step. To produce the make.fun entry bundle
(`game/`, `screenshots/`, `dossier.json`) with Node ≥ 22.6:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` uses only the Node standard library plus the vendored
make.fun kit in `vendor/makefun-game.ts`.

## Screenshots

![Crab pond grid — feeding quest](screenshots/1-cover.jpg)
![Village market — clam gathering](screenshots/2-market.jpg)
![Dusk at the dock — loading the boat](screenshots/3-dusk.jpg)

## License

MIT — see [LICENSE](LICENSE). All art is drawn in code with canvas
paths; no commercial game assets are used.
