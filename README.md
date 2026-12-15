# Connor Greenwell’s website

Use Hugo 0.172.3 to match the version pinned in [the Pages workflow](.github/workflows/hugo.yml).

Run `hugo server` to preview the site at <http://localhost:1313/>.
Run `hugo --environment production --minify` to reproduce the production build.
Hugo writes the generated site to `public/`, which Git ignores.

## Articles

Run `hugo server -D` to include drafts at <http://localhost:1313/articles/>.
On wide screens, individual articles use a 40em text column, a 2rem gutter and a
14rem right margin. The site header, footer and list pages stay centered.
The title and optional italic `subtitle` align with the text column. The date,
optional `location` and Hugo’s estimated reading time appear in the right margin
on wide screens and below the title and subtitle on smaller screens.
Markdown tables span both columns and stack into labeled rows on small screens.

### Figures

Use the `figure` shortcode on its own line, with a blank line before and after the block.
The `caption` and `size` parameters are optional.

| Size | Image placement | Caption placement |
| --- | --- | --- |
| `standard` (default) | Text column | Right margin |
| `margin` | Right margin alongside the following paragraph | Below the image |
| `wide` | Both columns | Below the image, aligned with the text |

```markdown
{{< figure size="wide" caption="Each roof shifts one pixel to the right." >}}
![Three roof widths with the same number of changed pixels](roof-widths.svg)
{{< /figure >}}
```

The older `wide=true` option still works. On narrower screens, margin figures
appear centered in the text and all captions move below their images.

### Notes

Place notes inline after the text they explain. Use `sidenote` for a numbered reference
or `marginnote` for an unnumbered aside. Both accept inline Markdown.

```markdown
Twelve pixels changed.{{< sidenote >}}Six were inside the roof and six outside.{{< /sidenote >}}

Line up the two images.{{< marginnote >}}This is called *image registration*.{{< /marginnote >}}
```

Notes appear in the right margin on wide screens. On smaller screens, tap the number
or ⊕ to open a note, or focus the marker and press Space. Standard Markdown footnotes
still appear at the end of the article.
