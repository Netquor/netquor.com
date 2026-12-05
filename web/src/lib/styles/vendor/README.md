# Vendored, trimmed Bootstrap and Bootstrap Icons

The site no longer depends on the `bootstrap` or `bootstrap-icons` npm packages. These files are what the site used of them (both MIT, copyright The Bootstrap Authors):

- `bootstrap-subset.css`: Bootstrap 5.3.3 reduced by PurgeCSS to the rules for the classes and attributes found in `src/` (232 KB to 38 KB, 31 KB to 8 KB gzip).
- `bootstrap-icons-subset.css` and `bootstrap-icons-subset.woff2`: Bootstrap Icons 1.11.3 reduced to the icons the pages name (165 names; the font file went from 130 KB to 18 KB). The names are found by looking for every icon name as a word in `src/`, because some pages pass a bare name such as `router` and build the class at run time.

To add an icon or a Bootstrap class that is not in the subset, install the two packages in a scratch folder, run PurgeCSS (`purgecss --css <file> --content "src/**/*.svelte" "src/**/*.ts" src/app.html`) and `pyftsubset` (fonttools, with `--unicodes` from the icon's `content` in the original CSS) and replace the files here. Or write the few rules you need in `../after-baseline.css`.
