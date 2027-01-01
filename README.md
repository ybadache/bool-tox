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

### Ranking size and discards

When starting a session, the game master can choose how many ranks it has, from 1 up to the number of cards in the deck. Left empty, there is one rank per card.

With fewer ranks than cards, the extra cards at the bottom of the shuffled deck form a reserve. While a card is in hand, **Discard** throws it out of the game and draws a replacement from the reserve. Once the reserve is empty, every card has to be placed. A discard cannot be undone.

For example, a 30-card deck played on 20 ranks draws from 20 cards and keeps 10 in reserve, so it allows up to 10 discards.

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
