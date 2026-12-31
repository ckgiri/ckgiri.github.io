# ckgiri.github.io

The front page of [ckgiri.github.io](https://ckgiri.github.io/): free browser tools and plain-English guides by CK Giri.

To add a tool, a guide or a project, add a line to the lists in `build.mjs`, change the `UPDATED` date, and run:

```sh
node build.mjs
```

This writes `index.html`, `sitemap.xml` and `robots.txt`. GitHub Pages serves them from the `main` branch.
