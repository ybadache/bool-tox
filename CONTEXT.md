# CONTEXT: how Rankr is laid out and what moves together

The code is the source of truth; this file points into it. Line numbers are as of commit `e51fcf9`, updated where the ranking-size change moved them.

This map is one file on purpose. There are no per-folder `CONTEXT.md` files because the doc comment in each `package.blood` already states that folder's job.

## Layers

Each is a package in `games/rankr/`; its `package.blood` is what allows a dependency.

| Package | Job | May use |
|---|---|---|
| [domain](games/rankr/domain/package.blood) | cards, decks, ranking, turn rules | nothing |
| [app](games/rankr/app/package.blood) | use cases, commands, storage ports | domain |
| [storage](games/rankr/storage/package.blood) | file adapter for the ports | domain, app |
| [ui](games/rankr/ui/package.blood) | screens and their state | domain, app, the `ui` library |
| [desktop](games/rankr/desktop/package.blood) | startup, adapter choice, picture upload | all of the above |

## Terms

| Term | Meaning | Defined in |
|---|---|---|
| Card, Deck | what the game master authors | `games/rankr/domain/deck.blood:4` |
| Session | one game, with its own copy of the deck's cards | `games/rankr/domain/session.blood:25` |
| Ranking, Rank | a fixed number of slots, at most one per card; index 0 is first place | `games/rankr/domain/ranking.blood:5`, `domain/ids.blood:18` |
| Turn | `Waiting`, `Drawn` or `Positioned` (shown on a rank, not committed) | `games/rankr/domain/session.blood:17` |
| Reserve | the cards left over when there are fewer ranks than cards; only a discard draws from it | `games/rankr/domain/session.blood` |
| Command | a change to a running session, as plain data | `games/rankr/app/play.blood:7` |
| Ports | `DeckRepository`, `SessionRepository`, `ImageStore` | `games/rankr/app/ports.blood:10` |
| Library, Board | the two screens: authoring and playing | `games/rankr/ui/shell.blood` |

## If you change this

Paths are under `games/rankr/`.

| Change | Also check | Not affected |
|---|---|---|
| Fields of `Session`, `Turn`, `Ranking` or `Card` | Saved JSON in `~/Library/Application Support/bool-tox/rankr/` (see below); `Session.start` (`domain/session.blood:42`) | the port signatures in `app/ports.blood` |
| Fields of `Card` | `app/library.blood:5` (`CardDraft`) and `:31`; `ui/library_form.blood` (`of`, `draft`); `ui/library_editor_view.blood`; `ui/board_draw_card.blood:15`, plus title and picture in `board_draw_grid.blood:41` and `board_draw_ranking.blood:88`; `desktop/placeholders.blood:29` | `domain/ranking.blood`, which holds only `CardId` |
| A turn rule, or a new `RuleError` | `domain/session.blood:4`; `rule_message` in `ui/board_screen.blood` (matches every variant); `domain/session_tests.blood` | storage |
| A new `Command` | `app/play.blood:34`; the rule in `domain/session.blood`; a `BoardMsg` in `ui/board_screen.blood:44` and the button or gesture that sends it | storage, which saves the whole session |
| List size or position on the board | `ui/board_layout.blood`: drop targets are computed from these constants, and `LIST_BOTTOM` (`:12`) is typed by hand to equal the header plus the visible rows; `ui/theme.blood:26` (window size); `ui/board_tests.blood` | domain, app |
| A port in `app/ports.blood` | every layer in `storage/`; the callers' `needs` rows in `app`, `ui` and `desktop` | domain |
| Another storage backend | a sibling package of `storage` that implements the three ports; the `provide` block in `desktop/main.blood` | domain, app, ui |
| A new library action | `LibraryMsg` and `handle` or `apply` in `ui/library_update.blood`; the view that sends it; `ui/library_tests.blood` | the board |
| A new package or game | `workspace.blood` only picks up `games/rankr/*`; add the new folder to `members` | existing packages |

## Saved data

`decks/` and `sessions/` hold one JSON file per record, `images/` holds pictures named by their content (`storage/`). The folder is set in `desktop/main.blood:3`.

- Files written by an older version are read back with the current types. Before changing a saved type, try loading an existing file.
- One unreadable record fails the whole load, and the app then does not start (`storage/file_repositories.blood:6`, `desktop/main.blood:29`).
- Pictures are never deleted, so old sessions keep theirs (`app/ports.blood:22`).

## Check

Run from the repo root: `blood check`, `blood test`, `blood lint`. Tests sit beside their package as `*_tests.blood`; `desktop/` has none, so run `blood run rankr.desktop.main` after changing it.
