Run `git status` and `git diff` (staged + unstaged), then create a conventional commit.

## Steps

1. Run `git status` and `git diff HEAD` to understand what changed.
2. Stage all relevant changes with `git add` (specific files, not `-A`).
3. Pick the commit type based on the changes:

| Type | When to use |
|---|---|
| `feat` | New feature or behaviour |
| `fix` | Bug fix |
| `refactor` | Code restructure, no behaviour change |
| `style` | Formatting, CSS, visual-only changes |
| `chore` | Config, tooling, dependencies, non-src changes |
| `docs` | Documentation only |
| `perf` | Performance improvement |
| `test` | Adding or fixing tests |
| `build` | Build system or package changes |
| `ci` | CI/CD pipeline changes |

4. Choose a short optional scope in parentheses that names the area changed (e.g. `store`, `i18n`, `panels`, `ui`). Omit if the change spans the whole project.

5. Write the commit message in this format:
```
type(scope): short imperative description

Optional body explaining WHY if non-obvious.
```

Rules:
- Subject line ≤ 72 characters
- Use imperative mood ("add", "fix", "move" — not "added", "fixes")
- No period at end of subject
- Body only when the why is non-obvious

6. Commit using a heredoc so special characters are safe.

Do not push. Do not amend existing commits.
