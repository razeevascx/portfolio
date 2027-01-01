## Tools I use

- **Editor:** VS Code with ESLint, Prettier and Tailwind CSS IntelliSense.
- **Terminal:** Zsh with Starship for the prompt and Git for version control.
- **Development:** Bun for packages and scripts, TypeScript for application code, and Next.js with React for the web.
- **Design:** Figma for layouts and Tailwind CSS for styling.
- **Data:** PostgreSQL, Redis and Supabase.
- **Infrastructure:** Docker for local services and Vercel for deployment.
- **Writing:** Notion for articles and project notes, with Markdown and MDX for rendering them on this site.

## Setup

### Shell

Here’s an example of how to shorten common Git and Bun commands with aliases in `~/.zshrc`.

```bash
alias g='git'
alias gs='git status --short'
alias gd='git diff'
alias dev='bun run dev'
```

Opening a new terminal loads the aliases. To try them first, paste them into a shell session and run `gs` inside a Git repository.

### Starship

I use the Catppuccin Mocha palette with a single-line prompt and a 24-hour clock.

To install Starship with Homebrew, run:

```bash
brew install starship
```

Add this line at the end of `~/.zshrc`, after the aliases, then open a new terminal:

```bash
eval "$(starship init zsh)"
```

Download my Starship config from GitHub. If you already have a config, the last step asks before replacing it.

```bash
mkdir -p ~/.config &&
curl -fsSL https://raw.githubusercontent.com/razeevascx/dotfiles/main/macos/starship.toml -o ~/.config/starship.toml.new &&
mv -i ~/.config/starship.toml.new ~/.config/starship.toml
```

### Editor

My VS Code sidebar sits on the right, and the active line is highlighted in the gutter. These are the settings behind that layout in `settings.json`.

```json
{
  "workbench.colorTheme": "Catppuccin Mocha",
  "workbench.sideBar.location": "right",
  "workbench.reduceMotion": "on",
  "editor.renderLineHighlight": "gutter",
  "editor.fontSize": 14
}
```
