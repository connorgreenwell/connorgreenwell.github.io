# Connor Greenwell’s website

Use Hugo 0.172.3 to match the version pinned in [the Pages workflow](.github/workflows/hugo.yml).

Run `hugo server` to preview the site at <http://localhost:1313/>.
Run `hugo --environment production --minify` to reproduce the production build.
Hugo writes the generated site to `public/`, which Git ignores.

## Articles

Run `hugo server -D` to include drafts at <http://localhost:1313/articles/>.
The article list groups entries by year, newest first. Each link shows the
title and optional italic `subtitle`. The year sits to the left of the entries
and moves above them below 560px.

Add publications to [data/papers.yaml](data/papers.yaml) with a `title`,
`date` (or just `year`) and `venue`. Use `subtitle` for a custom description
such as a dissertation or dataset label. Publications have no local page.

An optional `pdf` URL adds a PDF icon below the venue. To add the BibTeX icon,
paste the original BibTeX entry into a `bibtex: |-` block, indenting each
line by four spaces. The two controls work independently.

On wide screens, individual articles use a 40em text column, a 2rem gutter and a
14rem right margin. The site header, footer and list pages stay centered.
The title and optional italic `subtitle` align with the text column. The date,
optional `location` and Hugo’s estimated reading time appear in the right margin
on wide screens and below the title and subtitle on smaller screens.

### Table of contents

Place `{{< toc >}}` on its own line wherever you want the table of contents.
It links to the article’s `##` and `###` headings. To keep it out of Hugo’s
summary, place it after the summary break.

```markdown
<!--more-->

{{< toc >}}

## A roof on a grid
```

The list starts expanded on wide screens and collapsed on smaller screens.
It is omitted from print.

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

For a phone-specific version, add `mobile="roof-widths-mobile.svg"` to the
opening shortcode. Below 560px, the browser uses that image with the same
caption and alt text. Keep the subject and information equivalent.

Tap or click a single unlinked image to enlarge it, or focus it and press Enter.
Use **Zoom in** or **Fit image** to change scale. Pan by scrolling, swiping or
using the arrow keys with the image region focused. Press Escape or **Close**
to return. Images remain visible without JavaScript.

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

### Tables

Plain Markdown tables span both columns. To number a table and place its caption
in the margin, add an attribute line immediately below the last row. Include
`.wide` inside the braces to span both columns with the caption underneath.
Below 560px, rows stack into label and value pairs using the column headings.

```markdown
| Roof width | Changed pixels |
| ---------: | -------------: |
|       4 px |             12 |
|       8 px |             12 |
{#roof-area caption="Both roofs are six pixels tall."}
```

Use `[the table](#roof-area)` to link to this example. IDs are optional.

### Equations

Hugo renders LaTeX to MathML during the build. No scripts or front matter are
required. Use `\(2/h\)` inline, including in notes. For display math, surround
the expression with `$$` or `\[` and `\]` on separate lines.

```markdown
$$
\frac{2h}{wh} = \frac{2}{w}
$$
{#eq-change}
```

An ID gives the equation a number and a link target. Omit the attribute line
for an unnumbered equation. Link by ID with `[the equation](#eq-change)`.

### Code and printing

Use fenced code blocks with a language name such as `python`. Long lines scroll
within the block on screen and wrap in print. The print stylesheet hides site
navigation, shows every note and keeps table headings visible.
