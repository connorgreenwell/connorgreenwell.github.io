# Connor Greenwell’s website

Use Hugo 0.172.3 to match the version pinned in [the Pages workflow](.github/workflows/hugo.yml).

Run `hugo server` to preview the site at <http://localhost:1313/>.
Run `hugo --environment production --minify` to reproduce the production build.
Hugo writes the generated site to `public/`, which Git ignores.

## Articles

Run `hugo server -D` to include drafts at <http://localhost:1313/articles/>.
Markdown tables expand beyond the text column and stack into labeled rows on small screens.
Use the figure shortcode for a numbered caption in the right margin on desktop or below the image on smaller screens.
Omit `wide=true` to keep the image as wide as the text.

```markdown
{{< figure wide=true caption="The orange strips mark changed pixels." >}}
![Two vertical strips of changed pixels](roof-shift.svg)
{{< /figure >}}
```

Place notes inline after the text they explain. Use `sidenote` for a numbered reference
or `marginnote` for an unnumbered aside. Both accept inline Markdown.

```markdown
Twelve pixels changed.{{< sidenote >}}Six were inside the roof and six outside.{{< /sidenote >}}

Line up the two images.{{< marginnote >}}This is called *image registration*.{{< /marginnote >}}
```

Notes appear in the right margin on wide screens. On smaller screens, tap the number
or ⊕ to open a note, or focus the marker and press Space. Standard Markdown footnotes
still appear at the end of the article.
