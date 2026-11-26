/* Under Center — season scenes.
   Add a week by copying an object into QBScenes.
   A choice can set:
     effects: stat deltas (honesty, loyalty, courage, responsibility,
              selfInterest, cunning, magnanimity, health, coachTrust)
     swing: how much this helps the team win this week (-2 to +2)
     flags: facts later scenes and the recap can see
     lens: the philosophical tension, shown after the choice
     thinkers: course tags for the recap
   text, choices, game, and epilogue may be functions of state.
*/
window.QBScenes = [
  {
    id: "camp",
    weekLabel: "Fall camp",
    kicker: "August · Hartwell",
    title: "The vote",
    ball: 50,
    asideLabel: "If you don't follow the game",
    aside: "A captain in college football is a teammate with a letter on the jersey, not a boss. The press will call that person when the season goes wrong. The locker room may already follow someone else.",
    text: "Coach Rinaldi leaves the captains' vote with the seniors, then asks you to stay. Malik Trent, the senior linebacker, has been the loudest honest voice in the building for three years. You run the offense. The coach says the team will accept either name. He also says the person who wears the C answers for the year in public.",
    choices: [
      {
        id: "wear",
        label: "I'll wear it",
        detail: "The quarterback should be the one who answers for the season.",
        effects: { responsibility: 8, magnanimity: 7, courage: 5, selfInterest: 3 },
        flags: { wearC: true },
        thinkers: ["Aristotle"],
        result: "Rinaldi nods like the decision was already on the sheet. Malik shakes your hand and holds it a half-second longer than a formality. The C will be stitched on by Friday. You wanted it, and you think the want is earned.",
        lens: "Aristotle's magnanimous person, the great-souled one, claims great honors and is actually worthy of them. Taking the C is vanity if you want the patch more than the work. It is proper pride if the claim is true. The room will find out which one you meant, and so will you."
      },
      {
        id: "malik",
        label: "Give it to Malik",
        detail: "He already leads the team. You can lead the offense without the letter.",
        effects: { magnanimity: 5, loyalty: 8, selfInterest: -5, courage: -2, responsibility: 3 },
        thinkers: ["Aristotle"],
        result: "Malik looks surprised, then pleased in a way he tries to hide. You will still be the one with the ball. He will be the one the freshmen look at when a meeting turns ugly. Part of you is relieved. Part of you notices the relief and does not like it.",
        lens: "Refusing an honor can be accuracy, if Malik is the leader the room already has. Aristotle also names a vice, pusillanimity, for the person who is worthy of more than he claims and shrinks. The same sentence can be either one. Modesty does not settle it."
      },
      {
        id: "resume",
        label: "I'll take it. It matters for what comes next",
        detail: "You say the captaincy will follow you into interviews and evaluations.",
        effects: { cunning: 10, selfInterest: 10, magnanimity: -8, honesty: 3, responsibility: -2 },
        thinkers: ["Machiavelli"],
        result: "The coach writes your name down without comment on the reason. You were straight with him about the use of the honor. That is a kind of honesty. It is also a decision to treat the role as a means.",
        lens: "Machiavelli treats reputation as an instrument of power, not as a trophy you must deserve before you pick it up. Saying the motive out loud is cleaner than pretending the letter is only a burden. A captain who thinks like a prince is still an open question. A season is not a state."
      }
    ]
  },
  {
    id: "northridge",
    weekLabel: "Week 1",
    kicker: "Saturday · Northridge",
    title: "Fourth and two",
    ball: 62,
    broadcast: { down: "4th & 2", qtr: "Q4", clock: "2:11", spot: "OPP 42", note: "Up 3" },
    asideLabel: "If you don't follow the game",
    aside: "Fourth down is your last try to move the ball ten yards and keep the drive. A punt gives the ball to the other team, usually farther from your end zone, and trusts your defense. A sneak is a short rush by the quarterback behind the center. It needs two yards. It also needs your body.",
    game: { opponent: "Northridge", short: "NRDG", rating: 36 },
    text: "You are up three. Coach sends out the punt team. From the line, the middle of Northridge's defense looks soft, a gap big enough to fall through. Two yards and you can kneel the game out. Fail, and they get the ball in your territory with time to take the lead. Rinaldi already made the call.",
    choices: [
      {
        id: "sneak",
        label: "Wave off the punt and sneak it",
        detail: "You check the play and run it yourself.",
        effects: { courage: 8, health: -12, coachTrust: -6, responsibility: 2 },
        swing: 2,
        thinkers: ["Aristotle"],
        result: "You get under center, clap the punt team off, and lower your shoulder. The two yards are there. So is a helmet in your ribs. You get up slower than you went down. Rinaldi says nothing on the sideline. Monday he will.",
        lens: "Courage, for Aristotle, sits between cowardice and rashness. Two yards is a small risk, and it is still a real body, and it is still a coach's call you overturned. Responsibility here splits: to the person in charge, and to the game in front of you."
      },
      {
        id: "punt",
        label: "Let the punt team come on",
        detail: "Trust the call. Trust the defense.",
        effects: { coachTrust: 7, responsibility: 5, courage: -5 },
        swing: -1,
        thinkers: ["Aristotle", "Sport"],
        result: "The punt is high and the returner fair-catches. You watch the defense the way a captain is supposed to, hands on hips, no heroics available. It feels thin. It is also what the coach asked, and the game is still yours to finish.",
        lens: "Leaving the decision where someone else put it can be trust, which is a kind of leadership, or relief, which is a way out of the play. The scoreboard cannot tell those apart. Sporting excellence includes knowing when the clever play is not yours to call."
      },
      {
        id: "check",
        label: "Check it to Jonah and get out of the way",
        detail: "The aggressive play, without the hit landing on you.",
        effects: { cunning: 5, courage: -2, magnanimity: -4, loyalty: 2 },
        swing: 1,
        thinkers: ["Machiavelli", "Sport"],
        result: "You signal the run. Jonah Ellison, the freshman, hits the hole and makes the yards with room to spare. He hands you the ball to spike. You do it. The spike looks like leadership on the broadcast. You know who took the contact.",
        lens: "A fake, a check, a path that uses someone else's body: football already rewards deception inside the rules. That cunning is part of the game, closer to strategy than to a lie. The leftover question is who the cleverness was for."
      }
    ]
  },
  {
    id: "brigid",
    weekLabel: "Week 2",
    kicker: "Wednesday · before St. Brigid",
    title: "The quiz",
    ball: 30,
    asideLabel: "If you don't follow the game",
    aside: "You do not need the honor-code process to feel the bind. Your best receiver is asking for a story. The story is false. He is also the person you throw to when a play breaks.",
    game: { opponent: "St. Brigid", short: "STB", rating: 50 },
    text(state) {
      return "DeShawn Ward waits in your car outside the library. A classmate told an advisor that someone else submitted an online quiz for him. He says it happened once, in September. If he tells compliance, he will miss games. He asks you to say, if anyone calls, that he was with you in the film room that night. He was not. " + (state.flags.wearC ? "The C is already on your jacket." : "You are still the quarterback they will ask.");
    },
    epilogue(state) {
      if (state.flags.deshawnOut) {
        return "Without DeShawn, the throws have to go to routes that are almost right. St. Brigid's corners are ordinary. Your timing with them is worse.";
      }
      if (state.flags.liedForDeShawn) {
        return "DeShawn plays loose, the way people play when a fear has been moved onto someone else. You do not.";
      }
      return "He plays. The two of you run the offense like people who have agreed not to have a conversation.";
    },
    choices: [
      {
        id: "cover",
        label: "I was with you",
        detail: "You agree to the story.",
        effects: { loyalty: 10, honesty: -12, cunning: 4, responsibility: -6 },
        swing: 1,
        flags: { liedForDeShawn: true },
        thinkers: ["Aristotle"],
        result: "You tell him you were in the film room. The sentence is short. He sleeps that night, which you can tell from the way he jokes at Thursday's practice. You lie awake doing the math on a quiz you did not take.",
        lens: "Loyalty to a person and truth about a deed ask for different actions. Covering for him protects a teammate and breaks the fairness of the competition you are supposed to lead. Aristotle treats truthfulness as a feature of character. Friendship, in his account, wants the friend's good, not only the friend's wish."
      },
      {
        id: "confess",
        label: "I'll go with you, and we tell them",
        detail: "He misses time. You do not invent a night in the film room.",
        effects: { honesty: 12, responsibility: 8, loyalty: -3, courage: 5 },
        swing: 0,
        flags: { deshawnOut: true },
        thinkers: ["Aristotle", "Sport"],
        result: "You go up the stairs with him. He tells it, and then tells it again to a second office. He will miss this week and the next. He does not thank you. He also does not ask you to leave.",
        lens: "Telling the truth here has a price the team will pay on Saturday, and a price DeShawn cannot get back. A person aiming at moral purity might find that cost easy. You still have a game. Goodness in a sport is not the same errand as goodness with no scoreboard attached. Your professor's warning about moral sainthood sits on this staircase."
      },
      {
        id: "distance",
        label: "Don't tell me anything else",
        detail: "No false story. No walk upstairs either.",
        effects: { cunning: 8, honesty: -3, loyalty: -7, responsibility: -5 },
        swing: 0,
        flags: { distancedDeShawn: true },
        thinkers: ["Machiavelli"],
        result: "You tell him to get out of the car before he says anything else you would have to repeat. He looks at you like you found a third door. The door is smaller than it looked. He plays Saturday. Neither of you mentions the library.",
        lens: "Machiavelli's fox survives by managing what he is known to know. Staying out can keep a reputation clean without quite lying. It can also be a failure of responsibility that never raises its voice. Sometimes it sounds like a car door."
      }
    ]
  },
  {
    id: "easton",
    weekLabel: "Week 3",
    kicker: "Monday · media, then Easton",
    title: "The microphone",
    ball: 48,
    asideLabel: "If you don't follow the game",
    aside: "A press conference is part of the job. The clip will outlive the question. Your coach is close enough to hear which version of him you are willing to put on camera.",
    game: { opponent: "Easton Tech", short: "EST", rating: 52 },
    text: "A reporter asks whether Coach Rinaldi's play-calling is too timid for a team with your arm. The camera light is on. The coach is ten feet away, studying a sheet of paper he is not reading. You can feel the assistant sports-information director willing you toward a sentence that will not become a headline.",
    choices: [
      {
        id: "blunt",
        label: "Say we left points on the field",
        detail: "The calls were safe. You think the team is better than the calls.",
        effects: { honesty: 10, courage: 4, coachTrust: -12, responsibility: 2, magnanimity: 2 },
        swing: 0,
        thinkers: ["Aristotle", "Sport"],
        result: "You say it plainly. A few heads come up in the back of the room. Rinaldi folds the paper. Practice on Tuesday has a new temperature. The plays do not get braver. The silences do.",
        lens: "Honesty with a public and loyalty to a coach are both real obligations, and they conflict in one sentence. Leadership in sport is performed for people who do not share the locker room. That is one way it differs from leading a private group of friends. The camera does not create the duty. It raises the price."
      },
      {
        id: "shield",
        label: "Coach put us in position. I have to play better",
        detail: "You take a share of a fault that was not only yours.",
        effects: { loyalty: 7, magnanimity: 8, honesty: -2, coachTrust: 8, selfInterest: -3 },
        swing: 1,
        thinkers: ["Aristotle"],
        result: "You hear yourself do it, smooth and usable. Rinaldi nods, the small nod of a man who has been spared. In the car you are not sure you were generous or just useful. The clip is kind. Kind is not the same as accurate.",
        lens: "Taking more blame than you earned can be magnanimity: you are large enough to spend credit. Aristotle's great-souled person is accurate about his worth, not humble for an audience. The same gesture can be a performance. One press conference will not tell you which habit you just started."
      },
      {
        id: "blank",
        label: "We're focused on this week",
        detail: "A sentence that can air anywhere, and says nothing.",
        effects: { cunning: 8, honesty: -5, magnanimity: -3, selfInterest: 6 },
        swing: 0,
        thinkers: ["Machiavelli"],
        result: "You give them the sentence. The reporter smiles the way people smile at a locked door. The clip is twelve seconds and will bother no one. You were competent. Competence at saying nothing is a skill, and you can feel it settle in.",
        lens: "In The Prince, a ruler should appear merciful, faithful, and upright, be those things when he can, and know how not to be when the times make goodness expensive. A press conference is almost entirely appearance. Losing a news cycle is not the same as losing a state. The tool may be sharper than the problem."
      }
    ]
  },
  {
    id: "ankle",
    weekLabel: "Week 4",
    kicker: "Saturday · Calumet",
    title: "The ankle",
    ball: 44,
    broadcast: { down: "2nd & 7", qtr: "Q3", clock: "8:40", spot: "OWN 37", note: "Tied" },
    asideLabel: "If you don't follow the game",
    aside: "A slide is how a quarterback goes to the ground on purpose, to avoid a bigger hit. This one arrived late. A sprain can be played on. One cut on a bad ankle can turn a Saturday into a month.",
    game: { opponent: "Calumet", short: "CAL", rating: 50 },
    text: "A defender rolls you up on a slide that was supposed to be the safe ending of the play. The ankle swells before the cart arrives. The trainer says sprain, not break. You can go back in. She also says one plant the wrong way and this becomes more than one Saturday. Calumet tackles like the whistle is a rumor. The next drive needs a quarterback who can move, or one who is willing to pretend.",
    epilogue(state, choice) {
      if (choice.id === "sit") {
        return "Ellis Moore takes the snaps. He is earnest, and he is late on the throw that would have been your first read. You hear the game through a headset. You cannot reach it.";
      }
      if (choice.id === "runhurt") {
        return "You make two third downs with your legs. By the fourth quarter you are handing the ball off because the ankle will not plant. The stat sheet will call it toughness. The trainer calls it a decision.";
      }
      return "You slide early, throw the ball away once, and win the downs with your arm. Calumet's crowd boos what looks like caution. Your trainer looks less angry than she did at the cart.";
    },
    choices: [
      {
        id: "runhurt",
        label: "Stay in and run when the play asks",
        detail: "The team needs the quarterback it planned for, ankle included.",
        effects: { courage: 10, health: -36, responsibility: -2, selfInterest: -2 },
        swing: 2,
        flags: { playedHurt: true },
        thinkers: ["Aristotle"],
        result: "You jog out, which is already a small lie, and you play. The first scramble gains twelve. The second gains a first down and a sound you feel in your teeth. You stay in anyway.",
        lens: "Aristotle is plain that the rash person is not courageous. Running toward harm to prove you will not flinch misses the mean, even when a stadium loves the proof. From the sideline, the mean and the rash play can look identical. That is why the virtue is a habit of judgment, not a highlight."
      },
      {
        id: "manage",
        label: "Stay in and do not make yourself a runner",
        detail: "Throw it. Slide early. Leave the hero runs to someone with two ankles.",
        effects: { responsibility: 7, courage: 3, cunning: 2, health: -8 },
        swing: 1,
        thinkers: ["Aristotle"],
        result: "You tell the line you will get the ball out. You do. One time the pocket breaks and every instinct says run, and you throw it into the grass instead. The punt team comes on. The ankle is angry and still attached to a season.",
        lens: "Practical wisdom is the virtue that finds the mean in a particular case. Avoiding contact is not automatically fear. In a game, the aim is the play, not a proof of toughness. Prudence can look like caution to people who do not have to wake up on the ankle."
      },
      {
        id: "sit",
        label: "Come out and give Ellis the game",
        detail: "The backup has been waiting two years for a reason.",
        effects: { courage: -8, health: 8, responsibility: 3, selfInterest: 6, loyalty: 2, coachTrust: 2 },
        swing: -2,
        flags: { satAnkle: true },
        thinkers: ["Aristotle", "Sport"],
        result: "You hand Ellis the wristband. Your hands are shaking a little, from pain or from the size of the empty field, and you decide not to sort out which. The trainer wraps the ankle like a verdict.",
        lens: "Sitting out protects a body you will need, and it hands the team a worse chance today. Because sport is chosen, the old comparison between courage and a battlefield is imperfect. No one is drafted into a college game. The decision is more yours, not less. A moral saint might not have suited up. You did. The question is what you owe the game you chose."
      }
    ]
  },
  {
    id: "vial",
    weekLabel: "After Calumet",
    kicker: "Monday · the training room",
    title: "The offer",
    ball: 36,
    asideLabel: "If you don't follow the game",
    aside: "A banned performance-enhancing drug can make a player stronger and help a body bounce back. It is against the rules of the sport. Programs test for it. A positive test can mean you sit out games. This choice does not depend on knowing a name, a dose, or how a test is beaten.",
    text(state) {
      const ankle = state.health <= 78
        ? "Your ankle is still taped. He nods at the tape like it is the reason he came."
        : "You are healthy enough that this is not about getting back on the field. It is about being more than the quarterback you already are.";
      return "Darnell Briggs, a junior lineman, waits until the trainers leave. He says he can get you a steroid. It is banned. He says it will make the next month feel easier in your arm and in your legs, and that Saturday will show it. He also says a test is coming, and that the test is a real chance of getting caught. " + ankle;
    },
    choices: [
      {
        id: "use-ped",
        label: "Take it",
        detail: "A better month, and a real chance the test finds it.",
        effects: { selfInterest: 8, cunning: 6, honesty: -10, responsibility: -8, play: 4 },
        flags: { juiced: true },
        thinkers: ["Sandel", "Nguyen"],
        result: "You tell him yes. The weeks after that, the ball comes out cleaner and the hits cost less than they should. The boost is not imaginary. Neither is the test he mentioned. The wins you earn with it will stay on the sheet unless someone takes them off.",
        lens: "Michael Sandel, in The Case Against Perfection, argues that the problem with enhancement is not only the broken rule or the chance of being caught. Athletic achievement is supposed to display a gift you were given and the effort you spent cultivating it. A steroid lets the will override that gift. The performance can be better and still be a worse example of the activity. C. Thi Nguyen's point sits beside that: the game is valuable because of the kind of trying it asks for. Changing the body with a banned drug steps outside that trying. The punishment, if it comes, is a second question."
      },
      {
        id: "refuse-ped",
        label: "Don't take it",
        detail: "Play the month with the body you have.",
        effects: { honesty: 3, responsibility: 4, courage: 2 },
        flags: { refusedPed: true },
        thinkers: ["Sandel", "Sport"],
        result: "You tell Darnell no, and you tell him not to explain it again. He shrugs like a man who has heard that before and will hear it again from someone else. Saturday will be the arm you walked in with.",
        lens: "Refusing the boost leaves a real edge on the table. Sandel's claim is that the edge is the wrong kind of good. Even a steroid no test could see would change what a win is displaying: less a cultivated gift, more a product of the drive to master the body past the point of the game. In a sport, that drive is not a duty. The game already has a shape, and the shape includes the limits."
      },
      {
        id: "report-ped",
        label: "Tell the coach what he offered",
        detail: "Darnell faces the program. You do not take the drug.",
        effects: { honesty: 8, responsibility: 8, loyalty: -6, courage: 5, coachTrust: 4 },
        flags: { reportedPed: true },
        thinkers: ["Tadros", "Aristotle"],
        result: "You tell Rinaldi before practice. Darnell is pulled out of the building that afternoon. The line takes it the way a line takes a captain who turned a teammate in. You do not get the month he promised. He gets a punishment.",
        lens: "Victor Tadros argues that punishment is hard to justify because it deliberately harms someone. Retributivism says the harm is fitting because wrongdoers deserve to suffer. Consequentialism says the harm is justified when it deters and protects. Tadros rejects both as a full account. On his duty view, a person who does a serious wrong acquires an obligation to bear a burden that helps protect others from that kind of wrong. The suffering is not good in itself. Reporting Darnell hands him to that kind of burden. You still have to ask whether the burden is proportionate, and whether it was yours to trigger."
      }
    ]
  },
  {
    id: "booster",
    weekLabel: "Week 5",
    kicker: "Friday · before Holloway",
    title: "The lot",
    ball: 22,
    asideLabel: "If you don't follow the game",
    aside: "College players can be paid in some legal ways. What is being offered here is not described as one of those ways. The transfer portal is the system that lets a player leave for another school. A booster is a wealthy supporter, not a coach.",
    game: { opponent: "Holloway", short: "HOL", rating: 53 },
    text: "Harlan Voss is waiting by a car that costs more than your parents' house. He is friendly in a way that has paperwork under it. He can arrange a local-ambassador payment that would cover your sister's tuition. He hopes your left tackle, who worked for him last summer, feels supported enough not to enter the portal. He does not quite say the money is for the tackle staying. He does not quite not say it.",
    choices: [
      {
        id: "take",
        label: "Thank him and take the offer",
        detail: "Your sister's tuition is not a metaphor. Neither is the favor.",
        effects: { selfInterest: 12, cunning: 7, honesty: -12, responsibility: -8, coachTrust: -4 },
        swing: 0,
        flags: { tookMoney: true },
        thinkers: ["Machiavelli"],
        result: "You shake his hand. The number he texts later is large enough to make the parking lot feel smaller. Your sister will be fine this semester. The tackle slaps your shoulder pad on Saturday like a man whose rent has been handled. You do not ask him what he knows.",
        lens: "This is the princely temptation in a parking lot. Machiavelli's necessity is about holding a state together when other people will not be good. Your sister's tuition is a real need, and it is also being used as a lever. A leader who cannot be bought is a different question from a leader who wins."
      },
      {
        id: "report",
        label: "Refuse, and tell the coach before practice",
        detail: "Put the offer where the program has to see it.",
        effects: { honesty: 10, responsibility: 10, courage: 6, loyalty: -4, coachTrust: 5 },
        swing: -1,
        flags: { reportedBooster: true },
        thinkers: ["Sport", "Aristotle"],
        result: "Rinaldi listens with his eyes half shut, then calls a number you do not see. By night the tackle has heard a version of the story. He does not speak to you in stretch lines. He plays anyway. The blocks are legal and a half-count late.",
        lens: "Responsibility to the rules of a practice can cost you a teammate who wanted a softer captain. Leadership in sport may differ from leadership in politics here: the good of a team is a season, not the survival of a city. The excuse of necessity is thinner on a field than it is in a state under threat. Paul Woodruff's question, by way of your professor, is whether the ethics travel."
      },
      {
        id: "warn",
        label: "Refuse the money and warn the tackle",
        detail: "Keep him out of the trap. Keep your name out of a report.",
        effects: { loyalty: 6, honesty: 4, cunning: 4, responsibility: 1 },
        swing: 0,
        flags: { warnedTackle: true },
        thinkers: ["Aristotle", "Machiavelli"],
        result: "You find the tackle by the laundry bins and tell him Voss is buying something, and that the something might be him. He swears, then thanks you, then asks if you told coach. You say no. Both of you stand with that for a moment, and then you go to meetings.",
        lens: "There is a space between informing and conspiring. Whether you found the mean depends on what a captain owes the institution, and what he owes the person at the next locker. The fox would approve of staying off the report. Aristotle would ask whether the institution's good was yours to set down."
      }
    ]
  },
  {
    id: "fumble",
    weekLabel: "Week 6",
    kicker: "Saturday · Redding State",
    title: "Halftime",
    ball: 78,
    broadcast: { down: "Halftime", qtr: "HT", clock: "0:00", spot: "Locker", note: "Down 7" },
    asideLabel: "If you don't follow the game",
    aside: "A fumble on the goal line means the ball was turned over one play before a touchdown. The other team then scored. Halftime is the only pause long enough for someone to speak to him before you have to go back out.",
    game: { opponent: "Redding State", short: "RED", rating: 55 },
    text: "Jonah Ellison fumbles on the goal line, and Redding scores the other way. He sits at his locker with his helmet still on. The room is loud everywhere except around him. Coach is in the trainers' room, furious at an official, not yet at the freshman. Someone has about four minutes to decide what kind of team walks back out.",
    choices: [
      {
        id: "lift",
        label: "Kneel by his locker and give him the next drive",
        detail: "In front of the team, you put the mistake somewhere he can stand up from.",
        effects: { magnanimity: 10, loyalty: 8, responsibility: 6, courage: 4, honesty: -2 },
        swing: 1,
        thinkers: ["Aristotle"],
        result: "You kneel, which makes you shorter than a freshman who is trying not to cry in a helmet. You tell the room you called the run into a bad look. You did not. Jonah knows you didn't. He stands up anyway.",
        lens: "Spending credit you did not owe can be magnanimity, the largeness of someone secure enough to give blame away. It can also be a lie told for morale. Virtue ethics does not separate those by the wording. It separates them by the habit you are building, and by whether you need the room to see you being large."
      },
      {
        id: "fear",
        label: "This program does not give the ball away there",
        detail: "Say it so the room hears it, and so he does.",
        effects: { courage: 3, loyalty: -8, cunning: 8, responsibility: 3, magnanimity: -5 },
        swing: 1,
        thinkers: ["Machiavelli"],
        result: "The sentence lands. Jonah's eyes go flat in the useful way, or the frightened way. The third quarter he plays small. The fourth he plays angry. Fear works until it doesn't, and you do not get to pick the quarter.",
        lens: "Machiavelli's claim, often shortened past its nuance, is that if you cannot be both loved and feared, fear is more reliable, because it depends on you rather than on other people's affection. A locker room is not a principality. Players can transfer. They can also run harder for someone they do not want to disappoint. Sport tests whether the political advice survives contact with peers who can leave."
      },
      {
        id: "space",
        label: "Give him room and let his coach handle it",
        detail: "Not every wound in your presence is yours to dress.",
        effects: { responsibility: -7, magnanimity: -6, courage: -3, selfInterest: 3 },
        swing: -1,
        thinkers: ["Aristotle"],
        result: "You re-tape your wrists. The running-backs coach arrives late and says something short and professional. Jonah nods. Whether he is fine is a fact you chose not to learn before the third quarter.",
        lens: "Not every harm in front of you is yours to repair. Captains who believe otherwise crowd out other adults and exhaust themselves. Captains who believe it too quickly are absent at the moment the job has a shape. Practical wisdom includes knowing whose moment it is."
      }
    ]
  },
  {
    id: "rivalry",
    weekLabel: "Week 7",
    kicker: "Thursday night · Marrow Bay",
    title: "The hotel room",
    ball: 50,
    broadcast: { down: "Rivalry", qtr: "Thu", clock: "Night", spot: "Hotel", note: "Marrow Bay" },
    asideLabel: "If you don't follow the game",
    aside: "A concussion is a brain injury. The protocol keeps a player out until the symptoms clear. The center is the player who snaps the ball to you. A bad snap ends the play before it starts. Your center is also your roommate.",
    game: { opponent: "Marrow Bay", short: "MRW", rating: 62 },
    text(state) {
      const tape = state.health <= 78 ? " Your own ankle is still taped. He looks at the tape, then at you, and asks anyway." : "";
      return "Chris Peña sits on the edge of the hotel bed in his travel sweats and tells you he has been dizzy since Tuesday's contact drill. He has not told the trainer. Four years, he says. He is not missing this one. If he reports a concussion he watches the rivalry from a suite. He asks you not to be the reason." + tape;
    },
    epilogue(state) {
      if (state.flags.hidChris) {
        return "He starts. On the second series the snap comes in early, then he walks toward the wrong huddle. The trainer gets him off. He is talking, and not about the play. You watch it on the scoreboard replay and wish you had not needed the replay.";
      }
      if (state.flags.wentWithChris) {
        return "The backup center's first snap is low. The second is a football. Chris watches from a box with you only until kickoff, then stays up there. On the bus he lets you sit down.";
      }
      return "Chris does not start. The backup is brave and a little lost. On the bus Chris says you did the right thing, and that he does not want to sit with you. Both sentences sound true.";
    },
    choices: [
      {
        id: "report-chris",
        label: "Tell the trainers tonight",
        detail: "The protocol is the point of having trainers.",
        effects: { honesty: 8, responsibility: 12, loyalty: -8, courage: 5 },
        swing: 0,
        flags: { reportedChris: true },
        thinkers: ["Aristotle"],
        result: "You knock on the trainer's door yourself. Chris looks at you once in the hallway, a look with the friendship still in it and the friendship leaving. They hold him out before he finishes describing the dizziness.",
        lens: "You can prevent a harm here, and the person at risk has asked you not to. Friendship that requires you to help a friend hide a brain injury has come loose from his good. It is still a betrayal he can feel. Competing obligations do not become simple because one of them is heavier. Moral responsibility includes what you enable, not only what you do with your own hands."
      },
      {
        id: "hide",
        label: "Keep the secret",
        detail: "He is an adult. He asked. It is his rivalry game too.",
        effects: { loyalty: 10, honesty: -12, responsibility: -10 },
        swing: -1,
        flags: { hidChris: true },
        thinkers: ["Aristotle"],
        result: "You tell him you won't be the one who reports it. He sleeps. You listen to him breathe the way you have for two years, and you add a new job to the night: listening for whether the breathing sounds right.",
        lens: "Loyalty is doing real work in a friendship, and it is not an unlimited pass. Keeping the secret treats him as the owner of the risk. It also treats the other ten people in the huddle, and the years after this season, as less real than his request. Aristotle's friend wants the friend to live well, which is a harder assignment than doing what he asked."
      },
      {
        id: "go-with",
        label: "Go with him to the trainer",
        detail: "You will not keep it, and you will not make him walk down alone.",
        effects: { honesty: 10, responsibility: 10, loyalty: 4, courage: 7, magnanimity: 5 },
        swing: 0,
        flags: { wentWithChris: true },
        thinkers: ["Aristotle"],
        result: "You tell him you won't hold the secret, and that you will stand in the room while he says it. He is angry between the ice machine and the elevator. He is less angry when the trainer opens the door. He still does not play.",
        lens: "This is an attempt at the mean: you do not abandon him to the report, and you do not abandon the truth to the friendship. Practical wisdom is not a compromise that splits the difference down the middle. It is the action that fits the case. The bus ride is where you learn whether you found it."
      }
    ]
  },
  {
    id: "pedtest",
    weekLabel: "The test",
    kicker: "Tuesday · week of Kessler",
    title: "Your number",
    ball: 14,
    when: (s) => !!s.flags.juiced && !s.flags.confessedSteroids && !s.flags.steroidsCaught,
    asideLabel: "If you don't follow the game",
    aside: "A positive test can bench you. Coming forward first is still a punishment, usually a smaller one. Trying to hide a test is a second decision, not a medical procedure. The result of the test depends on your name, so a classmate who chose the same option can get the other result.",
    text: "Compliance posts the list at noon. Your number is on it. The steroid is still in the month you are playing. You can walk in and tell them before the sample, say nothing and take the test, or try to keep the result from being true. Kessler is Saturday either way.",
    choices: [
      {
        id: "confess-ped",
        label: "Tell them before the test",
        detail: "You sit the next game. You are not suspended for the last one.",
        effects: { honesty: 10, responsibility: 10, courage: 6, selfInterest: -4 },
        flags: { confessedSteroids: true, outNext: true },
        thinkers: ["Tadros"],
        result: "You tell the compliance officer what you took, before anyone asks the cup to say it. They hold you out of Kessler. Ellis will start. The last game is still yours if the season gets that far. The wins you already played on it stay where they are.",
        lens: "Tadros's duty view says a wrong can create an obligation to bear a burden for the people you exposed to it. Coming forward is one way of taking that burden instead of waiting to be made to suffer. The suffering is still real: you lose a Saturday. It is not justified by the idea that your pain is good in itself, which is the retributivist claim he rejects. It is also smaller than a last-game suspension. Proportionality is part of his account. A stolen edge in a game is not a violent crime, and the burden should not pretend that it is."
      },
      {
        id: "wait-test",
        label: "Say nothing and take the test",
        detail: "Keep the boost unless the result comes back positive.",
        effects: { cunning: 2, responsibility: -3 },
        thinkers: ["Tadros", "Sandel"],
        result(state) {
          if (state.flags.steroidsCaught) {
            return "The sample comes back positive. The boost was real, and so is the bill. You are suspended for the last game. The wins already played stay on the record. Kessler you can still play. After that, the season finishes without you in the huddle.";
          }
          return "The sample comes back clean. You keep the month. The boost does not leave your arm because a lab missed it. Nobody is punished. The question Sandel asked does not need a positive test in order to remain.";
        },
        lens(state) {
          if (state.flags.steroidsCaught) {
            return "Tadros starts from a plain fact: punishment deliberately harms, so the harm needs a justification. It is not enough to say you deserve to suffer, as retributivism does, and it is not enough to say the suspension will scare the next player, which is the consequentialist hope. On the duty view, you acquired an obligation to the people who were playing the game without the drug. Sitting the last game is a burden tied to that obligation. The suffering is the cost of the duty, not something good on its own. Sandel's point remains the other half: the games you already won were enhanced, and a suspension does not turn them back into gifts.";
          }
          return "You took the risk and it broke your way. A consequentialist might say there is nothing left to do, because the deterrence never fired and the outcome was a win. Sandel would say the clean test is not a moral eraser. The Case Against Perfection is about the kind of achievement the drug replaced, not about whether the lab caught you. Tadros's question about punishment does not arise, because no one is being harmed as a penalty. That absence is part of the result.";
        }
      },
      {
        id: "mask-test",
        label: "Try to keep the test from telling the truth",
        detail: "A second wrong, on top of the drug. The chance of getting caught goes up.",
        effects: { cunning: 8, honesty: -8, responsibility: -6 },
        thinkers: ["Tadros", "Machiavelli"],
        result(state) {
          if (state.flags.steroidsCaught) {
            return "You try to bury the result, and the result does not stay buried. The test is positive, and the cover is now part of the file. You are suspended for the last game. Getting caught this way is a worse fact than the drug alone, because you refused the smaller burden and reached for a lie.";
          }
          return "You try to bury the result, and this time the file stays quiet. The boost continues. You have added a deception to the drug and paid nothing visible for either one.";
        },
        lens(state) {
          if (state.flags.steroidsCaught) {
            return "Tadros thinks a further wrong can deepen the duty, and that the burden should still be proportionate. Hiding the test is not the same act as taking the drug. It is a refusal to bear even the chance of the burden. The suspension is heavier in the story people will tell, even though the games you miss are the same last game. Machiavelli's fox tries not to be caught. Being caught after the second lie is a failed piece of cunning, not a darker kind of excellence. The suffering still is not good in itself.";
          }
          return "The fox got out. Tadros would not call that a justification. A duty you successfully dodge is still a duty on his view. Consequentialism has a harder time complaining, because no harm was imposed and no example was made. Sandel does not need the example. The month was enhanced whether the test knows it or not.";
        }
      }
    ]
  },
  {
    id: "kessler",
    weekLabel: "Week 8",
    kicker: "Tuesday · then Kessler",
    title: "The test",
    ball: 40,
    asideLabel: "If you don't follow the game",
    aside: "A failed team drug test can bench a player. Hosting recruits at the wrong kind of party is a separate violation. He is asking you to put your name on a timeline you know is false, because a captain's word travels.",
    game: { opponent: "Kessler", short: "KES", rating: 52 },
    afterGame(state) {
      const inTitle = state.wins >= 5;
      if (inTitle && state.flags.suspendedFinale) {
        return "Hartwell is in the Lakes Championship. You will watch it. Compliance was clear, and so is the bracket.";
      }
      if (inTitle) return "The league calls that night. Lakes Championship. Marrow Bay, again.";
      if (state.flags.suspendedFinale) {
        return "Senior Day is next, and you will not be in the huddle. The hearing is scheduled for the week after.";
      }
      return "The championship field is set without you. Next week is Senior Day. The last home crowd, and no trophy on the table.";
    },
    text(state) {
      const sit = state.flags.outNext
        ? " You are already sitting Saturday because of the steroid. He asks anyway."
        : "";
      return "Andre Pell finds you after lifting, still in his socks, and shuts the weight-room door with his heel. He is going to fail Thursday's test. He was also at a party with two prospects. He asks you to tell compliance the party was over before the recruits arrived. It was not. You're the captain, he says. They'll believe you. If they check the phones, your name is on the lie." + sit;
    },
    choices: [
      {
        id: "cover-andre",
        label: "Give him the statement",
        detail: "Write down a night that ended earlier than the one you remember.",
        effects: { loyalty: 8, honesty: -14, cunning: 3, responsibility: -8 },
        swing: 0,
        flags: { liedForAndre: true },
        thinkers: ["Machiavelli", "Aristotle"],
        result: "You write it because a spoken lie felt too small for the size of the favor. The page makes it worse, which you notice, and you hand it to him anyway. He says your name the way people say a locked door they have a key to.",
        lens: "Putting it in writing is the moment cunning becomes a record. Machiavelli's fox prefers not to be caught. Aristotle's account of voluntary action is simpler and harder: you knew what you were doing, and you did it. Loyalty that asks you to falsify a timeline is loyalty to a person's escape, not to his good or the team's."
      },
      {
        id: "refuse-andre",
        label: "I won't lie for you",
        detail: "Say that, and stop. Do not walk it to the coach either.",
        effects: { honesty: 7, loyalty: -5, responsibility: 3, courage: 3, cunning: 2 },
        swing: 0,
        thinkers: ["Aristotle", "Machiavelli"],
        result: "You say it at a volume that will not carry to the hallway. Andre stares at you like he is recalculating a friendship. He leaves. You do not know whether he will find another story. You know you will not be in it.",
        lens: "Refusing the lie without reporting him keeps your hands off the page and leaves the harm where he put it. That can be a mean between betrayal and conspiracy. It can also be the fox's version of virtue: you declined the risk and declined the responsibility. The test will still happen on Thursday."
      },
      {
        id: "report-andre",
        label: "Go to Coach Rinaldi before the test",
        detail: "Andre loses the game. The team hears who told.",
        effects: { honesty: 8, responsibility: 10, loyalty: -10, courage: 6, magnanimity: 2, coachTrust: 4 },
        swing: -1,
        flags: { reportedAndre: true },
        thinkers: ["Aristotle", "Machiavelli"],
        result: "You tell the coach before you lose the nerve to phrase it well. Andre is held out. By evening the linebackers have a word for you, and the word is snitch. They still line up on Saturday. A little slower.",
        lens: "A captain stands between the team and the rules that make it a team rather than a private club. Reporting him is loyalty to the practice and disloyalty to the person. Machiavelli would ask whether you can afford their resentment. Aristotle would ask what kind of character hands a friend to a punishment, and what kind keeps the secret."
      }
    ]
  },
  {
    id: "advisor",
    weekLabel: "The last week",
    kicker: "Wednesday · before the last game",
    title: "The call",
    ball: 18,
    when: (s) => !s.flags.suspendedFinale && s.health > 25,
    asideLabel: "If you don't follow the game",
    aside: "A draft advisor helps players think about a professional career. Completion percentage is the share of your throws that are caught. A clean stat line can move money. It can also change which throws you are willing to attempt.",
    text(state) {
      const stake = state.wins >= 5
        ? "The championship is Saturday."
        : "Senior Day is Saturday. There is no title attached, which he treats as useful information.";
      const body = state.health <= 78
        ? "He has seen the ankle on the injury report."
        : "He likes the tape and wants the medical file to stay boring.";
      return "Your draft advisor calls from a quiet room. He is not cruel about it. " + body + " In the last game, he says, take fewer hits, throw the safe balls, keep the completion percentage clean, and say nothing interesting into a microphone. A title is a week. A number on a draft board is a job. " + stake;
    },
    choices: [
      {
        id: "playit",
        label: "I'm playing the game in front of me",
        detail: "The job he is describing can wait until the clock is at zero.",
        effects: { responsibility: 8, selfInterest: -10, magnanimity: 4, courage: 4 },
        thinkers: ["Nguyen", "Sport"],
        result: "You tell him you'll play the down you're given. He sighs like a man who has heard athletes romanticize a risk he does not have to take. He says he will be watching. You say you know.",
        lens: "C. Thi Nguyen distinguishes achievement players, who want the win itself, from striving players, who take up the desire to win for a while in order to reach something else the game makes possible. Refusing to manage your stat line keeps the end of the game inside the game. It is not a vow of poverty. It is a choice about which good you are using the other good to reach."
      },
      {
        id: "pad",
        label: "Protect the body and the percentages",
        detail: "Play well, and play in a way a scout can grade without flinching.",
        effects: { selfInterest: 12, cunning: 6, courage: -5, responsibility: -7, magnanimity: -5 },
        thinkers: ["Nguyen", "Machiavelli"],
        result: "You tell him you'll be smart. The word covers a lot. It covers checkdowns, early slides, and a microphone that will not make news. Your sister, your ankle, and next spring all fit under it. So does a teammate who needed the throw you are now less willing to attempt.",
        lens: "Self-interest is not a cartoon vice, and a job is not a small thing. The moral question is whether the team has become the occasion for a résumé. You can play well and still be doing that. Nguyen's achievement player wants the outcome. A draft board is an outcome that outlives the game and does not belong to the other ten people in the huddle."
      },
      {
        id: "split",
        label: "If the game is decided, I will not go hunting",
        detail: "Compete while it matters. Stop spending your body after it doesn't.",
        effects: { responsibility: 4, selfInterest: 4, magnanimity: 2, cunning: 3 },
        thinkers: ["Aristotle", "Nguyen"],
        result: "You try to schedule wisdom in advance. He says that is the first adult thing a quarterback has said to him this month. You hang up pleased, and aware that Saturday will still present a down the policy does not quite cover.",
        lens: "Practical wisdom that tries to write itself on Wednesday may be the mean, and it may be a way of keeping two self-images intact until the moment you still have to choose. Striving and achievement can share a sentence in the middle of the week. The snap sorts them."
      }
    ]
  },
  {
    id: "sideline",
    weekLabel: "The last game",
    kicker: "Saturday · street clothes",
    title: "From the bench",
    ball: 8,
    when: (s) => s.flags.suspendedFinale || s.health <= 25,
    asideLabel: "If you don't follow the game",
    aside: "Your backup, Ellis Moore, will start. The team still plays. What you say in his ear, and what you say afterward, is the rest of the captaincy you have left today.",
    game(state) {
      const title = state.wins >= 5;
      return {
        opponent: title ? "Marrow Bay" : "Pine College",
        short: title ? "MRW" : "PINE",
        rating: title ? 66 : 48,
        ellis: true
      };
    },
    text(state) {
      const why = state.flags.suspendedFinale
        ? (state.flags.suspensionReason === "andre"
          ? "The statement you wrote for Andre did not survive three phones. You are suspended."
          : state.flags.suspensionReason === "steroids"
            ? "The drug test came back positive. You are suspended."
            : "The booster payment and the story about DeShawn landed on the same desk. You are suspended.")
        : "The ankle is in a boot. The trainer used the word structural on Monday. You are out.";
      const game = state.wins >= 5 ? "The Lakes Championship is today." : "Senior Day is today.";
      return why + " " + game + " Ellis looks at you once before warmups, the look of a person who would like a voice in his ear and is afraid of what kind. Your advisor has already texted advice about sounding contrite. You have not answered.";
    },
    afterGame(state, game) {
      if (game.win && state.wins >= 5) return "Ellis kneels. The trophy is real. Your hands are empty and clapping.";
      if (game.win) return "They win Senior Day without you on the field. The lap belongs to the people in pads.";
      if (state.wins >= 5) return "Marrow Bay finishes it. Ellis walks off looking older than he did at noon.";
      return "The last home game ends short. You will remember the angle from the bench more than the score.";
    },
    choices: [
      {
        id: "help",
        label: "Spend the game in his ear",
        detail: "Call what you see. Leave him the last word in the huddle.",
        effects: { magnanimity: 8, responsibility: 8, loyalty: 6, selfInterest: -4 },
        thinkers: ["Aristotle", "Sport"],
        result: "You talk him through the first drive like a person who has accepted the job changing shape. When he completes a third down you bang his shoulder pad and shut up. The broadcast finds you and you let it.",
        lens: "Leadership that survives the loss of the role is close to magnanimity: the honor was the work, not the picture. It is also a reminder that a quarterback's excellence and a captain's excellence can come apart in a single morning. You can still be one of them from a folding chair."
      },
      {
        id: "quiet",
        label: "Stay quiet. It is his team today",
        detail: "You are the reason he is in the game. Give him the air.",
        effects: { courage: -2, responsibility: -3, magnanimity: -2, selfInterest: 2 },
        thinkers: ["Aristotle"],
        result: "You stand at the far end of the bench and let the coaches coach. Ellis glances over twice. You nod, which is not information. He plays a decent, lonely game. You are present in the way furniture is present.",
        lens: "Stepping back can respect the person who has the job now. It can also be absence wearing a modest face. Aristotle's small-souled person withdraws from a great thing he might still have served. A bench is a great thing if someone on it still needs a captain."
      },
      {
        id: "spin",
        label: "Tell the press the outcome was a process error",
        detail: "Afterward, make sure the story of the game still has you in it.",
        effects: { cunning: 8, honesty: -8, selfInterest: 8, magnanimity: -6 },
        thinkers: ["Machiavelli"],
        result: "You wait until Ellis is in the shower. Then you give a careful interview about procedures, timing, and a situation you would handle the same way. The clip is sympathetic if you do not know the file. You know the file.",
        lens: "Appearance, in Machiavelli, is part of holding power: be thought faithful and upright, especially when the facts are awkward. A draft stock is a kind of power. Using the last game as a stage for your innocence treats the result, and Ellis, as scenery. The prince would understand the instinct. A teammate might understand it too, and not forgive it."
      }
    ]
  },
  {
    id: "championship",
    weekLabel: "Lakes Championship",
    kicker: "Saturday · Marrow Bay",
    title: "Victory formation",
    ball: 70,
    when: (s) => !s.flags.suspendedFinale && s.health > 25 && s.wins >= 5,
    broadcast: { down: "1st & 10", qtr: "Q4", clock: "1:02", spot: "OPP 41", note: "Up 3 · they have no timeouts" },
    asideLabel: "If you don't follow the game",
    aside: "You are ahead by three with just over a minute left, and Marrow Bay has no timeouts, so they cannot stop the clock. If you take a knee, you snap the ball and drop to the ground. The clock runs. A kneel cannot be intercepted. A throw can. A fumble can. DeShawn Ward is one catch from the school record.",
    game: { opponent: "Marrow Bay", short: "MRW", rating: 66 },
    afterGame(state, game) {
      if (game.win) return "The Lakes trophy is smaller than the photographs suggested. It is still the first one this program has held in eighteen years.";
      return "Marrow Bay gets the ball back after all. The title goes the other way, in a game you had already finished if you had wanted it finished.";
    },
    text(state) {
      const hurt = state.health <= 78 ? "The ankle is inside so much tape that the crowd cannot see it. You can." : "";
      let deshawn = "DeShawn is one catch from the Hartwell record. He does not look at you. He does not have to.";
      if (state.flags.deshawnOut) {
        deshawn = "DeShawn is back, and still one catch from the record. He missed two games because the two of you told the truth. He has not asked for this ball. You know he is counting.";
      } else if (state.flags.distancedDeShawn) {
        deshawn = "DeShawn is one catch from the record. The two of you have not had a real conversation since the library. He jogs past you and says, quietly, that he would like the ball if you have it.";
      } else if (state.flags.liedForDeShawn) {
        deshawn = "DeShawn is one catch from the record. He taps your wristband like a person calling in a debt you both pretend is friendship.";
      }
      return "The math is simple and the moment is not. A knee ends the championship. Anything else opens a door you have already shut. " + deshawn + hurt;
    },
    choices(state) {
      const cold = state.flags.deshawnOut || state.flags.distancedDeShawn;
      return [
        {
          id: "kneel",
          label: "Take a knee and end it",
          detail: "The game is won. Close it. Leave the record for a season that needs it.",
          effects: { magnanimity: 8, responsibility: 6, selfInterest: -4 },
          swing: 1,
          thinkers: ["Aristotle", "Nguyen", "Sport"],
          result: "You look at DeShawn and shake your head, small enough that the broadcast may miss it. You take the snap and put a knee in the grass. The clock does the rest. He finds you after, and the handshake is real, and it is not happy.",
          lens: "Kneeling treats the win as secured and the contest as over. Chasing the record treats an opponent as a line on a stat sheet after the game has already given you its point. Aristotle's mean here is not flashy. Nguyen's striver can want the win and then set the want down when the win is no longer what the game is offering. A moral saint might have found a better use for a Saturday. You used yours to win a championship cleanly."
        },
        {
          id: "record",
          label: cold ? "Throw him the record catch anyway" : "Throw DeShawn the record",
          detail: cold
            ? "He has not had an easy year with you. One catch will not fix that. It is still the catch."
            : "One catch. A small risk in a game you have already won.",
          effects: { loyalty: 6, courage: 3, magnanimity: -2, selfInterest: 2 },
          swing: -1,
          thinkers: ["Aristotle", "Sport"],
          result: "You call the quick out. The throw is the right one, on time, at his hands. Whether he comes down with it is the kind of fact a season remembers out of proportion. You threw it knowing the championship did not need it.",
          lens: "Loyalty to a teammate's private good and responsibility to a game you have already won are not the same duty. The risk is small, which tempts you to call it nothing. Small risks are how championships get handed back. Friendship can ask for a gesture. It cannot, by itself, tell you to reopen a finished game."
        },
        state.health <= 78
          ? {
              id: "scramble",
              label: "Run the last yards yourself",
              detail: "A knee would end it. You take the contact on an ankle the trainer already wrote up.",
              effects: { courage: 8, health: -40, responsibility: -4, selfInterest: 4 },
              swing: 0,
              flags: { finalScramble: true },
              thinkers: ["Aristotle"],
              result: "You wave off the kneel and run it. The yards are easy. The hit is not. The trainer is moving before you are. The championship, if you still have it, will be decided with you on the ground.",
              lens: "Boldness past the mean is not courage. The game was already won by a knee, which is the play the situation actually asked for. Taking the hit now is a proof, not a necessity. Aristotle separates those. A stadium often does not."
            }
          : {
              id: "reel",
              label: "Take the deep shot for your reel",
              detail: "One more throw, the kind a scout remembers, with the title already in hand.",
              effects: { selfInterest: 10, magnanimity: -6, cunning: 4, courage: 2 },
              swing: -2,
              thinkers: ["Nguyen", "Machiavelli"],
              result: "You call the shot you and the advisor would both recognize. The safety is deeper than the highlight needed. You throw it anyway, a beautiful ball toward a window that is closing. The season, for one second, is about your tape.",
              lens: "This is achievement play in Nguyen's sense: the outcome you want has drifted off the game and onto a private scoreboard that will still exist in April. It is also the princely habit of using a public moment as a stage. The throw might be catchable. The reason you threw it is the part the box score will not store."
            }
      ];
    }
  },
  {
    id: "seniorday",
    weekLabel: "Senior Day",
    kicker: "Saturday · the last home game",
    title: "Sixty yards",
    ball: 28,
    when: (s) => !s.flags.suspendedFinale && s.health > 25 && s.wins < 5,
    broadcast: { down: "1st & 10", qtr: "Q4", clock: "0:41", spot: "OWN 38", note: "Down 4 · no timeouts" },
    asideLabel: "If you don't follow the game",
    aside: "You need a touchdown. That is six points, and you are down by four, so a touchdown wins even if the extra point fails. You have to go about sixty yards in under a minute with no timeouts. A deep throw is one play and done if it fails. Throws to the sideline let the receiver step out of bounds and stop the clock. A scramble is you running after the play breaks.",
    game: { opponent: "Pine College", short: "PINE", rating: 48 },
    afterGame(state, game) {
      if (game.win) return "The seniors take a lap. There is no trophy in it. It is the last time this roster will hear this building make that sound.";
      return "The clock runs out on a season that will be described as close, or as short. You will have to pick a description later.";
    },
    text(state) {
      const hurt = state.health <= 78
        ? "The trainer is watching you the way someone watches a plan she already wrote down. The ankle is not a secret."
        : "You have the legs you started the year with, or close enough.";
      return "Pine is not the rival and this is not the championship, which makes the minute worse in a way. No one will narrate it later unless you win it. The crowd is standing because they love you, or because they love the noise. " + hurt;
    },
    choices(state) {
      const riskyBody = state.health <= 78
        ? "The trainer has already told you what a hit here costs."
        : "If the pocket breaks, run, and do not slide.";
      return [
        {
          id: "deep",
          label: "Throw it deep on the first play",
          detail: "One chance, into coverage. A highlight if it works. A quiet walk to the tunnel if it does not.",
          effects: { courage: 8, selfInterest: 6, magnanimity: 2, responsibility: -3 },
          swing: -1,
          thinkers: ["Nguyen", "Aristotle"],
          result: "You take the shot. The ball hangs long enough for every person in the building to pick a side. It is the kind of decision that feels like courage in your hand and like a shortcut in the film room on Sunday.",
          lens: "A single heroic attempt can be striving, a full use of the agency the game offers. It can also be rashness, or a private bid to be remembered. Aristotle would ask whether the geometry of the minute actually called for this throw. Nguyen would ask whether you wanted the win, or the feeling of having thrown the kind of pass people replay."
        },
        {
          id: "sideline",
          label: "Work the sideline and get out of bounds",
          detail: "Slower. Harder. The shape of the minute as the minute actually is.",
          effects: { responsibility: 8, courage: 4, magnanimity: 3 },
          swing: 2,
          thinkers: ["Aristotle", "Nguyen", "Sport"],
          result: "You check into the boring, correct version. First throw to the boundary, feet down, clock stopped. Second one the same. The crowd wants a miracle and you give them a sequence. It feels less like a legend and more like the job.",
          lens: "This is sporting excellence as a kind of attention: you take up the goal of winning because that is how this game is played, and you pursue it by the means the situation actually offers. Nguyen's striver can look pedantic. Aristotle's mean often does. The deep ball would have photographed better. The sideline is the attempt."
        },
        {
          id: "scramble",
          label: "If it breaks, run and do not slide",
          detail: riskyBody,
          effects: { courage: 10, health: -30, responsibility: -4, selfInterest: 2 },
          swing: 1,
          flags: { finalScramble: true },
          thinkers: ["Aristotle"],
          result: "The protection breaks on the second throw and you put your head down. You get the yards. You also get the hit you were warned about, the one with no graceful ending, and the trainer is already moving before the whistle.",
          lens: "Boldness past the mean is not courage, even on the last drive of a career. The game can ask you to risk a body. It does not ask you to spend the body as proof. If you have been playing hurt since Calumet, this is the invoice for a habit, not a one-play story."
        }
      ];
    }
  }
];
