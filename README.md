# Notepad Pro Themes

Syntax highlighting color themes for the **Notepad Pro** Windhawk mod. Each theme is a ready-to-paste `SyntaxColors` block with a Dark and a Light palette.

## Using a theme

1. Open a file in [`themes/`](themes/) and copy the block under the note.
2. In Windhawk, go to **Notepad Pro > Settings tab > Textual mode**.
3. Replace only the `SyntaxColors` section and leave the rest of your settings intact.

A value that is empty or not valid falls back to its default.

## Contributing

Want to add a theme or improve an existing one? Use the **Theme Helper**. You don't need to fork the repository, edit files, or open a pull request yourself. You only need a free GitHub account.

1. **Open the [Theme Helper](https://armaninyow.github.io/Notepad-Pro/).**
2. **Choose a starting point:**
   * *New theme:* type a name, for example `Dracula from Sublime Text`.
   * *Updating a theme:* pick it from the dropdown. Its current colors load automatically. Keep the same name to update it.
3. **Edit the colors** in the table (Dark and Light), and fill in the version and credits.
4. Check the **Preview**. You can switch between Dark (`#272727`) and Light (`#F9F9F9`) and between the sample files.
5. Click **Submit theme to the repo**. A GitHub page opens with everything filled in. Sign in if asked, then click **Create**.

A pull request is created automatically from your submission, and it will be reviewed and merged. Your contribution is credited to your GitHub account.

Don't want to submit? Use the **Copy** button to copy the `SyntaxColors` block and paste it straight into Windhawk.

## Repository layout

| Path | What it is |
|---|---|
| `index.html` | The Theme Helper page (served with GitHub Pages) |
| `themes/` | One `.md` file per theme |
| `samples/` | Sample files for each supported language, and `preview.json` (the preview data) |
| `.github/workflows/theme-issue-to-pr.yml` | Turns a `[Theme]` issue into a pull request |

## Setup (maintainer)

1. In **Settings > Pages**, deploy from the `main` branch, root folder.
2. In **Settings > Actions > General**, allow workflows to create pull requests.

## Notes

* The sample files in `samples/` contain every syntax class each language can produce. `CharLiteral` isn't painted by any language yet, so changing it has no visible effect.
* `samples/preview.json` holds each sample's text and the class of every character, generated with the mod's own tokenizer. Regenerate it if the samples or the mod's tokenizer change.

## Themes

| Theme | Source |
|---|---|
| Mariana/Breakers | Sublime Text |
| Claude | Claude file preview |
| GitHub | GitHub code view |
| Dark Modern/Light Modern | Visual Studio Code |

Credits for each palette are in the theme files. Not affiliated with any of the projects above.
