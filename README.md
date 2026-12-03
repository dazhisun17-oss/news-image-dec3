# The World in One Day — Thursday 3 December 2026

A make.fun news-image entry: one image summing up the world news of
Thursday 3 December 2026, as a newspaper front page.

Lead story: Russian strikes kill at least 24 across Ukraine and damage the
German embassy in Kyiv, as the US warns the war risks spreading. Also in
the picture: Warren Buffett dies aged 96; the Pentagon confirms China
tested a space weapon; Kim Jong Un meets Xi Jinping in Beijing; plus the
UAE quitting the Sudan peace group, Iran vowing to break the US blockade,
Nvidia's chief facing the Senate, hackers using AI tools to steal card
records, and the yen breaking 160 to the dollar.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png`. The image is 1024 by 1024 pixels and
under 1 MiB, and every run writes the same bytes.

## License

MIT — see LICENSE.
