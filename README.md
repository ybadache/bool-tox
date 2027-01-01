# bool-tox

A local collection of small games, written in [Blood](https://github.com/anomalyco/blood).

## Setup

Needs macOS 15+ on Apple Silicon (or Linux) and Clang 16+. Blood is pre-alpha; the workspace pins version 0.0.28.

```sh
curl -fsSL https://blood-lang.org/install.sh | sh
export PATH="$HOME/.blood/bin:$PATH"
```

## Run

```sh
blood run rankr.desktop.main
blood test
blood check && blood lint
```

## Rankr

The game master builds decks of cards, then places them into a ranking while the players debate.

Each deck can have its own card back, chosen in the deck editor: a picture, or a text (default "RankR") when there is none. A session keeps the back its deck had when it started.

Data is kept in `~/Library/Application Support/bool-tox/rankr/`: `decks/` and `sessions/` hold one JSON file each, and `images/` holds the card pictures.

### Layers

Each layer is its own package in `games/rankr/`, and its `package.blood` lists what it may depend on.

| Package | Holds | Depends on |
|---|---|---|
| `domain` | Cards, decks, ranking and turn rules | nothing |
| `app` | Use cases, commands and storage ports | `domain` |
| `storage` | File adapter for the ports | `domain`, `app` |
| `ui` | Screens | `domain`, `app` |
| `desktop` | Startup: picks adapters, opens the window | all of the above |

- **A database:** write another package that implements `DeckRepository`, `SessionRepository` and `ImageStore`, then provide it in `desktop/main.blood`.
- **More screens:** every change to a running session is a serializable `rankr.app.Command`, so another screen or a server can send the same commands.
