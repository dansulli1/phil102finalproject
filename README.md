# Under Center

A senior season at quarterback for the fictional Hartwell Hawks. You call plays and make off-field decisions. The season tracks whether you were a good leader and whether you were a good player. Those are not the same score.

The choices do not have an obvious correct answer. Injuries, a suspension, and the record all carry forward. The last screen is a recap of the season, including a reading of how you played it.

## Play

Open `index.html` in a browser. No install and no build.

From the project folder:

```bash
open index.html
```

On the start screen, put a name on the jersey. Letters only, up to 12. The default is QUINN. A checkbox keeps the short philosophical note that appears after each choice. Uncheck it if you want the season without that note.

Click a choice, or press `1`, `2`, or `3`. After a result, press Enter or the space bar to continue. The season saves in the browser. **Play again** on the recap starts a new one.

A few games are close on purpose. The same choice produces the same result, so two people can compare seasons. The name on the jersey can change whether a later test comes back clean.

## What the bars mean

The bars on the right are tendencies, not grades. A higher number is not a better person.

Honesty, loyalty, courage, responsibility, self-interest, cunning, and magnanimity move when you choose. Health, playing, and the coach’s trust move too. **Leader** is a reading of those habits. **Playing** is how the offense is going. A captain the locker room trusts can still be an ordinary quarterback, and a very good quarterback can still be a poor leader.

## The recap

The last screen names the ending your season landed on, then reads the year in four parts: other people, the rules of the game, the body, and honor, self-interest, and punishment. Under that are the scores, the facts the season kept, a week-by-week log, and the course readings that sat next to particular choices. **Copy recap** puts that text on the clipboard.

## Files

Classic scripts, so the page works from the file itself. There is no bundler.

| File | What it is |
| --- | --- |
| `index.html` | The page. Loads the three scripts in order. |
| `css/styles.css` | Layout, the scoreboard, and the recap. |
| `js/scenes.js` | The season. Each week is an object in `QBScenes`. |
| `js/engine.js` | Stats, wins and losses, suspensions, endings, and the ethical recap. |
| `js/ui.js` | Screens, keyboard, and the save in `localStorage`. |

To add a week, copy a scene object into `QBScenes` in `js/scenes.js`. A choice can set `effects` (stat changes), `swing` (how much it helps the team that week, from −2 to +2), `flags` (facts later scenes can see), `lens` (the note after the choice), and `thinkers` (which course names show up on the recap). `text`, `choices`, `game`, and `epilogue` can be functions of the current state.

## Readings in the season

The notes after choices, and the recap, draw on Aristotle’s *Nicomachean Ethics* (the mean, magnanimity, truthfulness, practical wisdom, friendship), Machiavelli’s *The Prince* (appearance, and the difference between a season and a state), C. Thi Nguyen’s *Games: Agency as Art* (playing to achieve a result and playing to strive), Michael Sandel’s “The Case Against Perfection,” and Victor Tadros on punishment. Leadership in sport is treated as its own question: a good captain is not the same thing as a moral saint, and a quarterback can be chasing the excellence of the game, the win, or a moral excellence that might have better work to do than football.
