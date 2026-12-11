# Notepad Pro Themes

Syntax highlighting color themes for the **Notepad Pro** Windhawk mod. Each theme is a ready-to-paste `SyntaxColors` block with a Dark and a Light palette.

## Contributing

Want to add a theme or improve an existing one? Use the **Theme Helper**. You don't need to fork the repository, edit files, or open a pull request yourself. You only need a free GitHub account.

1. **Open the [Theme Helper](https://armaninyow.github.io/Notepad-Pro/).**
2. **Choose a starting point:**
   * *New theme:* type a name, for example `Rainbow Theme`.
   * *Updating a theme:* pick it from the dropdown. Its current colors load automatically. Keep the same name to update it.
3. **Edit the colors** in the table (Dark and Light), and fill in the version and credits. (Note: A value that is empty or invalid falls back to the mod's default for that class.)
4. Check the **Preview**. You can switch between Dark Mode and Light Mode and between the sample files.
5. Click **Submit**. A GitHub page opens with everything filled in. Sign in if asked, then click **Create**.

A pull request is created automatically from your submission, and it will be reviewed and merged. Your contribution is credited to your GitHub account.

Don't want to submit? Use the **Copy** button to copy the `SyntaxColors` block and paste it straight into Windhawk.

## Themes

### Using a theme

1. Open a file in [`themes/`](themes/) and copy the block under the note.
2. In Windhawk, go to **Notepad Pro > Settings tab > Textual mode**.
3. Replace only the `SyntaxColors` section and leave the rest of your settings intact.

| Theme                    | Source/Credits      | Note                            |
|--------------------------|---------------------|---------------------------------|
| Claude file preview      | Claude              |                                 |
| Dark Modern/Light Modern | Visual Studio Code  |                                 |
| GitHub code view         | GitHub              |                                 |
| Mariana/Breakers         | Sublime Text        | Used in Notepad Pro 1.0.0-1.4.0 |

Credits for each palette are in the theme files. Not affiliated with any of the projects above.

If you spot a problem with the syntax highlighting itself (not related to themes), please [submit an issue here](https://github.com/ramensoftware/windhawk-mods/issues).
