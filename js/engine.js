/* Season rules: stats, games, endings.
   The scene list lives in scenes.js. This file applies choices. */
(function () {
  const VIRTUES = [
    { key: "honesty", name: "Honesty", low: "Manages the story", high: "Says the true thing" },
    { key: "loyalty", name: "Loyalty", low: "Stands apart", high: "Stands with them" },
    { key: "courage", name: "Courage", low: "Hangs back", high: "Steps toward it" },
    { key: "responsibility", name: "Responsibility", low: "Lets it pass", high: "Owns the role" },
    { key: "selfInterest", name: "Self-interest", low: "Gives his share away", high: "Keeps what is his" },
    { key: "cunning", name: "Cunning", low: "Plain", high: "Calculating" },
    { key: "magnanimity", name: "Magnanimity", low: "Small about honor", high: "Large about honor" }
  ];

  const LABELS = {
    honesty: "Honesty",
    loyalty: "Loyalty",
    courage: "Courage",
    responsibility: "Responsibility",
    selfInterest: "Self-interest",
    cunning: "Cunning",
    magnanimity: "Magnanimity",
    health: "Health",
    play: "Playing",
    coachTrust: "Coach's trust"
  };

  function clamp(n, a = 0, b = 100) {
    return Math.max(a, Math.min(b, Math.round(n)));
  }

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function freshState(name, showLens) {
    const jersey = String(name || "QUINN").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 12) || "QUINN";
    return {
      version: 2,
      jersey,
      index: 0,
      screen: "scene",
      wins: 0,
      losses: 0,
      health: 100,
      play: 52,
      coachTrust: 55,
      showLens: showLens !== false,
      stats: {
        honesty: 50,
        loyalty: 50,
        courage: 48,
        responsibility: 50,
        selfInterest: 42,
        cunning: 28,
        magnanimity: 48
      },
      flags: {},
      log: [],
      games: [],
      pending: null
    };
  }

  function scenes() {
    return window.QBScenes;
  }

  function sceneAt(state) {
    if (!state || state.index < 0) return null;
    return scenes()[state.index] || null;
  }

  function visible(scene, state) {
    return !scene.when || scene.when(state);
  }

  function nextIndex(state, from) {
    const list = scenes();
    for (let i = from + 1; i < list.length; i++) {
      if (visible(list[i], state)) return i;
    }
    return -1;
  }

  function asText(value, state) {
    if (typeof value === "function") return value(state);
    return value;
  }

  function getChoices(scene, state) {
    const raw = typeof scene.choices === "function" ? scene.choices(state) : scene.choices;
    return raw || [];
  }

  function getGame(scene, state) {
    if (!scene.game) return null;
    return typeof scene.game === "function" ? scene.game(state) : scene.game;
  }

  function leaderScore(state) {
    const v = state.stats;
    let score =
      v.honesty * 0.2 +
      v.loyalty * 0.16 +
      v.courage * 0.14 +
      v.responsibility * 0.24 +
      v.magnanimity * 0.2 +
      (100 - Math.abs(v.selfInterest - 48)) * 0.06;
    score -= Math.max(0, v.cunning - 48) * 0.28;
    score -= Math.max(0, v.selfInterest - 64) * 0.2;
    if (state.health <= 32 && v.courage >= 68) score -= 6;
    if (state.flags.suspendedFinale) score -= 5;
    return clamp(score);
  }

  function healthLabel(health) {
    if (health <= 25) return "Out";
    if (health <= 55) return "Questionable";
    if (health <= 78) return "Banged up";
    return "Healthy";
  }

  function eligibility(state) {
    if (state.flags.suspendedFinale) return "Suspended for the last game";
    if (state.flags.outNext) return "Out next game";
    return "Eligible";
  }

  function applyEffects(state, effects) {
    const deltas = [];
    if (!effects) return deltas;
    Object.keys(effects).forEach((key) => {
      const amount = effects[key];
      if (!amount) return;
      let before;
      let after;
      if (Object.prototype.hasOwnProperty.call(state.stats, key)) {
        before = state.stats[key];
        state.stats[key] = clamp(before + amount);
        after = state.stats[key];
      } else if (key === "health") {
        before = state.health;
        state.health = clamp(before + amount);
        after = state.health;
      } else if (key === "play") {
        before = state.play;
        state.play = clamp(before + amount);
        after = state.play;
      } else if (key === "coachTrust") {
        before = state.coachTrust;
        state.coachTrust = clamp(before + amount);
        after = state.coachTrust;
      } else {
        return;
      }
      const actual = after - before;
      if (actual !== 0) deltas.push({ key, label: LABELS[key] || key, amount: actual });
    });
    return deltas;
  }

  function formOf(state, scene, swing) {
    let form = state.play + (state.coachTrust - 50) * 0.2;
    if (state.health <= 55) form -= 7;
    else if (state.health <= 78) form -= 3;
    if (state.flags.deshawnOut && scene.id === "brigid") form -= 8;
    if (scene.id === "rivalry" && (state.flags.reportedChris || state.flags.wentWithChris)) form -= 6;
    if (scene.id === "ankle" && state.flags.satAnkle) form -= 8;
    if (state.flags.juiced && !state.flags.steroidsCaught && !state.flags.confessedSteroids) form += 6;
    form += (swing || 0) * 7;
    return form;
  }

  function scorePair(win, tossup, salt) {
    if (tossup) {
      const close = win ? [[23, 21], [24, 20], [22, 20]] : [[20, 23], [21, 24], [17, 20]];
      return close[hash(salt) % close.length];
    }
    const books = win
      ? [[34, 17], [31, 14], [27, 17], [28, 21], [24, 13]]
      : [[14, 31], [17, 30], [16, 27], [20, 28], [13, 24]];
    return books[hash(salt) % books.length];
  }

  function resolveMatch(state, scene, choice) {
    const spec = getGame(scene, state);
    if (!spec) return null;
    const salt = scene.id + ":" + (choice.id || "x");
    const forced = !!state.flags.outNext && !spec.ellis;
    if (spec.ellis || forced) {
      const coachForm = 42 + (state.coachTrust - 50) * 0.15;
      const margin = coachForm - spec.rating;
      const tossup = margin < 9 && margin > -9;
      const win = tossup ? hash(salt) % 2 === 0 : margin >= 9;
      const pair = scorePair(win, tossup, salt);
      return {
        opponent: spec.opponent,
        short: spec.short,
        us: pair[0],
        them: pair[1],
        win,
        tossup,
        ellis: true,
        rested: forced,
        margin
      };
    }
    const margin = formOf(state, scene, choice.swing || 0) - spec.rating;
    const tossup = margin < 9 && margin > -9;
    const win = tossup ? hash(salt) % 2 === 0 : margin >= 9;
    const pair = scorePair(win, tossup, salt);
    return {
      opponent: spec.opponent,
      short: spec.short,
      us: pair[0],
      them: pair[1],
      win,
      tossup,
      ellis: false,
      rested: false,
      margin
    };
  }

  function resolveSteroidTest(state, choice) {
    if (choice.id !== "wait-test" && choice.id !== "mask-test") return;
    const caught = choice.id === "wait-test"
      ? hash(state.jersey + ":steroids-wait") % 2 === 0
      : hash(state.jersey + ":hide-test") % 4 !== 0;
    if (caught) {
      state.flags.steroidsCaught = true;
      state.flags.suspendedFinale = true;
      if (!state.flags.suspensionReason) state.flags.suspensionReason = "steroids";
    } else {
      state.flags.steroidsClear = true;
    }
  }

  function checkSuspension(state) {
    if (state.flags.liedForAndre) {
      state.flags.suspendedFinale = true;
      if (!state.flags.suspensionReason) state.flags.suspensionReason = "andre";
    }
    if (state.flags.tookMoney && state.flags.liedForDeShawn) {
      state.flags.suspendedFinale = true;
      if (!state.flags.suspensionReason) state.flags.suspensionReason = "booster";
    }
  }

  function healthNote(before, after) {
    if (healthLabel(before) === healthLabel(after)) return "";
    if (after > before) {
      if (healthLabel(after) === "Healthy") return "Rest gives back what it can. You are closer to healthy.";
      return "The week off the ankle gives a little back. You are still on the training report.";
    }
    if (healthLabel(after) === "Banged up") return "The training report lists you as banged up. You can play. You are no longer moving for free.";
    if (healthLabel(after) === "Questionable") return "You are questionable. Whatever you spent is now part of the huddle, not just the film.";
    if (healthLabel(after) === "Out") return "The trainer's word is out. The rest of the year will have to happen around your body.";
    return "";
  }

  function suspensionSentence(state) {
    if (state.flags.suspensionReason === "andre") {
      return "Thursday, compliance matches the statement to three phones. You are suspended for the last game. Andre is too.";
    }
    if (state.flags.suspensionReason === "steroids") return "";
    return "A booster payment and a false story about DeShawn land on the same desk. You are suspended for the last game. The hearing comes after the season.";
  }

  function gameSentence(state, scene, game) {
    const bits = ["Final: Hartwell " + game.us + ", " + game.opponent + " " + game.them + "."];
    if (game.rested && state.flags.confessedSteroids) {
      bits.push("You watch this one from the bench. You told them about the steroid, and Ellis Moore starts.");
    } else if (game.rested) bits.push("You watch this one from the bench. The ankle holds you out, and Ellis Moore starts.");
    else if (game.ellis) bits.push("You were not the one taking the snaps.");
    if (scene.id === "ankle" && state.flags.satAnkle) bits.push("Ellis Moore started.");
    if (typeof scene.afterGame === "function") {
      const line = scene.afterGame(state, game);
      if (line) bits.push(line);
    }
    if (game.tossup) {
      if (!state.flags.seenTossup) {
        state.flags.seenTossup = true;
        bits.push("The game was close enough to break either way. In this season the same choice breaks the same way, so you can compare it with a classmate.");
      } else {
        bits.push("Close enough that a few plays the other way and the record flips.");
      }
    }
    return bits.join(" ");
  }

  function choose(prev, choiceId) {
    const scene = sceneAt(prev);
    if (!scene) return prev;
    const choice = getChoices(scene, prev).find((c) => c.id === choiceId);
    if (!choice) return prev;
    const next = structuredClone(prev);
    const healthBefore = next.health;
    const deltas = applyEffects(next, choice.effects);
    if (choice.flags) Object.assign(next.flags, choice.flags);
    resolveSteroidTest(next, choice);
    const wasSuspended = !!prev.flags.suspendedFinale;
    checkSuspension(next);
    const newlySuspended = !wasSuspended && !!next.flags.suspendedFinale;

    const playBefore = next.play;
    const game = resolveMatch(next, scene, choice);
    if (game) {
      if (game.win) next.wins += 1;
      else next.losses += 1;
      let playDelta;
      if (game.ellis) playDelta = (game.win ? 0 : -2) - 4;
      else playDelta = (choice.swing || 0) * 3 + (game.win ? 2 : -3);
      next.play = clamp(playBefore + playDelta);
      const actual = next.play - playBefore;
      if (actual !== 0) deltas.push({ key: "play", label: "Playing", amount: actual });
      if (game.rested) {
        next.flags.outNext = false;
        const beforeRest = next.health;
        next.health = Math.max(next.health, 66);
        const heal = next.health - beforeRest;
        if (heal) deltas.push({ key: "health", label: "Health", amount: heal });
      }
      next.games.push({
        weekLabel: asText(scene.weekLabel, next),
        opponent: game.opponent,
        short: game.short,
        us: game.us,
        them: game.them,
        win: game.win,
        tossup: game.tossup,
        ellis: !!game.ellis
      });
    }

    const paragraphs = [];
    const result = asText(choice.result, next);
    if (result) paragraphs.push(result);
    if (typeof scene.epilogue === "function") {
      const extra = scene.epilogue(next, choice, game);
      if (extra) paragraphs.push(extra);
    }
    const bodyLine = healthNote(healthBefore, next.health);
    if (bodyLine) paragraphs.push(bodyLine);
    if (newlySuspended) {
      const banned = suspensionSentence(next);
      if (banned) paragraphs.push(banned);
    }
    const lateGame = scene.id === "seniorday" || scene.id === "championship" || scene.id === "sideline";
    if (!lateGame && game && !game.ellis && next.health <= 52) {
      next.flags.outNext = true;
      paragraphs.push("The report holds you out of the next game. Ellis gets that start. This week was yours. The next Saturday is his.");
    }
    if (game) paragraphs.push(gameSentence(next, scene, game));

    const lens = asText(choice.lens, next) || "";
    const thinkers = choice.thinkers || [];
    next.log.push({
      weekLabel: asText(scene.weekLabel, next),
      title: asText(scene.title, next),
      choice: choice.label,
      paragraphs,
      lens,
      thinkers,
      game: game
        ? { opponent: game.opponent, us: game.us, them: game.them, win: game.win, ellis: !!game.ellis }
        : null
    });
    next.pending = {
      weekLabel: asText(scene.weekLabel, next),
      title: asText(scene.title, next),
      paragraphs,
      lens,
      thinkers,
      deltas,
      game: game
        ? {
            opponent: game.opponent,
            short: game.short,
            us: game.us,
            them: game.them,
            win: game.win,
            ellis: !!game.ellis
          }
        : null
    };
    next.index = nextIndex(next, prev.index);
    next.screen = "result";
    return next;
  }

  function continueSeason(prev) {
    const next = structuredClone(prev);
    next.pending = null;
    next.screen = next.index < 0 || !sceneAt(next) ? "recap" : "scene";
    return next;
  }

  function divergenceLine(state) {
    const L = leaderScore(state);
    const P = state.play;
    if (L >= 66 && P >= 66) {
      return "For you, the captain and the quarterback mostly overlapped. That is one way a season can go. It is not owed to anyone who takes a snap.";
    }
    if (L >= 64 && P <= 54) {
      return "The room had a captain. The team did not always have its best chance on Saturday. Those are different jobs, and your season pulled them apart.";
    }
    if (P >= 66 && L <= 52) {
      return "You were harder to stop as a player than you were easy to trust as a leader. A quarterback can be the sharpest strategist on the field and still lose the room.";
    }
    if (Math.abs(L - P) >= 16) {
      return "Leadership and playing excellence finished in different places. The gap is the part worth writing about.";
    }
    return "Neither role ran away from the other. The season stayed mixed, which is what most seasons actually do.";
  }

  function recordLine(state) {
    const title = state.games.some((g) => g.opponent === "Marrow Bay" && g.weekLabel === "Lakes Championship" && g.win);
    const base = "You finished " + state.wins + "–" + state.losses + ".";
    if (title) return base + " You won the Lakes Championship.";
    if (state.games.some((g) => g.weekLabel === "Lakes Championship")) {
      return base + " You played for the Lakes Championship and came up short.";
    }
    return base;
  }

  const ENDINGS = [
    {
      id: "hearing",
      test: (s) => !!s.flags.suspendedFinale,
      title: "The Hearing",
      kicker: "Eligibility",
      question: "Which rule did you treat as optional, and whose good did you tell yourself you were protecting when you broke it?",
      paragraphs(state) {
        if (state.flags.suspensionReason === "steroids") {
          return [
            recordLine(state) + " A drug test came back positive. The wins you already played on the steroid stay on the sheet. The last game happens next to you.",
            "Victor Tadros's question is why that harm is allowed. Punishment deliberately makes a person worse off, so the fact that you broke a rule does not, by itself, explain the suspension. Retributivism says you deserve to suffer, and treats the suffering as fitting in itself. He rejects that. Consequentialism says the suspension is justified if it deters the next player and protects the sport. He thinks that cannot be the whole story, because the same logic could punish an innocent person when it helped. His duty view says you acquired an obligation to the players who lined up without the drug, and the obligation can require you to bear a burden that protects them. The suffering is the cost of that duty, not a good of its own, and it is supposed to stay proportionate. Michael Sandel's Case Against Perfection is the other half, and it does not wait for the lab. The month was no longer only a gift you had and the effort you spent. It was the will overriding that gift."
          ];
        }
        const why = state.flags.suspensionReason === "andre"
          ? "You put your name on Andre Pell's timeline."
          : "You took Harlan Voss's money and you had already invented a night for DeShawn Ward.";
        return [
          recordLine(state) + " " + why + " The last game happened next to you. A captain who falsifies the conditions of the competition is no longer only making a hard call inside the sport. He is declining the sport's terms and asking to keep the benefits.",
          "Machiavelli's fox is supposed to avoid the trap. Getting the lie in writing, or stacking a bribe on top of another lie, is a failed piece of cunning, not a dark kind of excellence. Aristotle would call the act voluntary: you knew the relevant facts, and you moved anyway. The other tendencies may still look sturdy. A season can build a real habit and still contain one act the rules of the game cannot swallow."
        ];
      }
    },
    {
      id: "rash",
      test: (s) => !!(s.flags.finalScramble && s.health <= 48 && s.stats.courage >= 65),
      title: "Past the Mean",
      kicker: "The body",
      question: "Where did courage turn into spending your body to prove you would spend it?",
      paragraphs(state) {
        return [
          recordLine(state) + " You finished the year questionable or worse, with a trainer's report that reads like a diary of dares. People will call it toughness. Aristotle's word for the excess of courage is rashness, and he does not hand it the same praise.",
          "A football season can ask for real risk. A slide that is late, a sneak on fourth-and-two, a scramble with the game in the balance: some of those belong to the practice. The habit of refusing the mean is different. It makes a spectacle of fearlessness and calls the spectacle a virtue. Your teammates got some of those yards. They also got a quarterback who may not be available for the next thing he claimed to care about."
        ];
      }
    },
    {
      id: "fox",
      test: (s) => s.stats.cunning >= 68 && s.stats.honesty <= 48 && s.play >= 58,
      title: "The Fox",
      kicker: "Power",
      question: "Which of your calculations would still have been worth it if you had lost?",
      paragraphs(state) {
        return [
          recordLine(state) + " You treated the season the way Machiavelli treats a precarious seat of power. Appearance, leverage, and the willingness to set a virtue down when it billed you. Some cunning belongs to football. A check at the line is not a lie. What grew alongside it was the other habit: managing what people were allowed to know.",
          "It worked, in the limited way a record can say something worked. The Prince is about holding a state among people who will not be good. A conference schedule is not that kind of necessity. You imported a political ethic into a game, and the game was willing to pay you. Whether a captain needed tools that sharp is a question the wins will not answer."
        ];
      }
    },
    {
      id: "achievement",
      test: (s) => s.play >= 60 && s.stats.selfInterest >= 64 && s.stats.magnanimity <= 52 && s.stats.cunning < 68,
      title: "The Outcome",
      kicker: "Achievement",
      question: "When the win, the stat line, and the team asked for different throws, which scoreboard did you trust?",
      paragraphs(state) {
        return [
          recordLine(state) + " You played like someone who believes the point of the activity is the result it leaves behind: the win, the number, the tape, the next job. Nguyen calls this achievement play. The desire is not borrowed. The outcome is the good.",
          "There is nothing childish about wanting to win, and a draft board is a real future. The cost shows up in the smaller goods you spent to feed the larger one. A teammate's record, a coach's trust, a play that was correct and unphotogenic. Achievement can make you an excellent player on the only metric you agreed to count. It is a thinner picture of a leader, because a leader has to be able to want something the scoreboard does not list."
        ];
      }
    },
    {
      id: "greatsouled",
      test: (s) => leaderScore(s) >= 74 && s.stats.magnanimity >= 78 && s.stats.honesty >= 70 && s.stats.responsibility >= 70 && s.play >= 68 && s.stats.selfInterest <= 50 && s.stats.cunning <= 55,
      title: "Great-Souled",
      kicker: "Magnanimity",
      question: "Which honor did you claim because you had earned it, and which did you leave because it was small?",
      paragraphs(state) {
        return [
          recordLine(state) + " You finished the year wanting honor that had something behind it. Aristotle's magnanimous person claims a great role and tries to be worthy of the claim. He is not humble for the camera. He is accurate. You did not treat the season as a moral exam you could pass by refusing to compete.",
          "You still tried to win. What you were unwilling to do was win by becoming someone the room had to survive. That is not sainthood. A moral saint, as your professor noted, may have better things to do than play a game. This is a narrower goodness, and it fits the practice: courage without the rash invoice, truthfulness that cost you something, responsibility that stayed inside the sport instead of floating above it."
        ];
      }
    },
    {
      id: "striver",
      test: (s) => s.stats.selfInterest <= 42 && s.stats.responsibility >= 66 && s.stats.courage >= 60 && s.stats.honesty >= 65 && s.play >= 48 && s.play < 70 && leaderScore(s) >= 64,
      title: "The Striver",
      kicker: "The game itself",
      question: "What were you borrowing the desire to win in order to reach?",
      paragraphs(state) {
        return [
          recordLine(state) + " You took winning seriously, and you were willing to set it down when it stopped being the game and started being your private account. Nguyen's striving player adopts the end of the game for a while, for the sake of the agency and the excellence the game makes available. The win matters. It is not the only thing the activity was for.",
          "That can look, from the stands, like ordinary competitiveness. The difference showed up when a safer self, a cleaner stat line, or a cheaper loyalty asked you to fake the attempt. You kept the attempt. A quarterback who strives is not a moral saint on loan to a stadium. He is someone who lets the sport's own good be a real good."
        ];
      }
    },
    {
      id: "trusted",
      test: (s) => leaderScore(s) >= 66 && s.play <= 50 && s.stats.honesty >= 62,
      title: "They Trusted You",
      kicker: "The room",
      question: "Which loss was the price of a trust you still think was worth it?",
      paragraphs(state) {
        return [
          recordLine(state) + " The locker room finished with a person it could ask. The record finished with the cost of the answers. You told the truth when the truth sat a player, you refused the quiet deals, and Saturday was sometimes worse for it. Leadership in sport is not the same skill as maximizing wins. Your season is a clean example, which is an uncomfortable kind of success.",
          "A strategist might say you failed the position. A captain's job is also the position. Your professor asked whether sports captains must be great leaders or great strategists, and whether a quarterback is pursuing sporting excellence, a win, or moral excellence. You leaned toward being someone the team could believe. The wins did not always come along. That split is the paper."
        ];
      }
    },
    {
      id: "small",
      test: (s) => s.stats.courage <= 40 && s.stats.magnanimity <= 46,
      title: "Small-Souled",
      kicker: "What you would not claim",
      question: "Where did you step back because the moment was someone else's, and where did you step back because it might have been yours?",
      paragraphs(state) {
        return [
          recordLine(state) + " Aristotle's pusillanimous person is worthy of more than he claims, and shrinks. The season gave you a locker room, a microphone, a hurt freshman, a last minute. You often let the moment pass at a safe distance. Modesty can be a real judgment that someone else should lead. Repeated often enough, it becomes a way of never being on the hook.",
          "The great-souled captain is not a loud one. He is one whose estimate of himself matches the size of the role. Yours ran small. Teammates may have liked the lack of friction. Friction was sometimes the job."
        ];
      }
    },
    {
      id: "both",
      test: (s) => leaderScore(s) >= 66 && s.play >= 68 && s.stats.honesty >= 52 && s.stats.cunning < 62 && s.stats.magnanimity >= 55,
      title: "Both Jobs",
      kicker: "Captain and quarterback",
      question: "Which decision was the one that could have split the player from the leader, and didn't?",
      paragraphs(state) {
        return [
          recordLine(state) + " You left the season with the room and the record in the same neighborhood. That overlap is a result, not a rule. A quarterback can call a brilliant game and poison a locker room, or keep every friend and hand Saturday to the other sideline.",
          "Your habits landed nearer the mean than the extremes: enough courage to take the down, enough judgment to leave some downs alone, enough truth that people could use your word. You were not a moral saint, and the game did not ask for one. It asked for a person who could want to win without forgetting who had to live with the method."
        ];
      }
    },
    {
      id: "split",
      test: (s) => Math.abs(leaderScore(s) - s.play) >= 16,
      title: "Two Different Jobs",
      kicker: "Leader and player",
      question: "Which of the two scores would you defend if a teammate and a scout were in the same room?",
      paragraphs(state) {
        const L = leaderScore(state);
        const P = state.play;
        const which = L > P
          ? "You were easier to follow than you were to win with."
          : "You were easier to win with than you were to follow.";
        return [
          recordLine(state) + " " + which + " Your professor asked whether a captain has to be a great leader or a great strategist. Your season refused to give those the same grade.",
          "Sporting excellence, a win, and moral excellence are three errands. They share a uniform and not much else. A moral saint would be an odd fit for the position. So would a pure calculator who never meant a promise. You lived in the gap between the jobs. The recap below is the evidence, not the verdict."
        ];
      }
    },
    {
      id: "hard",
      test: () => true,
      title: "A Hard Season",
      kicker: "Mixed",
      question: "Which week would you play again, and which week do you only understand now that you can see the whole record?",
      paragraphs(state) {
        return [
          recordLine(state) + " You did not become a type. You became a run of decisions that do not point the same direction, which is how character actually arrives: not as a costume in week one, as a drift you can see by week eight.",
          "Virtue ethics says the drift matters. A single noble snap does not make a captain, and a single compromise does not make a prince. Look at the tendencies, then look at the games. Where the leader and the player disagree, you have the question your professor handed you. Where they agree, you have something rarer, and it still is not sainthood."
        ];
      }
    }
  ];

  function ending(state) {
    const found = ENDINGS.find((item) => item.test(state)) || ENDINGS[ENDINGS.length - 1];
    return {
      id: found.id,
      title: found.title,
      kicker: found.kicker,
      question: found.question,
      paragraphs: found.paragraphs(state).concat(divergenceLine(state))
    };
  }

  function choiceNamed(state, title) {
    const hit = state.log.find((entry) => entry.title === title);
    return hit ? hit.choice : "";
  }

  function ethicalReport(state) {
    const v = state.stats;
    const L = leaderScore(state);
    const sections = [
      { heading: "", paragraphs: [ethicalOverview(state, L)] },
      { heading: "Other people", paragraphs: [ethicalPeople(state)] },
      { heading: "The rules of the game", paragraphs: [ethicalRules(state)] },
      { heading: "The body", paragraphs: [ethicalBody(state)] },
      { heading: "Honor, self-interest, and punishment", paragraphs: [ethicalHonor(state, L)] }
    ];
    return sections;
  }

  function ethicalOverview(state, L) {
    const v = state.stats;
    const bits = [];
    bits.push(
      "This is a reading of how you played, not a score you can ace. Leader finished at " +
      L + ", playing at " + state.play + ", record " + state.wins + "–" + state.losses + "."
    );
    if (v.honesty >= 70 && v.cunning < 52) {
      bits.push("The habit that grew was telling the truth. Honesty finished at " + v.honesty + ". You paid for that in games, in relationships, or in both.");
    } else if (v.cunning >= 65 && v.honesty <= 50) {
      bits.push("The habit that grew was control of the story. Cunning finished at " + v.cunning + " and honesty at " + v.honesty + ". You treated what people knew as a tool.");
    } else if (v.selfInterest >= 66 && v.magnanimity <= 52) {
      bits.push("The habit that grew was keeping what the season could do for you. Self-interest finished at " + v.selfInterest + " and magnanimity at " + v.magnanimity + ".");
    } else if (v.courage >= 72 && state.health <= 55) {
      bits.push("Courage finished at " + v.courage + " and the body finished " + healthLabel(state.health).toLowerCase() + ". A lot of what looked like leadership was a willingness to be hit.");
    } else if (L >= 70 && state.play >= 66) {
      bits.push("The ethical work and the football stayed close together. People could follow you, and the team still had a quarterback.");
    } else if (L >= 66 && state.play <= 54) {
      bits.push("People could trust the captain more often than they could trust the play. Those were different ethical results.");
    } else if (state.play >= 66 && L <= 54) {
      bits.push("You were easier to win with than to trust. The ethics of the position and the ethics of the scoreboard came apart.");
    } else {
      bits.push(
        "No single habit ran the year. Honesty " + v.honesty +
        ", loyalty " + v.loyalty +
        ", responsibility " + v.responsibility +
        ", courage " + v.courage +
        ", cunning " + v.cunning + "."
      );
    }
    if (v.loyalty >= 70 && v.honesty <= 45) {
      bits.push("Loyalty outran honesty. You stood with people by bending what was true.");
    } else if (v.honesty >= 70 && v.loyalty <= 48) {
      bits.push("Honesty outran loyalty. The truth was available. The room was not always glad to have you.");
    }
    return bits.join(" ");
  }

  function ethicalPeople(state) {
    const v = state.stats;
    const sentences = [];
    const quiz = choiceNamed(state, "The quiz");
    const mic = choiceNamed(state, "The microphone");
    const hotel = choiceNamed(state, "The hotel room");
    const andre = choiceNamed(state, "The test");
    const half = choiceNamed(state, "Halftime");

    if (quiz.indexOf("go with you") !== -1) {
      sentences.push("DeShawn asked you to invent a night in the film room. You went upstairs with him instead. The truth cost him games and cost the offense its best receiver. You treated his good as something other than his wish.");
    } else if (quiz.indexOf("was with you") !== -1) {
      sentences.push("DeShawn asked for a false alibi and you gave it. That protected a teammate and broke the fairness of the competition you were supposed to lead.");
    } else if (quiz) {
      sentences.push("You would not lie for DeShawn, and you would not walk him to compliance. Your name stayed off the story. The quiz did not become your problem, which was a choice about responsibility, not only about honesty.");
    }

    if (hotel.indexOf("tonight") !== -1) {
      sentences.push("Chris asked you to hide a concussion before the rivalry. You told the trainers yourself. You kept a brain injury out of a game and you did it in a way he experienced as a betrayal.");
    } else if (hotel.indexOf("Go with him") !== -1) {
      sentences.push("Chris asked you to keep the concussion secret. You would not, and you would not make him report it alone. Friendship and the truth were both still in the room when you reached the trainer.");
    } else if (hotel.indexOf("secret") !== -1) {
      sentences.push("You kept Chris's concussion off the training report because he asked. The request was real. So were the other ten people in the huddle, and the years after this season.");
    }

    if (andre.indexOf("statement") !== -1) {
      sentences.push("Andre asked a captain's word to move a party earlier than it happened. You wrote the statement. Authority became a way to falsify a test.");
    } else if (andre.indexOf("Rinaldi") !== -1) {
      sentences.push("You took Andre's test to the coach before it happened. That was loyalty to the rules of the team and disloyalty to him. Both descriptions are accurate.");
    } else if (andre.indexOf("won't lie") !== -1) {
      sentences.push("You refused to lie for Andre and refused to report him. The harm stayed where he had put it. Your hands were clean, and the test was still coming.");
    }

    if (mic.indexOf("points") !== -1) {
      sentences.push("With a camera on and the coach ten feet away, you said the calls left points on the field. Public honesty and loyalty to him could not both survive that sentence.");
    } else if (mic.indexOf("play better") !== -1) {
      sentences.push("You told the press the coach had put you in position and that you had to play better. You spent some of your own credit to cover a fault that was not only yours.");
    } else if (mic.indexOf("focused") !== -1) {
      sentences.push("You gave the press a sentence that could air anywhere. Nothing in it was a lie they could catch, and nothing in it was an account of the game.");
    }

    if (half.indexOf("Kneel by") !== -1) {
      sentences.push("After Jonah's fumble you took blame you had not earned, in front of the team, so he could stand up. Magnanimity and a useful fiction used the same sentence.");
    } else if (half.indexOf("does not give") !== -1) {
      sentences.push("You told the locker room, with Jonah listening, that this program does not give the ball away there. The standard was public. So was the shame.");
    } else if (half.indexOf("Give him room") !== -1) {
      sentences.push("You left the fumble to Jonah's position coach. Some moments belong to other adults. Some captains are simply absent when the room needs a voice.");
    }

    sentences.push("By the end of the year, honesty was " + v.honesty + " and loyalty was " + v.loyalty + ". Responsibility, the habit of owning the role when it was inconvenient, was " + v.responsibility + ".");
    return sentences.join(" ");
  }

  function ethicalRules(state) {
    const sentences = [];
    const lot = choiceNamed(state, "The lot");
    const offer = choiceNamed(state, "The offer");
    const test = choiceNamed(state, "Your number");
    const call = choiceNamed(state, "The call");
    const finale = choiceNamed(state, "Victory formation") || choiceNamed(state, "Sixty yards") || choiceNamed(state, "From the bench");

    if (lot.indexOf("Thank him") !== -1) {
      sentences.push("Harlan Voss offered money that was not a legal payment, tied to a teammate staying. You took it. Need, if your sister's tuition was the reason, was real, and it was also a lever. A leader who can be bought has answered a different question than a leader who wins.");
    } else if (lot.indexOf("tell the coach") !== -1) {
      sentences.push("You refused Voss and put the offer in front of the coach. The tackle felt that as disloyalty. The rules of the program got the truth. In a game, the excuse that you had no choice is thin. A season is not a state under threat.");
    } else if (lot.indexOf("warn the tackle") !== -1) {
      sentences.push("You refused Voss's money and warned the tackle without making an official report. You kept a teammate out of a trap and kept your name out of the file. That is a real good, and it left the institution's problem sitting there.");
    }

    if (offer.indexOf("Take it") === 0 || offer === "Take it") {
      sentences.push("You took a banned steroid. The next month of football got easier, which means the boost was a real athletic good and still the wrong kind of good. Michael Sandel's case against this kind of enhancement does not depend on the test. The performance stopped being only a gift you had and the effort you spent on it.");
    } else if (offer.indexOf("Don't") !== -1) {
      sentences.push("You turned the steroid down. Saturday stayed the body you walked in with. Refusing a boost that would have helped is an ethical result even when the record is worse for it.");
    } else if (offer.indexOf("Tell the coach") !== -1) {
      sentences.push("You reported the steroid offer. Darnell was punished and you were not enhanced. You chose the rules of the competition over a teammate's secret, and you were the reason a punishment landed on someone else.");
    }

    if (state.flags.steroidsClear) {
      sentences.push("The drug test came back clean. You kept the wins and the edge. A missed test is not a moral eraser. The month was still enhanced.");
    } else if (state.flags.confessedSteroids) {
      sentences.push("You told compliance about the steroid before they caught it, and you sat a game. The earlier wins stayed. You took a smaller penalty instead of waiting to be forced.");
    } else if (state.flags.steroidsCaught && test.indexOf("keep the test") !== -1) {
      sentences.push("You tried to keep the drug test from telling the truth, and it told the truth anyway. The drug was one wrong. Hiding it was a second. Getting caught after the second one is a failed escape, not a darker kind of excellence.");
    } else if (state.flags.steroidsCaught) {
      sentences.push("You took the test without a cover story and it came back positive. The risk you accepted when you took the drug arrived as a last-game suspension.");
    }

    if (call.indexOf("in front of me") !== -1) {
      sentences.push("When a draft advisor told you to manage the last game for your body and your percentages, you played the game in front of you. The win stayed inside the season instead of being used as a private account.");
    } else if (call.indexOf("percentages") !== -1) {
      sentences.push("You agreed to protect the body and the stat line. A job is a real good. The ethical question is whether the other ten players became the occasion for it.");
    } else if (call.indexOf("decided") !== -1) {
      sentences.push("You tried to schedule a mean in advance: compete while the game was alive, and stop spending yourself after it was decided. The last snap still had to be played one way or the other.");
    }

    if (finale.indexOf("knee") !== -1 || finale.indexOf("Knee") !== -1) {
      sentences.push("At the end, with the game already won, you kneeled. You declined a record and a highlight the win did not need.");
    } else if (finale.indexOf("record") !== -1 || finale.indexOf("Record") !== -1 || finale.indexOf("DeShawn") !== -1) {
      sentences.push("With the game already in hand, you threw the ball anyway so a record could be caught. Loyalty to a teammate's private good reopened a contest that was over.");
    } else if (finale.indexOf("reel") !== -1 || finale.indexOf("deep shot") !== -1) {
      sentences.push("You used the last moments for your own tape. The game had already given you its point. The throw was for a scoreboard that outlives the team.");
    } else if (finale.indexOf("sideline") !== -1 || finale.indexOf("out of bounds") !== -1) {
      sentences.push("On the last drive you took the slower, higher-percentage path. You wanted the win by the means the minute actually offered.");
    } else if (finale.indexOf("deep") !== -1 || finale.indexOf("Deep") !== -1) {
      sentences.push("You threw deep on the first play of the last drive. It felt like courage. It was also a shortcut past the geometry of the minute.");
    } else if (finale.indexOf("last yards") !== -1 || finale.indexOf("do not slide") !== -1) {
      sentences.push("You finished by running it yourself. The game may have needed a play. It did not need your body as the proof.");
    } else if (finale.indexOf("in his ear") !== -1) {
      sentences.push("From the bench you still coached. The captaincy survived the loss of the position.");
    } else if (finale.indexOf("process") !== -1) {
      sentences.push("After a game you did not play, you used the microphone to keep yourself in the story. Appearance did the work the snaps could not.");
    } else if (finale.indexOf("quiet") !== -1 || finale.indexOf("Stay quiet") !== -1) {
      sentences.push("You stayed quiet on the sideline and let the game belong to someone else. That can be respect. It can also be absence.");
    }

    if (!sentences.length) {
      sentences.push("The season's rules were mostly left where you found them. You neither cashed them in nor spent yourself defending them.");
    }
    return sentences.join(" ");
  }

  function ethicalBody(state) {
    const v = state.stats;
    const sentences = [];
    const down = choiceNamed(state, "Fourth and two");
    const ankle = choiceNamed(state, "The ankle");

    if (down.indexOf("sneak") !== -1) {
      sentences.push("On fourth and two you waved off the punt and ran it yourself. Two yards was a small risk, a real body, and a coach's call you overturned. Courage there was not the same thing as recklessness, and it was not obedience either.");
    } else if (down.indexOf("punt") !== -1) {
      sentences.push("On fourth and two you let the punt team come on. You trusted the call and the defense. Trust is a form of leadership. So is relief at not having to be the one who gets hit. The scoreboard cannot tell them apart.");
    } else if (down.indexOf("Jonah") !== -1) {
      sentences.push("On fourth and two you checked to Jonah and got out of the way. The aggressive play happened. The contact landed on a freshman. Strategy and courage were not the same act.");
    }

    if (ankle.indexOf("run when") !== -1) {
      sentences.push("At Calumet you stayed in on a sprain and ran when the play asked. Aristotle's word for courage past the mean is rashness. The crowd often calls it toughness. The trainer's report is the more accurate document.");
    } else if (ankle.indexOf("do not make") !== -1) {
      sentences.push("At Calumet you stayed in and refused to make yourself a runner. You protected the season without handing the game away. Prudence looked like caution to people who did not have to wake up on the ankle.");
    } else if (ankle.indexOf("Ellis") !== -1) {
      sentences.push("You came out at Calumet and gave Ellis the game. The team played a worse chance today so a body could last. Sport is chosen. Sitting out is not desertion from a war. It is still a decision about what you owe the game you volunteered for.");
    }

    if (state.flags.finalScramble && state.flags.playedHurt) {
      sentences.push("The last play was another run, after you had already played hurt. That is a habit, not a one-snap story. Boldness past the mean kept sending the same invoice.");
    } else if (state.flags.finalScramble) {
      sentences.push("The last play was a run you did not slide on. The game can ask for risk. It does not ask you to spend the body as proof that you will spend it.");
    }

    sentences.push(
      "Courage finished at " + v.courage + ". You ended the year " +
      healthLabel(state.health).toLowerCase() +
      ". A courageous quarterback in Aristotle's sense is not the one who is hit the most. He is the one who risks what the situation actually requires, and declines the risk that is only there to be seen."
    );
    return sentences.join(" ");
  }

  function ethicalHonor(state, L) {
    const v = state.stats;
    const sentences = [];
    const vote = choiceNamed(state, "The vote");

    if (vote.indexOf("wear it") !== -1 && vote.indexOf("comes next") === -1) {
      sentences.push("You claimed the captaincy. Magnanimity, for Aristotle, is claiming a great honor you are actually worthy of. Taking the C was vanity if you wanted the patch more than the work. It was proper pride if the claim was true. The rest of the season is the evidence.");
    } else if (vote.indexOf("Malik") !== -1) {
      sentences.push("You gave the C to Malik. Refusing an honor is accuracy if he was already the leader, and it is shrinking if you were worthy of it and stepped back. The vote alone cannot say which. The weeks after it can.");
    } else if (vote.indexOf("comes next") !== -1) {
      sentences.push("You took the captaincy because it would follow you into interviews and evaluations. You were honest about using the honor as a means. A captain who thinks like a prince is still an open question, because a season is not a state.");
    }

    sentences.push(
      "Magnanimity finished at " + v.magnanimity +
      ", self-interest at " + v.selfInterest +
      ", and cunning at " + v.cunning +
      ". Leader, which is a reading of those habits rather than a prize, finished at " + L + "."
    );

    if (state.flags.suspendedFinale && state.flags.suspensionReason === "steroids") {
      sentences.push("The drug test suspended you for the last game. Victor Tadros's point is that this harm needs a justification. It is not enough that you deserve to suffer, and it is not enough that the suspension might scare the next player. On his view you owed a burden to the people who lined up without the drug. The wins you already played stayed on the sheet. The burden was the game you did not get to play. A stolen edge is not a violent crime, and the penalty stayed inside the season.");
    } else if (state.flags.suspendedFinale && state.flags.suspensionReason === "andre") {
      sentences.push("You were suspended for the last game because of the statement you wrote for Andre. The punishment was not proof that your suffering was good. It was the cost of using a captain's word to falsify the conditions of the team. Tadros would call that a duty you acquired, not a spectacle of desert.");
    } else if (state.flags.suspendedFinale) {
      sentences.push("You were suspended for the last game because a booster payment and a false story landed on the same desk. Stacking those was not cunning that worked. The suspension deliberately harmed you. The justification, if it holds, is the obligation you took on toward the competition, not the idea that watching you miss the game was itself a good.");
    } else if (state.flags.confessedSteroids) {
      sentences.push("No one had to drag you into a last-game suspension. You named the steroid first and sat one Saturday. That is closer to Tadros's duty view than to retribution: a proportionate burden, taken in order to protect the game, rather than suffering imposed because it was deserved.");
    } else if (state.flags.reportedPed || state.flags.reportedAndre || state.flags.reportedBooster || state.flags.reportedChris) {
      sentences.push("You were part of how a punishment landed on someone else. Tadros argues that the state, or a program, may impose a burden when a person has acquired a duty to protect others, and that the burden has to stay proportionate. Reporting someone is not automatically righteous. It is a decision that their suffering, or their lost games, can be justified by what they owe. You decided that it could.");
    } else if (state.flags.steroidsClear || state.flags.tookMoney || state.flags.liedForDeShawn) {
      sentences.push("No formal punishment landed on you. That is an outcome, not an ethical verdict. Some of what you did would have been punishable if it had been found. Getting away changes the file. It does not change the act.");
    } else {
      sentences.push("The season ended without a suspension. The ethical record is the pattern of ordinary weeks, not a hearing. Virtue ethics cares about that pattern more than about one dramatic penalty.");
    }

    return sentences.join(" ");
  }

  function facts(state) {
    const lines = [];
    lines.push("Record: " + state.wins + "–" + state.losses + ".");
    lines.push("Health at the end: " + healthLabel(state.health) + ".");
    lines.push(eligibility(state) + ".");
    lines.push("Coach's trust finished at " + state.coachTrust + ".");
    if (state.flags.wearC) lines.push("You wore the C.");
    else lines.push("You did not wear the C. Malik Trent did, or the honor stayed a tool.");
    if (state.flags.playedHurt) lines.push("You stayed in against Calumet and ran on the ankle.");
    if (state.flags.satAnkle) lines.push("You gave the Calumet game to Ellis Moore.");
    if (state.flags.liedForDeShawn) lines.push("You covered for DeShawn Ward's quiz.");
    if (state.flags.deshawnOut) lines.push("You and DeShawn told compliance. He missed games.");
    if (state.flags.distancedDeShawn) lines.push("You refused DeShawn's story and refused to walk him upstairs.");
    if (state.flags.tookMoney) lines.push("You took Harlan Voss's offer.");
    if (state.flags.reportedBooster) lines.push("You reported the booster.");
    if (state.flags.warnedTackle) lines.push("You warned the tackle and kept the booster off the record.");
    if (state.flags.hidChris) lines.push("You kept Chris Peña's concussion off the training report.");
    if (state.flags.reportedChris) lines.push("You reported Chris Peña's concussion yourself.");
    if (state.flags.wentWithChris) lines.push("You walked Chris Peña to the trainer.");
    if (state.flags.liedForAndre) lines.push("You wrote a false statement for Andre Pell.");
    if (state.flags.reportedAndre) lines.push("You told the coach about Andre before the test.");
    if (state.flags.juiced) lines.push("You took a banned steroid.");
    if (state.flags.refusedPed) lines.push("You turned down a steroid.");
    if (state.flags.reportedPed) lines.push("You reported the steroid offer. Darnell Briggs was punished.");
    if (state.flags.confessedSteroids) lines.push("You told compliance about the steroid before the test and sat the next game.");
    if (state.flags.steroidsCaught) lines.push("A drug test came back positive. You were suspended for the last game.");
    if (state.flags.steroidsClear) lines.push("You took a steroid and the test came back clean. The boost stayed.");
    if (state.flags.finalScramble) lines.push("The last play was a run.");
    if (state.flags.suspendedFinale) lines.push("You were suspended for the last game.");
    if (state.games.some((g) => g.ellis)) lines.push("Ellis Moore started at least one game in your place.");
    return lines;
  }

  const QUESTIONS = [
    "Where did your best football decision and your best leadership decision come apart?",
    "Were you pursuing a win, the excellence of playing the game well, or a private good — your body, your name, next spring? Nguyen's achievement player wants the outcome. His striving player borrows the desire to win in order to reach something else the game makes possible.",
    "Where were you closer to Aristotle's mean — courage rather than rashness, truthfulness, magnanimity — and where were you closer to Machiavelli's toolkit of appearance, fear, and cunning? Did that toolkit fit a sport, or did it belong to a different kind of power?",
    "Your professor asked whether sport leadership is different from leadership elsewhere, and pointed you toward Paul Woodruff's The Garden of Leaders. Where did the fact that this is a game — chosen, temporary, bounded by rules — change what a good captain owed?",
    "On the steroid, if it came up: Michael Sandel argues in The Case Against Perfection that enhancement can corrupt what a performance is, even when it works and even when no one is punished. Victor Tadros argues that if we do punish, the reason cannot just be that the person deserves to suffer. Where did those two questions come apart?"
  ];

  function recapText(state) {
    const end = ending(state);
    const L = leaderScore(state);
    const lines = [];
    lines.push(state.jersey + " · Hartwell Hawks");
    lines.push(end.title);
    lines.push("");
    end.paragraphs.forEach((p) => lines.push(p, ""));
    lines.push("Leader " + L + " · Player " + state.play);
    VIRTUES.forEach((v) => lines.push(v.name + " " + state.stats[v.key]));
    lines.push("");
    facts(state).forEach((f) => lines.push(f));
    lines.push("");
    lines.push("Games");
    state.games.forEach((g) => {
      const tag = g.win ? "W" : "L";
      const who = g.ellis ? " (Ellis)" : "";
      lines.push(tag + "  Hartwell " + g.us + ", " + g.opponent + " " + g.them + who);
    });
    lines.push("");
    lines.push("How ethically you played");
    ethicalReport(state).forEach((section) => {
      if (section.heading) lines.push(section.heading);
      section.paragraphs.forEach((paragraph) => lines.push(paragraph, ""));
    });
    lines.push("Decisions");
    state.log.forEach((entry) => {
      lines.push(entry.weekLabel + " · " + entry.title + ": " + entry.choice);
      if (entry.lens) lines.push(entry.lens);
      lines.push("");
    });
    return lines.join("\n");
  }

  function play(ids) {
    let state = freshState("QUINN", true);
    const seen = [];
    ids.forEach((id) => {
      const scene = sceneAt(state);
      if (!scene) throw new Error("No scene for " + id + " after " + seen.join(">"));
      seen.push(scene.id);
      const choices = getChoices(scene, state);
      if (!choices.some((c) => c.id === id)) {
        throw new Error(scene.id + " has [" + choices.map((c) => c.id).join(", ") + "] not " + id);
      }
      state = choose(state, id);
      state = continueSeason(state);
    });
    state.seen = seen;
    return state;
  }

  window.QBEngine = {
    VIRTUES,
    QUESTIONS,
    freshState,
    leaderScore,
    healthLabel,
    eligibility,
    sceneAt,
    getChoices,
    asText,
    getGame,
    choose,
    continueSeason,
    ending,
    facts,
    ethicalReport,
    recapText,
    play
  };
})();
