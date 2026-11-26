# The World in One Page — 26 November 2026

[![make.fun](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/dian566/news-image-20261126-c/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/dian566/news-image-20261126-c/reward.svg)](https://make.fun/bounty/news-image-20261126)

Entry for the make.fun bounty **"Sum up 26 November's world news in one image"**
([news-image-20261126](https://make.fun/bounty/news-image-20261126)).

## The image

A newspaper front page for **Thursday 26 November 2026**. Its headline story is
the day's most historic event: **Pakistan reaches orbit.**

On 25 November 2026, the Shenzhou-24 spacecraft launched from Jiuquan on a
Long March-2F rocket at 08:18 Beijing time and docked with China's Tiangong
space station at 11:56, about three and a half hours later. Aboard were
commander Tang Hongbo, flight engineer Wu Yi, and payload specialist
**Muhammad Zeeshan Ali** — the first Pakistani ever to reach orbit and the
first foreign astronaut ever to fly on a Chinese crewed mission and visit
Tiangong. He stays about a week, running biotechnology experiments from
Pakistani universities, before returning aboard Shenzhou-23.

The front page shows the dawn launch over the desert, Tiangong and Shenzhou-24
above the curve of the Earth, and the astronaut waving in a white spacesuit
with Pakistan and China flag patches — the date, the headline
"PAKISTAN REACHES ORBIT", and the docking time all printed on the page, so the
day's news reads from the image alone.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png` and checks the written file is non-empty and under the
1 MiB gate. No network, deterministic output — both runs write the same
bytes. `entry.png` is a JPEG (1024 × 1024, 324,862 bytes) under the `.png`
name, as the bounty rules allow.

## Facts, verified before drawing

- Launch: Shenzhou-24 lifted off from Jiuquan on a Long March-2F rocket at
  08:18 Beijing time, 25 November 2026.
- Docking: Tiangong, 11:56 Beijing time the same day, ~3.5 hours after launch.
- Crew: commander Tang Hongbo, flight engineer Wu Yi, payload specialist
  Muhammad Zeeshan Ali (Pakistan).
- Firsts: first Pakistani in orbit; first foreign astronaut on a Chinese
  crewed mission and first foreign visitor to Tiangong.
- Stay: about a week aboard Tiangong, then return aboard Shenzhou-23.

## License

MIT — see [LICENSE](LICENSE).
