// The girl life: the same year, seen by her, with four guys
STORIES.f = (() => {
// ===== STORY, chapters 1 to 6 =====
// 'who.face|line' speaks, plain text narrates, 'you|line' is the player.
const STORY = {}, LOVES = ['kaede', 'safiya', 'imani', 'natsumi'];
const W = (cond, then, els) => ({ when: cond, then, else: els || [] });
const CHAPTERS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13'];
const PARTS = { school: 'The beginning · 18 years old', year: 'The big year · 20 years old', life: 'Five years later · 25 years old' };
const PATHS = {
  uni: { t: 'University', job: 'student at East Tokyo University' },
  work: { t: 'Bathhouse', job: 'worker at Sunny Bath' },
  manga: { t: 'Comic artist', job: 'comic artist, not famous yet' },
  host: { t: 'Host club', job: 'host at Club Diamond' },
};
const byPath = o => ({ gen: s => o[s.path] || [] });
const ranked = s => LOVES.filter(id => s.flags['fl_' + id]).sort((a, b) => s.stats[b] - s.stats[a]);
const TEASE = {
  c2: 'Two years later. You make a very stupid bet.',
  c3: 'You chose this life. Now go to work.',
  c4: 'Four guys. One week. You are not ready.',
  c5: 'You have a date. A real one. With a guy.',
  c6: 'A robot steals your towel in front of everybody.',
  c7: 'Somebody wants to knock down your street.',
  c8: 'The most romantic night of summer. What could go wrong?',
  c9: 'He is hiding a secret. Tonight you find out.',
  c10: 'A rich man offers you your dream. But there is a price.',
  c11: 'One night to save the street. Get the people to love you!',
  c12: 'Tonight is the deadline. Run to the one you love.',
  c13: 'This is the life you built.',
};

STORY.c1 = [
  { title: 1, sub: 'The Last Button', era: 'school', bg: 'gate', look: 'school' },
  `Tokyo, Japan. Your last day of high school.`,
  `At your school, if somebody likes you, they ask for a button from your blazer today.`,
  `You've waited three hours. You still have all five buttons.`,
  { on: ['tetsu'] },
  `This is Tetsu, your best friend. His buttons are gone too. He lost them fighting a vending machine.`,
  { ch: { q: `Five buttons. No boy. What do you do?`, opts: [
    { t: `Loosen one button, so it looks like somebody wanted it.`, fx: { dig: -4, tetsu: 4 }, then: [ { sfx: 'clink' }, `tetsu.laugh|Even the DRAIN didn't ask for it, bro!`, ] },
    { t: `Stand tall. "I'm amazing. The boys are just shy."`, fx: { dig: 5, tetsu: 4 }, then: [`tetsu.love|YES bro! Say it louder!`, ] },
    { t: `Shout: "FREE BUTTON! WHO WANTS?"`, fx: { dig: -8, tetsu: 8 }, then: [`A crow lands on the gate. It looks at you. It flies away.`, `tetsu.laugh|REJECTED BY A CROW! I'm so proud to be your friend!`] },
  ] } },
  { on: ['reiji'] },
  `Reiji. Number one in every exam. Very rich. The girls took all his buttons, and even his sleeves.`,
  `reiji.smirk|All five buttons still there, {name}? Wow. Not even one.`,
  { ch: { q: `Reiji is smiling at you. What do you say?`, opts: [
    { t: `"I'm limited edition."`, fx: { dig: 5, reiji: 3 }, then: [`reiji.neutral|Limited edition. No buyers.`, ] },
    { t: `"Are you okay? You look cold."`, fx: { reiji: 8 }, then: [`reiji.shock|...What?`, `reiji.neutral|...I'm fine. My driver is waiting.`] },
    { t: `"One day I'll be happier than you."`, fx: { reiji: -4, dig: 3 }, then: [`reiji.neutral|That's easy.`, ] },
  ] } },
  { on: [] },
  { on: ['genzo'] },
  `genzo.neutral|Young lady. That button. You still using it?`,
  `An old man with a broom. He's been sweeping here for three years.`,
  { ch: { q: `The old man puts out his hand.`, opts: [
    { t: `Give him the button. "Take it, sir. Nobody else wants it."`, fx: { genzo: 10 }, set: 'gave_button', then: [ `genzo.smile|Sixty-four years ago, I had the same button. I'll take good care of it.`, ] },
    { t: `"Sorry, sir. I'm keeping it for a special boy."`, fx: { genzo: 6, dig: 4 }, then: [`genzo.laugh|Ho ho! Good. I'll keep it for you until you find him.`, `You look down. The button is already gone.`] },
  ] } },
  `genzo.neutral|Need a room? Sunny Street. Very cheap. The ghost is friendly.`,
  { bg: 'konbini', on: ['tetsu'] },
  `tetsu.neutral|School is finished, bro. I'm going to sell noodles from a cart. How about you?`,
  { on: ['tetsu', 'riku', 'kota'] },
  `Riku and Kota. Two small boys who know everything about everybody.`,
  { ch: { q: `Pay the boys to tell your future?`, opts: [
    { t: `Pay the hundred yen.`, fx: { street: 3 }, then: [`kota.neutral|You will be single for two more years.`, `riku.laugh|No refunds!`] },
    { t: `"No need. I make my own future."`, fx: { dig: 4 }, then: [`kota.neutral|The last man said that too. Now he's a pigeon.`, ] },
  ] } },
  { on: ['tetsu'] },
  { ch: { q: `This choice changes your whole life. What will you do now?`, big: true, opts: [
    { t: `Go to university.`, sub: `Study hard, get a good job. Reiji is in the same class.`, fn: s => { s.path = 'uni'; }, then: [ `tetsu.laugh|Bro, you've never been inside a library.`] },
    { t: `Start work at the public bathhouse.`, sub: `People pay to take a hot bath here. Very big boss.`, fn: s => { s.path = 'work'; }, then: [ `tetsu.smirk|Real NAKED people, bro.`, ] },
    { t: `Follow your dream. Draw comics.`, sub: `No money, no sleep, but you're free.`, fn: s => { s.path = 'manga'; }, then: [ `tetsu.neutral|You've never been in love, bro.`, `you|I'll do research.`] },
    { t: `Go wild. Become a prince at a host club.`, sub: `A club where lonely people pay to chat with a charming "prince". The best princes are girls in suits.`, fn: s => { s.path = 'host'; }, then: [ `tetsu.shock|YOU?! Paid to be charming?!`, ] },
  ] } },
  `tetsu.smile|No matter what, we stay best friends. Deal?`,
  { bg: 'room', on: [] },
  `You move to Sunny Street. The ghost is a raccoon. It steals your noodles.`,
  { go: 'c2' },
];

STORY.c2 = [
  { title: 2, sub: 'The Bet', era: 'year', bg: 'hall' },
  `Two years later. You're twenty now. In Japan, there's a big party for that.`,
  byPath({
    uni: [`Two years of university. Lots of books. No love.`],
    work: [`Two years at the bathhouse. Strong arms. No love.`],
    manga: [`Two years of drawing comics. Forty-one rejection letters. No love.`],
    host: [`Two years at Club Diamond. They call you Prince Rice Ball. No love.`],
  }),
  { on: ['tetsu'] },
  { on: ['reiji'] },
  { on: ['romeo'] },
  { sfx: 'crash', shake: true },
  `Outside, a man climbs out of the water fountain.`,
  `romeo.smirk|I said I'd fall for her. So she pushed me in. She likes me.`,
  W(s => s.path === 'host', [
    `This is Romeo, your boss at Club Diamond.`,
  ], [
    `romeo.love|You there! I know that face! No boyfriend, right? Call me Romeo!`,
  ]),
  { ch: { q: `What do you say to him?`, opts: [
    { t: `"How many girls have rejected you?"`, fx: { romeo: 6 }, then: [`romeo.smirk|One thousand, two hundred and four.`, `romeo.smile|I fell 1,204 times and stood up 1,204 times. I'm not a loser. I'm an athlete.`] },
    { t: `"Teach me."`, fx: { romeo: 10, dig: -5 }, then: [ `romeo.sad|...Nobody ever asked me to teach them before.`, ] },
    { t: `"Please get off my shoes."`, fx: { dig: 5 }, then: [`romeo.laugh|She speaks her mind! Good! That's lesson one!`] },
  ] } },
  { ch: { q: `Choose your special move for meeting guys.`, opts: [
    { t: `The Lean. Put one arm on the wall and act cool.`, fn: s => { s.move = 'lean'; }, then: [ { sfx: 'crash', shake: true }, `romeo.laugh|That's a curtain, kid, not a wall! Again!`] },
    { t: `The Look. Stare into his eyes for four seconds.`, fn: s => { s.move = 'look'; }, then: [`You practise on Tetsu. After six seconds, he's crying.`, `tetsu.shock|Bro... are you putting a curse on me?`] },
    { t: `The Truth. Just say what you really feel.`, fn: s => { s.move = 'truth'; }, then: [`romeo.neutral|That's the most dangerous one. Even I'm scared to use it.`, ] },
  ] } },
  { bg: 'yatai', on: ['tetsu'] },
  `That night, at Tetsu's noodle cart. Your first beer. It tastes like old coins.`,
  `you|I'll find a boyfriend. This year. I'm serious.`,
  `tetsu.smirk|Oh yeah? By when?`,
  { ch: { q: `You're a bit drunk. What do you say?`, opts: [
    { t: `"By Christmas Eve!"`, fx: { dig: 3, tetsu: 5 }, then: [`tetsu.love|CHRISTMAS EVE! The big couples' night! YES BRO!`] },
    { t: `"Before I die."`, fx: { dig: -3, tetsu: 5 }, then: [`tetsu.neutral|Too long. Make it Christmas Eve. That's the big couples' night.`] },
  ] } },
  { on: ['tetsu', 'riku', 'kota'] },
  `riku.love|Is this a BET? We LOVE bets!`,
  `tetsu.smirk|If {name} is still single on Christmas Eve, she dances at the busiest crossing in Tokyo. As a giant radish!`,
  `riku.laugh|We already have the costume!`,
  { ch: { q: `Everybody puts a hand on the table. Only yours is missing.`, timer: 9, timeout: 0, opts: [
    { t: `Slam your hand down. "DEAL!"`, fx: { dig: 5, tetsu: 5 }, then: [] },
    { t: `"Deal. But if I win, YOU wear the radish!"`, fx: { dig: 5, tetsu: 5 }, set: 'counter_bet', then: [`tetsu.smirk|Ha. Sure. I'd look great as a radish.`, `But he looks away. Is he hiding something?`] },
  ] } },
  { on: ['genzo'] },
  `genzo.neutral|Three hundred and forty-eight days left. Plenty of time.`,
  `genzo.smile|...For a normal person.`,
  { evening: true },
  { go: 'c3' },
];

STORY.c3 = [
  { title: 3, sub: 'First Day at Work', era: 'year', bg: 'street' },
  `February. Sunny Street, a small old street. The fat cat there is called the Mayor.`,
  byPath({ uni: [{ go: 'c3_uni' }], work: [{ go: 'c3_work' }], manga: [{ go: 'c3_manga' }], host: [{ go: 'c3_host' }] }),
  { evening: true },
  { go: 'c4' },
];
STORY.c3_uni = [
  { bg: 'campus' },
  { on: ['reiji'] },
  `East Tokyo University. You need a partner for the big project. Only two people are left. You and Reiji.`,
  `reiji.neutral|I'll do all the work. You carry the laptop.`,
  { ch: { q: `He thinks you're useless. What do you say?`, opts: [
    { t: `"No. We each do half. I'm not your maid."`, fx: { reiji: 8, path: 8, dig: 5 }, then: [`reiji.shock|...You WANT to do work?`, ] },
    { t: `"Okay. I'll carry the laptop AND the snacks."`, fx: { reiji: 4, path: 2 }, then: [`reiji.neutral|...What snacks?`, `The richest boy in Tokyo has never eaten a corn dog. He eats four.`] },
  ] } },
  { bg: 'hall', on: ['reiji'], tension: true },
  `Presentation day. Eighty people look at the big screen.`,
  { sfx: 'sting', shake: true },
  `It's the wrong file! The title is: WHY AM I STILL SINGLE? There are graphs.`,
  { ch: { q: `Eighty people are reading it. Quick!`, timer: 9, timeout: 2, opts: [
    { t: `Act like it's on purpose. "Nobody wants me. And nobody wants old streets. Same problem!"`, fx: { path: 12, dig: -4, reiji: 6 }, then: [`One person laughs. Then the whole room laughs.`, `You turn it into a talk about old streets. The professor loves it.`, { sfx: 'applause' }, `reiji.smile|That was the best presentation I've ever seen.`] },
    { t: `Pull out the cable!`, fx: { path: 4, dig: -8 }, then: [`You pull too hard. The projector falls down. Somebody takes a video.`] },
    { t: `Freeze.`, fx: { path: -2, dig: -14 }, then: [ `reiji.neutral|The graph about your haircut was interesting.`] },
  ] } },
  { tension: false },
];
STORY.c3_work = [
  { bg: 'sento', on: ['daigo'] },
  `Sunny Bath, a public bathhouse. Your boss is Daigo. He used to be a sumo wrestler.`,
  `daigo.neutral|...Today. You run the shop. Alone.`,
  `daigo.blush|...Wife's birthday. I bake cake.`,
  { ch: { q: `You're the boss for one day. What do you do first?`, opts: [
    { t: `Scrub every tile. All four thousand.`, fx: { path: 10, daigo: 6, dig: 3 }, then: [] },
    { t: `Change the boring music.`, fx: { path: 5, street: 5 }, then: [`Disco time! Nine grandfathers start dancing in the changing room.`] },
  ] } },
  { on: [], tension: true },
  `Six o'clock. The place is full. You call Tetsu: "Bro, last night I said good night to my rice cooker."`,
  { sfx: 'sting', shake: true },
  `Then you hear your own voice from the ceiling. The loudspeaker is ON.`,
  { ch: { q: `Sixty naked people just heard everything.`, timer: 9, timeout: 2, opts: [
    { t: `Talk into the mic. "...And that's why rice cookers are half price at Mr. Sato's shop!"`, fx: { path: 12, dig: -3, street: 5 }, then: [`Nobody believes you. Everybody claps.`] },
    { t: `"Okay, listen. If anybody has a single grandson, I'm at the front desk."`, fx: { path: 8, dig: -10, street: 8 }, then: [{ sfx: 'applause' }, `By closing time you have nine photos and one goat. The goat was a mistake.`] },
    { t: `Slowly hide under the desk.`, fx: { dig: -12 }, then: [] },
  ] } },
  { tension: false, on: ['daigo'] },
  `daigo.sad|...I'm back. Cake fell down. I heard you. From outside.`,
  `daigo.smile|...Rice cooker. Good listener.`,
];
STORY.c3_manga = [
  { bg: 'desk', on: ['kuroda'] },
  `Rocket Comics. Your editor, Ms. Kuroda, reads your love story. She doesn't smile once.`,
  `kuroda.neutral|The girl is okay. But the boy has no feelings. He's like a stapler.`,
  { ch: { q: `She's holding a red pen. What do you say?`, opts: [
    { t: `"Does my dad count?"`, fx: { path: 5, dig: -5 }, then: [`She laughs. The other editors look scared.`] },
    { t: `"No. That's why I draw them. I'm trying to understand."`, fx: { path: 12 }, then: [ `kuroda.neutral|...That's the first honest thing you've said here.`] },
    { t: `"Staplers have feelings too."`, fx: { path: 2, dig: -3 }, then: [ `kuroda.neutral|GET OUT. ...No, sit down. That was a little funny.`] },
  ] } },
  `kuroda.smirk|New pages. Tomorrow, eight in the morning. Make it feel real.`,
  { on: ['tetsu'], bg: 'desk', tension: true },
  `Midnight. Thirty-two pages to draw. Tetsu came to help. He's asleep on page nine.`,
  { sfx: 'sting' },
  `You knock over the ink! It runs towards page thirty!`,
  { ch: { q: `Quick! Save the page!`, timer: 7, timeout: 2, opts: [
    { t: `Block the ink with your own body!`, fx: { path: 10, dig: -8 }, then: [ `kuroda.neutral|...At least you're serious about this.`] },
    { t: `Use the ink. Turn it into a rainy night.`, fx: { path: 14, dig: 3 }, then: [`The mess becomes a storm. It's the best thing you've ever drawn.`, { on: ['kuroda'] }, `kuroda.shock|...Who taught you to draw like this?`, ] },
    { t: `Scream.`, fx: { path: 1, dig: -8 }, then: [`You scream. Tetsu screams. The ink doesn't care.`] },
  ] } },
  { tension: false, on: ['kuroda'] },
  `kuroda.neutral|Better. Now go outside. Get your heart broken. Then draw THAT.`,
];
STORY.c3_host = [
  { bg: 'club', on: ['romeo'] },
  `Club Diamond. You chat, pour drinks and make lonely people happy.`,
  { on: [] },
  `Your first guest is Mrs. Tanaka. She's seventy-eight. She looks sad.`,
  { ch: { q: `Everybody is watching you.`, opts: [
    { t: `Do the full show. Wink. Pose. Finger guns.`, fx: { path: 3, dig: -8 }, then: [`You wink so hard that your contact lens falls into her drink.`, ] },
    { t: `Put the menu away. "Would you like some warm tea?"`, fx: { path: 12, dig: 5 }, then: [`She smiles, and talks for four hours. You just listen.`, { on: ['romeo'] }, `romeo.neutral|...Kid. She booked you every Thursday until December!`, `romeo.shock|You just... LISTENED? Why didn't I think of that?!`] },
  ] } },
  { tension: true, on: ['romeo'] },
  `Next, you must pour a tower of seventy-two champagne glasses. But there's ice on the floor!`,
  { sfx: 'riser' },
  { ch: { q: `You're slipping!`, timer: 7, timeout: 2, opts: [
    { t: `Turn it into a cool spin!`, fx: { path: 12, dig: 5 }, then: [`You spin. You pour. All seventy-two glasses fill up, perfect.`, { sfx: 'applause' }, `romeo.love|I'M NOT CRYING! IT'S THE HAIRSPRAY!`] },
    { t: `Throw the bottle to Romeo!`, fx: { path: 5, romeo: 5 }, then: [`He catches it with his face.`] },
    { t: `Just fall down.`, fx: { path: 1, dig: -14 }, then: [{ sfx: 'crash', shake: true }, `CRASH. Seventy-two glasses. It takes a long time.`] },
  ] } },
  { tension: false },
];

const move = (s, lines) => lines[s.move || 'lean'];
STORY.c4 = [
  { title: 4, sub: 'Four Guys', era: 'year', bg: 'street' },
  `April. Pink flowers everywhere. And in one week, you meet four guys.`,
  { bg: 'bridge', on: [] },
  `Guy number one. Midnight, under the train bridge. You hear a violin.`,
  { on: ['kaede'] }, { cue: ['violin', 'kaede'], shot: 'side' },
  `He sees you. He makes a sound like a kettle.`,
  { ch: { q: `This guy is super shy. What do you do?`, opts: [
    { t: `Turn around and face the wall. "I'm not looking. Please play some more."`, fx: { kaede: 12 }, set: 'fl_kaede', then: [ { cue: ['violin', 'kaede'], shot: 'mid' }, `You face a wall for forty minutes. It's the best concert of your life.`] },
    { t: `Use your special move.`, fx: { kaede: 6, dig: -6 }, set: 'fl_kaede', then: [{ gen: s => move(s, { lean: [`You lean on the bridge. Wet paint. Now your arm is stuck.`, `He helps you pull it off, laughing the whole time.`], look: [`You look into his eyes. A moth flies into yours.`, ], truth: [`you|I'm not good at talking to people. But that's the best music I've heard in my life.`, `kaede.blush|...I'm not good at people either.`] }) }] },
    { t: `Clap very loudly.`, fx: { kaede: -2, dig: -3 }, then: [`It sounds like a gun. He runs away. He comes back for his violin. He runs away again.`] },
  ] } },
  `Your phone buzzes. He's too shy to talk, so he's texting you. From two metres away.`,
  { text: 'kaede', msgs: [`hi. i'm kaito. sorry i can't talk to humans`, `IF YOU TELL ANYBODY I PLAY HERE I WILL BURY YOU UNDER THIS BRIDGE`, `love, kaito`] },

  { bg: 'arcade', on: [] },
  `Guy number two. At the arcade. You've spent 1,800 yen on one claw machine.`,
  { on: ['safiya'] },
  `He puts a small robot on the machine. It has its own claw.`,
  `safiya.smile|It's not cheating, it's ENGINEERING. I'm Adam. I'm from Malaysia, and I build robots.`,
  { ch: { q: `One toy left. Two people want it. What do you do?`, opts: [
    { t: `"One coin each. The loser buys dinner."`, fx: { safiya: 12 }, set: 'fl_safiya', then: [`safiya.love|Oh, I LIKE you. Get ready to lose!`, `safiya.blush|...You won with your ELBOW? I want a rematch.`] },
    { t: `Use your special move.`, fx: { safiya: 6, dig: -6 }, set: 'fl_safiya', then: [{ gen: s => move(s, { lean: [`You lean on the machine. It tilts over. Two hundred toys fall out.`, `safiya.laugh|...Okay, I respect that.`], look: [`You look into his eyes for four seconds.`, `Nine minutes later your eyes are burning. He hasn't blinked once.`], truth: [`you|I just want to win something. These two years have been hard.`, `He catches the toy on his first try, and gives it to you.`, ] }) }] },
    { t: `Let him have it. "Never mind, you take it."`, fx: { safiya: -3 }, then: [`safiya.angry|Don't you DARE lose on purpose!`, `He's so angry that he beats you at six more games.`] },
  ] } },
  `safiya.smile|My workshop is on Sunny Street. If something is broken, come and find me. If nothing is broken, come anyway.`,

  { bg: 'studio', on: [] },
  `Guy number three. You need a toilet, right NOW. You run into the first open door.`,
  { on: ['imani'] },
  `imani.smirk|You're late. Lie down and roll up your sleeve.`,
  `imani.neutral|Big dragon, all the way down your arm. Six hours. You already paid.`,
  { ch: { q: `It's a tattoo shop! He's coming with the needle!`, timer: 10, timeout: 2, opts: [
    { t: `"I only came to use the toilet. But for you, I'd do it."`, fx: { imani: 12, dig: -3 }, set: 'fl_imani', then: [ `imani.laugh|You'd get a DRAGON because you're too shy to ask for the toilet?!`, `imani.smirk|I like you, rookie. Second door on the left.`] },
    { t: `Use your special move.`, fx: { imani: 7, dig: -6 }, set: 'fl_imani', then: [{ gen: s => move(s, { lean: [`You lean on the chair. It goes down. Slowly. All the way to the floor.`, `imani.laugh|Best entrance I've ever seen.`], look: [`You look into his eyes. He looks back. You last two seconds.`, `He could do it all day.`], truth: [`you|I'm scared of needles, I need the toilet, and you're the best-looking guy who ever told me to lie down.`, `imani.laugh|How many guys told you to lie down?`, `you|One. He was a dentist.`] }) }] },
    { t: `Just lie down and accept the dragon.`, fx: { imani: 5, dig: -10 }, then: [`You hold out your arm. He makes one dot. You scream.`, `imani.neutral|...You're not my customer, are you?`, `So now you have one dot. He says it's a dragon that is very far away.`] },
  ] } },
  `imani.smile|I'm Malik. From London. I move every two years, so be nice to me.`,

  { bg: 'dance', on: [] },
  `Guy number four. He's stretching in front of a mirror. The music is very loud.`,
  `You say hello. He doesn't turn around. You say hello three more times.`,
  { on: ['natsumi'] },
  { sfx: 'pop' },
  `Then he turns, and points at his hearing aids.`,
  `natsumi.smirk|I'm deaf. I read lips. And I watched you in the mirror the whole time.`,
  { ch: { q: `He thinks it's funny. What do you do?`, opts: [
    { t: `"How do I say sorry in sign language?"`, fx: { natsumi: 12 }, set: 'fl_natsumi', then: [ `natsumi.laugh|You just said, "I'm a sleepy horse."`, `natsumi.smile|Come back next Sunday. I'll teach you the real one.`] },
    { t: `Use your special move.`, fx: { natsumi: 7, dig: -6 }, set: 'fl_natsumi', then: [{ gen: s => move(s, { lean: [`You lean on the mirror. It's a sliding door. CRASH.`, { sfx: 'crash', shake: true }, `natsumi.laugh|I'm deaf, and even I felt that! The whole FLOOR shook!`], look: [`You look into his eyes. He reads your face like a menu.`, `natsumi.smirk|Lonely. Kind. Had eggs for lunch.`], truth: [`You type on his phone: "I talk too much when I'm nervous. You make me very nervous."`, `natsumi.blush|Then talk less. And mean it more.`] }) }] },
    { t: `Say it again, LOUDER and S L O W E R.`, fx: { natsumi: -5, dig: -8 }, then: [`natsumi.neutral|I'm deaf. I'm not stupid.`, `He pushes you out of the door.`] },
  ] } },

  { bg: 'streetn', on: ['daigo'] },
  { on: ['kaede', 'imani'] },
  `That night, at the street dinner, you see them. All four guys. At the SAME table.`,
  `imani.smirk|Look who's here. Toilet girl.`,
  { on: ['safiya', 'natsumi'] },
  `safiya.laugh|Wait, you all know ELBOW GIRL?`,
  { ch: { q: `Four guys are looking at you. What do you do?`, opts: [
    { t: `Bow down. "I'm sorry for everything I did. To all of you."`, fx: { dig: 5, kaede: 3, safiya: 3, imani: 3, natsumi: 3 }, then: [`They give you a score. Seven out of ten.`] },
    { t: `Slowly walk backwards into the bathhouse.`, fx: { dig: -8, natsumi: 4, imani: 4 }, then: [`You walk into the men's side. Now it's worse.`] },
    { t: `"Everything they said is true. But I can juggle!"`, fx: { dig: -3, safiya: 4, imani: 4, kaede: 2 }, then: [`You can't juggle. Three meatballs fly across the room.`] },
  ] } },
  { on: ['riku', 'kota'] },
  `riku.love|WE COUNTED YOUR CHANCES!`,
  `riku.smile|They're not ZERO! Last month it was zero!`,
  { evening: true },
  { go: 'c5' },
];

STORY.c5 = [
  { title: 5, sub: 'First Dates', era: 'year', bg: 'room' },
  { on: ['romeo'] },
  `romeo.smirk|Time for a real date, kid. Four great guys. Which one will you ask out?`,
  { ch: { q: `Who will you take on a date?`, big: true, optsFn: s => LOVES.map(id => ({ t: { kaede: `Kaito. The shy violinist under the bridge.`, safiya: `Adam. The robot engineer who hates losing.`, imani: `Malik. The tattoo artist who calls you rookie.`, natsumi: `Haru. The deaf dancer who notices everything.` }[id], fx: { [id]: 6 }, set: 'fl_' + id, fn: st => { st.d1 = id; }, then: [{ go: 'date_' + id }] })) } },
  { on: ['tetsu'], bg: 'yatai' },
  `tetsu.love|He SMILED at you?! With his own MOUTH?!`,
  { evening: true },
  { ch: { q: `One more free day. What will you do?`, optsFn: s => [
    { t: `Don't ask anybody else. ${CASTINFO[s.d1].name} is enough for me.`, fx: { [s.d1]: 10, dig: 5 }, set: 'loyal', then: [`You learn about something he likes. You're bad at it. He'll love that.`] },
    ...LOVES.filter(id => id !== s.d1).map(id => ({ t: `We're not official yet. Ask ${CASTINFO[id].name} out too. (Risky!)`, fx: { [id]: 6, [s.d1]: -2 }, set: 'fl_' + id, fn: st => { st.d2 = id; }, then: [{ go: 'date_' + id }] })),
  ] } },
  { on: ['kota'], bg: 'street' },
  { go: 'c6' },
];
STORY.date_kaede = [
  { bg: 'karaoke', on: ['kaede'] },
  `A small karaoke room. Kaito sits at one end of the sofa. You sit at the other end.`,
  { text: 'kaede', msgs: [`this is nice`, `i can see you smiling at your phone. STOP IT`, `if that waiter knocks again i will throw him out the window. thank you for inviting me`] },
  { ch: { q: `There's a microphone on the table. Nobody dares to touch it.`, opts: [
    { t: `Sing first. Sing really badly, on purpose.`, fx: { kaede: 10, dig: -5 }, then: [ `kaede.laugh|Stop! That's not singing! That's a CRIME!`, ] },
    { t: `Text him from your end of the sofa: "Will you play for me?"`, fx: { kaede: 14 }, then: [ `He turns off the lights, so you can't see his face. And he plays.`, { cue: ['violin', 'kaede'], shot: 'side' }, `When the song ends, he's sitting right next to you.`] },
  ] } },
  `kaede.neutral|At a big concert, I got so scared that I couldn't move. Ten million people watched the video.`,
  `kaede.sad|So now I only play under the bridge. The bridge doesn't take videos.`,
  { ch: { q: `He looks down. What do you say?`, opts: [
    { t: `"Then I'll be your bridge."`, fx: { kaede: 12 }, then: [ `kaede.blush|...That's the most stupid thing anybody ever said to me.`, `He gives you a tiny paper heart. He doesn't want to talk about it.`, { sfx: 'heart' }] },
    { t: `"Ten million views? Wow, you're famous!"`, fx: { kaede: -6 }, then: [ `kaede.sad|...Yes. That's what they all said.`] },
    { t: `Move closer. Touch his little finger with yours.`, coin: 3, fx: { kaede: 18 }, then: [`He doesn't move away. For three songs, you both forget how to breathe.`, { text: 'kaede', msgs: [`your hand is warm`, `if you say anything now i will SCREAM`, `don't move it`] }, { sfx: 'heart' }] },
  ] } },
];
STORY.date_safiya = [
  { bg: 'batting', on: ['safiya'] },
  `A baseball machine throws balls at you. Adam thinks this is romantic.`,
  `Behind you, there's a phone on a stand. It's a video call.`,
  `safiya.smile|My big sister, Farah. She's watching from Malaysia, so we behave.`,
  `The phone shouts: "ONE METRE APART!"`,
  { ch: { q: `You're on a date with a guy and his sister. What do you say?`, opts: [
    { t: `"Hello. Thank you for letting me lose to your brother."`, fx: { safiya: 12, dig: 3 }, then: [ `"...Okay. This one can stay."`, `safiya.shock|She NEVER says that. The last girl cried.`] },
    { t: `"One metre from the bat, or one metre from him?"`, fx: { safiya: 8 }, then: [`safiya.laugh|From the BAT, if you like your teeth!`, ] },
  ] } },
  `He hits eleven perfect balls.`,
  `safiya.smirk|Your turn. Miss, and you tell me a secret.`,
  { ch: { q: `The ball is coming!`, timer: 8, timeout: 1, opts: [
    { t: `Close your eyes and swing!`, fx: { safiya: 10, dig: 4 }, then: [{ sfx: 'thwack' }, `You hit it! It flies backwards, into the car park. A car alarm goes off.`, `safiya.love|THAT COUNTS!`] },
    { t: `Miss it, and tell him a secret.`, fx: { safiya: 12, dig: -4 }, then: [ `safiya.neutral|Your first date EVER? THIS one? With my sister watching?`, `safiya.blush|...Then I'm glad I wore my nice goggles.`] },
  ] } },
  `safiya.neutral|My secret? I don't date for fun. No touching before marriage. If I like somebody, I'm SERIOUS.`,
  `safiya.neutral|When I say this, most girls run away. On average, four minutes.`,
  { ch: { q: `He's looking at his watch. What do you say?`, opts: [
    { t: `"And what if I'm still here after five minutes?"`, fx: { safiya: 14 }, then: [ `safiya.blush|I... don't know. Nobody ever made it to five.`, `On the phone, Farah stops chewing.`, { sfx: 'heart' }] },
    { t: `"Does your dad like fried chicken?"`, fx: { safiya: 9 }, then: [`safiya.laugh|If it's halal and there's a LOT of it, yes.`, `You write it down. His face turns pink.`] },
    { t: `Stand up and tell the phone: "Sister Farah, I want to do this the proper way."`, coin: 3, fx: { safiya: 18, dig: 5 }, then: [ `you|I don't mind if it takes one year. I want to do it properly.`, `Farah wipes her eye. "It's the curry," she says.`, { sfx: 'heart' }] },
  ] } },
];
STORY.date_imani = [
  { bg: 'studio', on: ['imani'] },
  `Malik's tattoo shop, after closing time. Pink lights on. Door locked.`,
  `imani.smirk|House rule, rookie. First, you tattoo a banana.`,
  { ch: { q: `What will you draw on the banana?`, opts: [
    { t: `His face.`, fx: { imani: 12 }, then: [`One hour later, it looks like a potato with earrings.`, `imani.laugh|Is that my HAIR? Why is it on FIRE?`, `He puts it on the shelf, next to his trophies.`] },
    { t: `Another banana, but smaller.`, fx: { imani: 10, dig: 2 }, then: [ `imani.neutral|...That's really stupid. Or really smart.`, `He posts a photo. Four thousand likes.`] },
  ] } },
  `He holds your hand to show you how. His hand is steady. Yours isn't.`,
  { ch: { q: `His face is very close to yours. What do you say?`, opts: [
    { t: `"Because of you. And you know it."`, fx: { imani: 14 }, then: [ `For once, he has no smart answer. He looks at your lips. Then he looks away.`, { sfx: 'heart' }] },
    { t: `"No, it's the banana. I respect the banana."`, fx: { imani: 8 }, then: [`imani.laugh|You're so stupid. Don't stop.`] },
    { t: `Take the lollipop from his mouth, and put it in yours.`, coin: 3, fx: { imani: 18, dig: 5 }, then: [ `imani.smirk|Well, well. The rookie is brave tonight.`, `He comes very close, and whispers in your ear:`, `imani.smirk|That was cherry flavour. You owe me one.`, { sfx: 'heart' }, ] },
  ] } },
  `By the door, there's a suitcase. It's already packed.`,
  `imani.neutral|It's always packed. It's better to leave first, before people leave you.`,
];
STORY.date_natsumi = [
  { bg: 'club', on: ['natsumi'] },
  `A dance club. It's so loud that nobody can hear anything. You two just use your hands.`,
  `natsumi.smile|This is why I love clubs. In here, EVERYBODY is deaf.`,
  { ch: { q: `He teaches you a sign. You use it on everybody. Why is he laughing?`, opts: [
    { t: `"Haru. What did I just say to all these people?"`, fx: { natsumi: 10, dig: -6 }, then: [`natsumi.laugh|You said, "I'm lost. Where's my mummy?"`, ] },
    { t: `You already knew. Sign: "I know what it means. I did it to make you laugh."`, fx: { natsumi: 16 }, then: [ `natsumi.shock|You... STUDIED sign language?`, `natsumi.blush|That's not fair. Now I like you more.`, { sfx: 'heart' }] },
  ] } },
  `He pulls you to the dance floor. You dance like somebody fighting a chair.`, { cue: ['dance', 'natsumi'], shot: 'two' },
  `He puts your hands flat on the speaker, and his hands on top.`,
  { ch: { q: `You can feel the music through his hands.`, opts: [
    { t: `Close your eyes and follow him.`, fx: { natsumi: 12 }, then: [ `When you open your eyes, he's looking at you. It's a different look this time.`] },
    { t: `Do the robot dance.`, fx: { natsumi: 8, dig: -4 }, then: [`People make a circle around you. Then he joins in, and suddenly it's cool.`] },
    { t: `Pull him close, and sign "beautiful" with your hand on his.`, coin: 3, fx: { natsumi: 18 }, then: [`You practised that one for a whole week.`, `natsumi.blush|...Do it again. I didn't see.`, { sfx: 'heart' }] },
  ] } },
  { bg: 'streetn', on: ['natsumi'] },
  `natsumi.neutral|People are nice for one week. Then they get tired, and say, "Never mind, it's not important."`,
  `natsumi.neutral|Don't ever say "never mind" to me. Okay?`,
  { ch: { q: `He's looking at your face.`, opts: [
    { t: `Pinky promise.`, fx: { natsumi: 10 }, set: 'promise_nat', then: [`He hooks his little finger with yours, and pulls hard.`] },
    { t: `"Never mi..." No! Bad joke! Stop!`, fx: { natsumi: -4, dig: -4 }, then: [] },
  ] } },
];

STORY.c6 = [
  { title: 6, sub: 'The Towel', era: 'year', bg: 'sento' },
  `June. It rains and rains. Everybody is at the bathhouse to keep warm.`,
  { on: ['daigo'] },
  { on: ['daigo', 'safiya'] },
  `safiya.smirk|This is my robot, Mochi. She gives out towels. She's very gentle.`,
  { bg: 'bath', on: ['romeo'], look: 'yukata' },
  `The women's side. One tall wall. On the other side are the men. You're in your comfy clothes, drying your hair.`,
  `romeo.smirk|...Oh. Hello, kid. I was just... cleaning the wall.`,
  { ch: { q: `Romeo is on top of the wall, trying to peep at the women! What do you do?`, timer: 10, timeout: 1, opts: [
    { t: `Push the ladder away with a broom. "NO! That's WRONG!"`, fx: { dig: 10, daigo: 6, kaede: 5, imani: 5, natsumi: 5, safiya: 5 }, set: 'good_guy', then: [{ sfx: 'crash' }, `SPLASH. He falls into the cold pool on his side.`, `From the men's side, Malik shouts: "NICE SHOT! GOOD GIRL!"`, `Then a bar of soap flies over, and hits Romeo on the head.`] },
    { t: `"Smile, boss! I'm taking a video for all your guests."`, fx: { dig: 6, kaede: 3, imani: 6, natsumi: 6, safiya: 3 }, then: [`He hides his face with both hands. Those hands were holding the wall.`, { splash: true }, `SPLASH. All the grandmothers clap.`] },
    { t: `Shout: "BOSS DAIGO'S WIFE IS COMING!"`, fx: { dig: 5, natsumi: 3, imani: 6, romeo: 3 }, then: [`Romeo falls off the ladder. On the men's side, forty men hide under the water.`] },
  ] } },
  { tension: true, on: [] },
  { sfx: 'alarm', shake: true },
  `Then the lights flicker. The robot's eyes turn red.`,
  `"NOT. ENOUGH. TOWELS. COLLECTING. ALL. TOWELS."`,
  { sfx: 'crash', shake: true, flash: 'white' },
  `The robot breaks through the door! You run! She wants the big towel on your shoulders!`,
  { bg: 'sento' },
  `You run into the front hall. You feel a small pull. The towel is gone.`,
  { on: ['imani', 'natsumi'], sfx: 'sting', nohero: true },
  `Sixty people stop and look at you. And at your pyjamas.`,
  `imani.laugh|OH. MY. GOD.`,
  { ch: { q: `Pink pyjamas. With ducks. And a big hole over your polka-dot underwear. Cover it! NOW!`, timer: 6, timeout: 3, opts: [
    { t: `The plant!`, fx: { dig: -8, imani: 5 }, then: [ { shake: true, sfx: 'shock' }, `imani.laugh|IT'S A CACTUS! SHE TOOK THE CACTUS!`] },
    { t: `The "PLEASE COME AGAIN" sign!`, fx: { dig: -6, natsumi: 6, safiya: 3 }, then: [`It says PLEASE COME AGAIN in three languages.`, `natsumi.laugh|FIVE STARS! WILL COME AGAIN!`] },
    { t: `Hands on hips. Stand proud. "Good evening, everybody. Yes. Ducks."`, fx: { dig: -15, imani: 10, natsumi: 8 }, then: [ `Silence. Then one old lady starts to clap.`, { sfx: 'applause' }, `imani.love|So CONFIDENT! Somebody give that girl a DRINK!`] },
    { t: `Freeze.`, fx: { dig: -20 }, then: [`A kind old lady puts a paper cup in front of the hole. It's a very small cup.`] },
  ] } },
  { on: ['safiya'] },
  `safiya.shock|I'M NOT LOOKING! MOCHI, STOP! SIT!`,
  { sfx: 'thunder', dark: true },
  `Click. The robot stops. And every light on Sunny Street goes out.`,
  { on: [], tension: false, nohero: false },
  `Boss Daigo puts his giant jacket on you.`,
  `You find a bench in the dark. Somebody is already sitting there.`,
  { gen: s => { const r = ranked(s), id = r[0] || LOVES.slice().sort((a, b) => s.stats[b] - s.stats[a])[0]; s.flags['fl_' + id] = true; return [{ go: 'steam_' + id }]; } },
  { dark: false, bg: 'sento', on: ['daigo'], sfx: 'bell' },
  { on: ['reiji'], look: '' },
  `The lights come back. The front door opens. It's Reiji, in an expensive suit.`,
  `He looks at you. At the giant jacket. At the ducks.`,
  `reiji.neutral|My father's company bought this whole street. On Christmas Eve, they will knock it down.`,
  { sfx: 'sting', shake: true, flash: 'red' },
  { on: ['daigo'] },
  `daigo.shock|...My father built this place.`,
  { go: 'c7' },
];
STORY.steam_kaede = [
  { on: ['kaede'], look: 'yukata' },
  `It's Kaito. In the dark, he isn't shy at all.`,
  `kaede.neutral|You know, I can hear when people smile. You're smiling now.`,
  { ch: { q: `His shoulder is touching yours.`, opts: [
    { t: `"What do I sound like?"`, fx: { kaede: 10 }, then: [ `kaede.blush|Low and warm. I put you in a song last week. ...Forget I said that.`, { sfx: 'heart' }] },
    { t: `Share your milk with him. One bottle, two straws.`, fx: { kaede: 8 }, then: [`You both lean in. Your foreheads bump. Nobody moves back.`, { sfx: 'heart' }] },
  ] } },
];
STORY.steam_safiya = [
  { on: ['safiya'] },
  `It's Adam. He's holding the robot's head.`,
  `safiya.sad|I broke the bathhouse. I broke my robot.`,
  `safiya.blush|And I saw a DUCK. Only ONE duck. That's my final answer.`,
  { ch: { q: `He's trying to laugh. But he's sad.`, opts: [
    { t: `"You built something amazing. She just loves towels too much."`, fx: { safiya: 10 }, then: [`safiya.smile|...She really loves towels.`, `You find a candle, and put it between you. One metre apart. Exactly.`, { sfx: 'heart' }] },
    { t: `Pick up a screwdriver. "Teach me. We'll fix her together."`, fx: { safiya: 12 }, then: [`You fix the robot by candlelight. Nobody wants to say "it's done".`, `safiya.blush|...I think this screw is loose. Better check again.`, { sfx: 'heart' }] },
  ] } },
];
STORY.steam_imani = [
  { on: ['imani'], look: 'yukata' },
  `It's Malik. You can smell his cherry lollipop.`,
  `imani.smirk|Nice jacket. Too bad. I was enjoying the ducks.`,
  `imani.neutral|Most bathhouses here say no to tattoos. Boss Daigo just said, "Pretty flowers."`,
  { ch: { q: `In the dark, his voice is different. No jokes.`, opts: [
    { t: `"They really are pretty flowers."`, fx: { imani: 10 }, then: [`He puts your hand on his wrist.`, `imani.neutral|This flower is for my grandmother. She lived on one street her whole life.`, `imani.blush|...Now I think I understand her.`, { sfx: 'heart' }] },
    { t: `"Then stay longer than two years."`, fx: { imani: 8 }, then: [`He doesn't answer. He puts his head on your shoulder.`, { sfx: 'heart' }] },
  ] } },
];
STORY.steam_natsumi = [
  { on: ['natsumi'], look: 'yukata' },
  `It's Haru. It's so dark that he can't see your lips or your hands.`,
  `He's scared. He tries to grab your arm, and misses.`,
  { ch: { q: `How do you talk to him?`, timer: 10, timeout: 1, opts: [
    { t: `Take his hand. Write letters on his palm with your finger.`, fx: { natsumi: 16 }, then: [`You write slowly. I. A. M. H. E. R. E.`, `He writes back. S. T. A. Y.`, `You stay until the lights come back.`, { sfx: 'heart' }] },
    { t: `Shine your phone light on your own face.`, fx: { natsumi: 10 }, then: [`You look like a ghost. He laughs, and he isn't scared any more.`, `natsumi.laugh|You look like a sad moon.`, `natsumi.blush|...Leave the light on. Please.`, { sfx: 'heart' }] },
  ] } },
];

// ===== STORY, chapters 7 to 13 =====
const main = s => (s.main ? [s.main] : []);
const byLove = o => ({ gen: s => o[s.main] || o.none || [] });

STORY.c7 = [
  { title: 7, sub: 'Bad News', era: 'year', bg: 'street' },
  `July. There's a notice on every door. They want to knock down Sunny Street on Christmas Eve!`,
  { on: ['genzo', 'daigo'] },
  `genzo.neutral|If enough people vote for it, our street is protected by law. The vote is on the twenty-third of December.`,
  { on: ['kota', 'riku'] },
  `riku.smile|So we make a FESTIVAL! Food, music, lights! The biggest one EVER!`,
  { ch: { q: `Everybody looks at you.`, opts: [
    { t: `Stand on a chair. "Let's give them the best night of their lives!"`, fx: { street: 12, dig: 4 }, then: [ { on: ['imani', 'safiya'] }, `imani.smile|I'm in.`, `safiya.love|I'm SO in! I'm going to build something ILLEGAL!`] },
    { t: `"First, let's find out why they want our street so badly."`, fx: { street: 8, reiji: 4 }, then: [`genzo.smile|Hm. You're growing up, young lady.`] },
  ] } },
  byPath({ uni: [{ go: 'c7_uni' }], work: [{ go: 'c7_work' }], manga: [{ go: 'c7_manga' }], host: [{ go: 'c7_host' }] }),
  { bg: 'bridge', on: ['reiji'] },
  `That night, somebody is alone under the bridge, secretly eating cheap pudding.`,
  { ch: { q: `It's Reiji! There's pudding on his chin.`, opts: [
    { t: `Sit down next to him. Eat pudding together.`, fx: { reiji: 14 }, set: 'pudding', then: [ `reiji.sad|Boss Daigo carried me on his shoulders once. That was the happiest day of my life.`] },
    { t: `"You're knocking down my home."`, fx: { reiji: 3, dig: 3 }, then: [ `reiji.neutral|I know. Sixty-three people live there. I counted two times.`] },
    { t: `Take a photo of him. Use it against him.`, fx: { reiji: -10, street: 3 }, set: 'pudding_photo', then: [ `He walks away and leaves his pudding. You won. So why do you feel bad?`] },
  ] } },
  { evening: true },
  { go: 'c8' },
];
STORY.c7_uni = [
  { bg: 'campus' },
  `Your report about Sunny Street gets top marks. Then you see the stamp of Reiji's father's company.`,
  `They're using YOUR homework to knock down the street!`,
  { ch: { q: `The professor wants you to sign it.`, timer: 10, timeout: 2, opts: [
    { t: `Don't sign. "Those grandmothers trusted me."`, fx: { path: 6, street: 10, dig: 5 }, then: [ `"Then write a better one," he says. "One that wins."`] },
    { t: `Sign, but add one more chapter: why we must save this street.`, fx: { path: 12, street: 6 }, then: [`You write forty pages in one night.`] },
    { t: `Just sign. It's only homework.`, fx: { path: 6, street: -8, dig: -5 }, then: [`You sign it. It doesn't feel good.`] },
  ] } },
];
STORY.c7_work = [
  { bg: 'sento', on: ['daigo'] },
  `You find eleven letters from the bank. All of them say: PAY NOW.`,
  `Boss Daigo sold his sumo trophies to pay your salary.`,
  { ch: { q: `You turn around. He's standing there.`, timer: 10, timeout: 2, opts: [
    { t: `"Boss, why didn't you tell me?"`, fx: { daigo: 12, path: 5 }, then: [ `daigo.sad|...You were happy. You sing. When you clean. It's nice.`, `You hug him. It's like hugging a big warm wall. The wall is crying.`] },
    { t: `"Let's fix this! Open late, live music, special drinks. We start tonight!"`, fx: { path: 14, daigo: 6, street: 6 }, then: [`By August, people are lining up outside. Boss Daigo has to lie down.`] },
    { t: `Act like you didn't see anything.`, fx: { path: -2, daigo: -4 }, then: [`You put the letters back. He knows that you know.`] },
  ] } },
];
STORY.c7_manga = [
  { bg: 'desk', on: ['kuroda'] },
  `You drew a new comic: "The Four Princes of Sunny Street." It's about the guys.`,
  `Ms. Kuroda reads it. Then he reads it again.`,
  `kuroda.shock|These men feel real. I love them.`,
  `kuroda.smirk|I'll print it in September. They know they're in it, right?`,
  { ch: { q: `They don't know.`, timer: 10, timeout: 2, opts: [
    { t: `"Give me one day. I have to ask them first."`, fx: { path: 8, kaede: 6, safiya: 6, imani: 6, natsumi: 6, dig: -3 }, set: 'asked_manga', then: [ `Kaito wants more swearing. Adam wants to win more. Malik wants nicer boots. Haru fixes all the hands.`, ] },
    { t: `Change their names and their hair.`, fx: { path: 8 }, then: [`Everybody still knows in four seconds. At least you tried.`] },
    { t: `"...Yes. Of course they know." (Lie)`, fx: { path: 14, dig: -6 }, set: 'secret_manga', then: [`kuroda.neutral|Good.`, ] },
  ] } },
];
STORY.c7_host = [
  { bg: 'club', on: ['romeo'] },
  `Romeo is sitting in the dark with a letter from Reiji's father's company.`,
  `romeo.sad|They own this building too, kid.`,
  `romeo.neutral|I can keep my club. But you must give them names. People who might sell their house.`,
  { ch: { q: `What do you say?`, timer: 10, timeout: 2, opts: [
    { t: `"No. And you don't want me to do it."`, fx: { path: 6, romeo: 12, dig: 6, street: 5 }, then: [ `romeo.sad|That's my rejection number 1,205. The first one that makes me proud.`] },
    { t: `"Give them names. FAKE names."`, fx: { path: 12, romeo: 8, street: 6 }, then: [`You write "Mr. Meow". He's the cat. The company sends him eleven letters.`] },
    { t: `"...How many names do they want?"`, fx: { path: 8, street: -10, dig: -8 }, set: 'gave_names', then: [`You give them two names. Only two. But it's two families.`] },
  ] } },
];

STORY.c8 = [
  { title: 8, sub: 'Fireworks', era: 'year', bg: 'streetn', look: 'yukata' },
  `August. The summer fireworks. Everybody wears a yukata, a thin summer kimono. Yours is inside out.`,
  { on: ['romeo'] },
  `romeo.neutral|Who you watch the fireworks with means something. Choose with your heart.`,
  { ch: { q: `Who will you watch the fireworks with?`, big: true, optsFn: s => [
    ...LOVES.filter(id => s.flags['fl_' + id] && s.stats[id] >= 18).sort((a, b) => s.stats[b] - s.stats[a]).map(id => ({ t: `${CASTINFO[id].name}.`, fx: { [id]: 6 }, fn: st => { st.main = id; } })),
    { t: `Nobody. I'll go with Tetsu.`, fx: { tetsu: 8 }, fn: st => { st.main = null; } },
  ] } },
  { bg: 'river', on: ['tetsu'] },
  `You find Tetsu by the river. A very small policewoman is holding his hand.`,
  `tetsu.blush|This is Minami. We've been together since February.`,
  `tetsu.sad|You were so lonely! I didn't know how to tell you!`,
  { ch: { q: `Your best friend hid a girlfriend for six months.`, opts: [
    { t: `Hug him. "You idiot. I'm so happy for you!"`, fx: { tetsu: 14, dig: 5 }, then: [`He cries. Minami cries. You cry.`] },
    { t: `"So who's wearing the radish now, huh?"`, fx: { tetsu: 8 }, then: [`tetsu.shock|Wait, I'm not single! That means I already WON!`, ] },
    { t: `Take his candy apple and walk away without a word.`, fx: { tetsu: 5, dig: 2 }, then: [`You walk ten steps. Then you come back, and give him half.`] },
  ] } },
  { on: [] },
  { gen: s => {
    if (!s.main) return [{ go: 'fw_none' }];
    const rival = ranked(s).find(id => id !== s.main && s.stats[id] >= 24);
    if (rival && !s.flags.loyal) { s.rival = rival; return [{ go: 'fw_two' }, { go: 'fw_go' }]; }
    return [{ go: 'fw_go' }];
  } },
  { go: 'c9' },
];
STORY.fw_go = [byLove({ kaede: [{ go: 'fw_kaede' }], safiya: [{ go: 'fw_safiya' }], imani: [{ go: 'fw_imani' }], natsumi: [{ go: 'fw_natsumi' }], none: [{ go: 'fw_none' }] })];
STORY.fw_two = [
  { gen: s => { const A = CASTINFO[s.main].name, B = CASTINFO[s.rival].name; return [
    { on: [s.main], sfx: 'heart' },
    `${s.main}.blush|You came! ...I was scared you wouldn't.`,
    `${A}, in his festival clothes. So handsome that you forget your own name. Then another guy calls it.`,
    { on: [s.main, s.rival], sfx: 'sting', shake: true },
    `${s.rival}.smile|{name}! There you are! You told me you'd...`,
    { tension: true },
    { ch: { q: `You asked out two guys, and now they're both here!`, timer: 9, timeout: 3, opts: [
      { t: `Tell the truth. "I'm sorry, ${B}. I should have told you. I like ${A}."`, fx: { [s.main]: 12, [s.rival]: -18, dig: -3 }, fn: st => { delete st.flags['fl_' + st.rival]; }, then: [`${s.rival}.sad|...Okay. At least you said it to my face.`, `He gives you his candy apple, and walks away.`, { on: [s.main] }, ] },
      { t: `Tell the truth. "I'm sorry, ${A}. I like ${B}."`, fx: { [s.rival]: 14, [s.main]: -20, dig: -4 }, fn: st => { const m = st.main; delete st.flags['fl_' + m]; st.main = st.rival; st.rival = m; }, then: [`${s.main}.sad|...You invited me here to tell me THAT?`, { on: [s.rival] }, `${s.rival}.neutral|...I don't know if I should be happy right now.`] },
      { t: `"Oh, him? He's my cousin." (Lie)`, fx: { dig: -10 }, set: 'two_timer', then: [`${s.rival}.neutral|...Your cousin.`, `They decide to believe you. For now. This will explode one day.`, { on: [s.main] }] },
      { t: `Jump into the river.`, fx: { dig: -18, [s.main]: 4, [s.rival]: 2 }, set: 'two_timer', then: [{ splash: true }, `SPLASH. Both guys laugh too hard to be angry. For now.`, { on: [s.main] }] },
    ] } },
    { tension: false },
  ]; } },
];
STORY.fw_kaede = [
  { bg: 'river', on: ['kaede'] },
  `A million people is too much for Kaito. You hide together behind a drinks machine.`,
  `kaede.blush|I like it when it's this loud. Nobody can hear me.`,
  `A big firework goes off. He says something, but you can't hear it.`,
  { ch: { q: `His face is very, very red. What did he say?`, opts: [
    { t: `"Say it again. When it's quiet."`, fx: { kaede: 12 }, then: [`The last firework ends. A million people go silent. And in that silence:`, `kaede.blush|I SAID I LIKE YOU.`, { sfx: 'heart' }] },
    { t: `Kiss him.`, fx: { kaede: 14 }, set: 'kiss_kaede', then: [`He makes the kettle sound.`, { kiss: 'kaede' }, `Then he kisses you back. He's wanted to do that for four months.`, { sfx: 'firework' }, { sfx: 'heart' }, { text: 'kaede', msgs: [`I'M STANDING NEXT TO YOU BUT I CAN'T TALK SO I'M TYPING`, `again`] }] },
  ] } },
];
STORY.fw_safiya = [
  { bg: 'river', on: ['safiya'] },
  `You two sit one metre apart. Farah is watching on video, with her mum and two aunts. They have snacks.`,
  { ch: { q: `There's one metre between you, and no touching. What do you do?`, opts: [
    { t: `Hold out the end of your sleeve to him.`, fx: { safiya: 14 }, then: [`He looks at your sleeve. Slowly, the phone turns away to face the river.`, { near: 'safiya' }, `Adam holds the very end of your sleeve, with two fingers.`, `safiya.blush|...This is the naughtiest thing I've ever done.`, { sfx: 'heart' }] },
    { t: `"Will you take me there one day? To your home?"`, fx: { safiya: 12 }, then: [`safiya.shock|...You know what it means, right? If I bring a girl home?`, `safiya.love|My whole family will check you! ALL of them! Even Auntie Zaharah!`, { sfx: 'heart' }] },
  ] } },
];
STORY.fw_imani = [
  { bg: 'river', on: ['imani'] },
  `Malik found a rooftop. The lock is broken. Don't ask how.`,
  { ch: { q: `He turns around, so you can look at his tattoos properly.`, opts: [
    { t: `"Which one hurt the most?"`, fx: { imani: 12 }, then: [`imani.neutral|...Nobody ever asks me that.`, `He points at a tiny key, near his neck. It's for his old home in London.`, `You touch it softly, with one finger. He closes his eyes.`, { sfx: 'heart' }] },
    { t: `Kiss him before you get scared.`, fx: { imani: 14 }, set: 'kiss_imani', then: [{ kiss: 'imani' }, `He lets you kiss him for one second. Then he kisses you back, much better.`, { sfx: 'firework' }, { sfx: 'heart' }, `imani.smirk|That's one cherry paid back. You still owe me more.`] },
  ] } },
];
STORY.fw_natsumi = [
  { bg: 'river', on: ['natsumi'] },
  `Haru pulls you to the front, where it's the loudest. He puts your hand on his chest.`,
  { sfx: 'firework', shake: true },
  `BOOM. You can feel the sound inside him.`,
  { ch: { q: `His heart is beating faster than the fireworks.`, opts: [
    { t: `Sign: "I like you." Get it right!`, fx: { natsumi: 14 }, then: [`You get it wrong.`, `natsumi.laugh|You LEMON me?`, `natsumi.blush|...I lemon you too, idiot.`, { sfx: 'heart' }] },
    { t: `Kiss him at the biggest boom.`, fx: { natsumi: 14 }, set: 'kiss_natsumi', then: [`You count. Three. Two. One.`, { kiss: 'natsumi' }, { sfx: 'firework', shake: true }, { sfx: 'heart' }, `natsumi.love|AGAIN! For science!`] },
  ] } },
];
STORY.fw_none = [
  { bg: 'river', on: ['tetsu'] },
  `So you watch the fireworks with Tetsu and his girlfriend. You're holding everybody's bags.`,
  { ch: { q: `The sky is so beautiful tonight.`, opts: [
    { t: `"Yeah. You know what? I'm okay."`, fx: { dig: 10, tetsu: 6 }, then: [`You turn around. Half the street is here. And they saved you a seat.`] },
    { t: `"Pass me the squid."`, fx: { dig: 4, tetsu: 4 }, then: [`He holds your shoulder for a while. Good squid. Good friend.`] },
  ] } },
];

STORY.c9 = [
  { title: 9, sub: 'His Secret', era: 'year', bg: 'shrine', look: '' },
  `October. The leaves turn red. And tonight, a secret comes out.`,
  { gen: s => s.flags.secret_manga ? [{ go: 'manga_blow' }] : [] },
  byLove({ kaede: [{ go: 'c9_kaede' }], safiya: [{ go: 'c9_safiya' }], imani: [{ go: 'c9_imani' }], natsumi: [{ go: 'c9_natsumi' }], none: [{ go: 'c9_none' }] }),
  { evening: true },
  { go: 'c10' },
];
STORY.manga_blow = [
  { on: ['imani', 'kaede'], sfx: 'sting' },
  `Your comic is out. All four guys are here. Nobody is smiling.`,
  `imani.angry|"He always packs his suitcase, because he's scared of love." Who is that, {name}?!`,
  `kaede.sad|...You drew the worst day of my life.`,
  { on: ['safiya', 'natsumi'] },
  { ch: { q: `They trusted you. And you never asked them.`, timer: 12, timeout: 2, opts: [
    { t: `"I was wrong. No excuse. I'll stop the comic tonight."`, fx: { kaede: -4, safiya: -4, imani: -4, natsumi: -4, path: -10, dig: 5 }, then: [`You call Ms. Kuroda in front of them, and cancel it.`, `natsumi.neutral|Good. NOW you can ask us properly.`, ] },
    { t: `"But it's the best thing I ever made!"`, fx: { kaede: -14, safiya: -12, imani: -14, natsumi: -12, path: 6, dig: -6 }, then: [`imani.neutral|Yeah. It really is. That's why it hurts.`, `They walk out quietly. You wish they would shout at you.`] },
    { t: `Say nothing.`, fx: { kaede: -12, safiya: -12, imani: -12, natsumi: -12, dig: -10 }, then: [`Nobody says anything. It's a very long night.`] },
  ] } },
];
STORY.c9_kaede = [
  { on: ['kaede'] },
  `kaede.shock|A famous orchestra wants me to try out! Somebody sent them a recording of me!`,
  { ch: { q: `He's staring at you.`, opts: [
    { t: `"It wasn't me! I swear!"`, fx: { kaede: 4 }, then: [`Two small boys are hiding behind the bridge with a tablet. "No comment," says Kota.`, ] },
    { t: `"You should try. You're good enough."`, fx: { kaede: 2 }, then: [`kaede.angry|You should go and fall in a HOLE!`, ] },
  ] } },
  { bg: 'concert', on: ['kaede'], tension: true },
  { cue: ['violin', 'kaede'], shot: 'low' }, `The big day. Six judges. He walks out, and lifts his violin.`,
  `One judge whispers: "Wait, isn't that the guy from the video?"`,
  { sfx: 'heartbeat' },
  `He stops. He can't move. It's happening again.`,
  { ch: { q: `You're next to the light switches. Do something!`, timer: 10, timeout: 2, opts: [
    { t: `Turn off all the lights!`, fx: { kaede: 22 }, set: 'kaede_played', then: [{ dark: true, sfx: 'door' }, `In the dark, one note. Low and warm. It's YOUR note.`, { cue: ['violin', 'kaede'], shot: 'xclose' }, `Then the whole song. The lights come back on, and he's still playing.`, { dark: false, sfx: 'applause' }, `kaede.love|I DIDN'T STOP! DID YOU HEAR? I DIDN'T BLOODY STOP!`, ] },
    { t: `Walk onto the stage. Sit down, and face the wall.`, fx: { kaede: 20, dig: -5 }, set: 'kaede_played', then: [ `"What are you doing?" says one judge.`, `you|I'm the bridge.`, { sfx: 'applause' }, `kaede.blush|...You idiot. My idiot.`] },
    { t: `Shout: "YOU CAN DO IT!"`, fx: { kaede: -8, dig: -6 }, then: [ `kaede.sad|...Please don't look at me. Nobody look at me.`, `He runs away.`] },
  ] } },
  { tension: false },
  W(s => s.flags.kaede_played, [{ bg: 'bridge', on: ['kaede'] }, `kaede.neutral|They want me! It's a real orchestra. A real job.`, `kaede.blush|But... will you still come to the bridge with me?`, `you|Every night. I'll stand at my wall.`, { sfx: 'heart' }]),
];
STORY.c9_safiya = [
  { on: ['safiya'] },
  `safiya.shock|Don't panic. My dad's here.`,
  `safiya.dead|Here behind you.`,
  { bg: 'street', on: ['safiya'], tension: true },
  `Mr. Rahman, his father. He gives you one very serious nod.`,
  `He flew seven hours to ask you one question.`,
  `"What are your plans with my son?"`,
  { ch: { q: `Everybody stops eating. How do you answer?`, timer: 12, timeout: 3, opts: [
    { t: `"Sir, I want to lose to him at everything, for the rest of my life."`, fx: { safiya: 22, dig: 6 }, set: 'dad_ok', then: [ `His moustache starts to shake. He's laughing!`, `"This one can stay," he tells Farah. "Did you record that?"`] },
    { t: `"I don't know everything about your religion yet, sir. But I'm reading. I have some questions."`, fx: { safiya: 24 }, set: 'dad_ok', then: [ `He reads your notes slowly. "This is a very good question," he says.`, { sfx: 'heart' }, `safiya.sad|You never told me you were doing that.`, ] },
    { t: `"Sir, please have some fried chicken. It's halal. I checked four times."`, fx: { safiya: 14 }, set: 'dad_ok', then: [`He eats eleven pieces. He doesn't say yes. But he asks for the recipe.`] },
    { t: `Hide under the table.`, fx: { safiya: -10, dig: -14 }, then: [`He lifts the tablecloth. You're hugging the table leg.`, `safiya.sad|...Four minutes and ten seconds.`] },
  ] } },
  { tension: false, bg: 'workshop', on: ['safiya'] },
  `safiya.neutral|My dad wants me to come home, and run his company.`,
  `safiya.neutral|And don't change yourself just to keep me. If you change, it must be from your own heart.`,
  { ch: { q: `What do you say?`, opts: [
    { t: `"Then I'll take my time, and I'll be sincere. And about the job, you decide. It's your life."`, fx: { safiya: 14 }, then: [`safiya.sad|Everybody tells me what to do. You're the first person who didn't.`, { sfx: 'heart' }] },
    { t: `"Please don't go."`, fx: { safiya: 6 }, then: [`safiya.blush|...I didn't say I'm going. I said he ASKED.`, ] },
  ] } },
];
STORY.c9_imani = [
  { bg: 'studio', on: ['imani'] },
  `Malik's shop is empty. The suitcase is in his hand.`,
  { sfx: 'sting' },
  `imani.neutral|It's been two years. That's my rule. Don't make it sad.`,
  { ch: { q: `He won't look at you.`, timer: 12, timeout: 2, opts: [
    { t: `"You still owe me a tattoo."`, fx: { imani: 10 }, then: [ `you|If you're leaving, then leave something with me.`, `imani.sad|...Sit down, then.`] },
    { t: `"You're not bored. You're scared."`, fx: { imani: 6 }, then: [`imani.angry|Scared of WHAT? Of THIS?`, `imani.sad|...I've never had this. Okay? Sit down. Let me draw something.`] },
    { t: `"Okay. Take care of yourself."`, fx: { imani: -10 }, then: [ `Forty minutes later, you run to the train station. You're only wearing one shoe.`, { bg: 'station', on: ['imani'], fx: { imani: 10, dig: -5 } }, `imani.laugh|Where's your SHOE?`, ] },
  ] } },
  { bg: 'studio', on: ['imani'] },
  `He gives you a tattoo on your wrist. He keeps his head down.`,
  `imani.sad|I always leave first. So nobody has ever really been mine.`,
  { ch: { q: `The tattoo is tiny. It's a door. A little bit open.`, opts: [
    { t: `"I'm not asking you to stay. I'm asking if I can help you unpack."`, fx: { imani: 20 }, set: 'imani_unpack', then: [ `The suitcase falls open. It's full of YOUR banana drawings. He kept every one.`, `imani.blush|...Don't look at that!`, { sfx: 'heart' }] },
    { t: `Kiss the ink on his fingers.`, coin: 4, fx: { imani: 24 }, set: 'imani_unpack', then: [ `imani.blush|...That's ink. That's so dirty.`, `imani.smirk|Lock the door.`, `You lock the door. The lights go off.`, { sfx: 'heart' }, `In the morning, the suitcase is empty. There's a note on the pillow: PAID IN FULL.`] },
    { t: `"At least come back and visit."`, fx: { imani: -4 }, then: [`imani.neutral|Yeah. Sure.`, `It's not a yes. It's not a no.`] },
  ] } },
];
STORY.c9_natsumi = [
  { bg: 'dance', on: ['natsumi'] },
  `You find a letter in Haru's bag. A dance company in Berlin wants him. For two years.`,
  { ch: { q: `He knew for three months, and never told you.`, timer: 12, timeout: 2, opts: [
    { t: `Sign it with your hands: "Why didn't you tell me?"`, fx: { natsumi: 10 }, then: [`natsumi.sad|You'd say, "Go!" You'd be so nice about it. And I'm TIRED of being brave!`, ] },
    { t: `"Were you ever going to tell me?"`, fx: { natsumi: 2 }, then: [`natsumi.angry|There's NO good time! You're ALWAYS smiling at me!`] },
    { t: `Look away. "Never mind. It's not important."`, fx: { natsumi: -20 }, set: 'never_mind', then: [{ sfx: 'crash', shake: true }, `Those are the exact words he told you never to say.`, `His hands drop. He has nothing to say to you.`] },
  ] } },
  `You two have a big fight, in sign language. You try to sign "I'll miss you", but you get it wrong.`,
  `natsumi.shock|You'll... HAUNT me? Like a ghost?`,
  { ch: { q: `He's staring at your hands.`, opts: [
    { t: `"...Yes. That too."`, fx: { natsumi: 16 }, set: 'nat_true', then: [`He laughs. He doesn't want to, but he can't stop.`, `You both end up on the floor, laughing and crying together.`, `natsumi.blush|Okay. Now say it properly. I'll wait.`, `You try again, slowly. He waits until you get it right.`, { sfx: 'heart' }] },
    { t: `Stamp on the floor. The beat of your first dance together.`, fx: { natsumi: 18, dig: -4 }, set: 'nat_true', then: [`He feels it through the floor. His lips start to shake.`, `He stamps back. One, two. You don't know what it means. But it's not goodbye.`, { sfx: 'heart' }] },
    { t: `"Go to Berlin. I'll be fine."`, fx: { natsumi: -4 }, then: [ `He squeezes your hand one time, and walks out.`] },
  ] } },
];
STORY.c9_none = [
  { on: ['genzo'] },
  `You're sitting alone on the temple steps. Then you see the old man next to you.`,
  `genzo.neutral|No boy.`,
  `you|No boy.`,
  `genzo.smile|I looked for a wife for one year. Found nobody. Then I helped a lady carry some flower pots.`,
  { ch: { q: `A leaf falls on his head.`, opts: [
    { t: `"So I should stop looking?"`, fx: { genzo: 8, dig: 8 }, then: [`genzo.neutral|No. You should help somebody carry something.`, `He gives you his broom. You sweep the whole hill. You feel better.`] },
    { t: `"What was she like?"`, fx: { genzo: 12 }, then: [`genzo.smile|Loud.`, ] },
  ] } },
  { on: ['tetsu', 'romeo'], bg: 'yatai' },
  `When you get home, the gang is waiting with a cake. It says SORRY ABOUT MEN.`,
];

STORY.c10 = [
  { title: 10, sub: 'The Offer', era: 'year', bg: 'street' },
  `November. The vote is next month. There are festival posters on every wall.`,
  { on: ['reiji'] },
  { bg: 'tower', on: ['reiji'], tension: true },
  `Reiji's father wants to see you. Forty-fourth floor. Sunny Street looks as small as a stamp.`,
  `"Everybody has a dream, girl," he says. "I know yours."`,
  byPath({
    uni: [`A free scholarship to London, and a good job. "Just say your report was wrong."`],
    work: [`A cheque, and a brand new bathhouse with your name on it. "Just make the fat man sign."`],
    manga: [`Your own comic in full colour. Even an anime! "Just don't come to the festival."`],
    host: [`The keys to the biggest club in Tokyo. "Just keep your friends busy on the night of the vote."`],
  }),
  { ch: { q: `Everything you ever wanted. Do you take it?`, timer: 14, timeout: 2, big: true, opts: [
    { t: `"No, thank you. I live on Sunny Street."`, fx: { street: 15, dig: 12, reiji: 10, genzo: 5 }, set: 'refused', then: [`Best line of your life. Then you walk straight into a glass door.`, { sfx: 'thwack' }, `reiji.smile|...You have to pull it.`] },
    { t: `Take it. Then secretly use his money for the festival!`, req: s => s.stats.path >= 45, fx: { street: 10, path: 8, reiji: 4 }, set: 'double', then: [`you|Thank you, sir. I'll use this very, very well.`, `reiji.smirk|You're going to do something bad with that money, right?`, `you|Lots of crackers.`] },
    { t: `Take it. You're tired of being poor.`, fx: { path: 20, street: -12, dig: -6, reiji: -8 }, set: 'took_offer', then: [`You sign. The pen is very heavy.`, `reiji.sad|...I see. I thought you... no. Forget it.`] },
  ] } },
  { tension: false, bg: 'streetn', on: ['riku'] },
  `Back home, Riku is running towards you. He isn't smiling.`,
  { sfx: 'sting' },
  `riku.sad|It's Grandpa Genzo! He won't wake up!`,
  { bg: 'hospital', on: ['tetsu', 'daigo'] },
  `The hospital. The whole street is waiting outside his room.`,
  `The doctor comes out. "He's asleep," she says.`,
  `tetsu.sad|...You mean... he's...`,
  `"I mean he's SLEEPING. He's taking a NAP. He SNORED in the MRI. Please go home."`,
  { sfx: 'laugh' },
  { on: ['genzo'] },
  `You stay with him. At three in the morning, he opens one eye.`,
  `There's an old photo in his wallet. A woman holding flowers. And two buttons. One of them is yours.`,
  `genzo.neutral|My wife, Hana. She had the flower shop. She took my button in 1962.`,
  `genzo.neutral|When I sweep in the morning, I feel like she's still inside. I just can't see her.`,
  { ch: { q: `You hold his hand. It's as light as paper.`, opts: [
    { t: `"Nobody will knock down that street. I promise."`, fx: { street: 12, genzo: 14 }, then: [`genzo.smile|...No. I don't think they will.`, ] },
    { t: `Hold his hand until he falls asleep again.`, fx: { genzo: 16, dig: 6, street: 6 }, then: [`It takes four seconds. He's a champion.`] },
  ] } },
  { evening: true },
  { go: 'c11' },
];

const has = (s, id, n) => (s.stats[id] || 0) >= n;
STORY.c11 = [
  { title: 11, sub: 'Save Sunny Street', era: 'year', bg: 'festival', look: 'winter' },
  `The festival is tonight. At nine o'clock, everybody votes. If we lose, they knock down the street tomorrow.`,
  { fn: s => { s.stats.crowd = Math.round(Math.max(8, Math.min(40, 6 + s.stats.street * 0.4))); s.duel = true; s.acts = []; } },
  { on: ['kota', 'riku'], tension: true },
  `kota.neutral|This bar shows how many people like us. We need seventy-five.`,
  W(s => s.flags.took_offer, [
    { on: ['tetsu'] },
    `tetsu.sad|Bro. You took money from Reiji's father. Is it true?`,
    { ch: { q: `The contract is inside your jacket. What do you do?`, timer: 10, timeout: 1, opts: [
      { t: `Tear it up in front of everybody!`, fx: { crowd: 10, path: -22, dig: 5, tetsu: 8, reiji: 8 }, fn: s => { s.flags.took_offer = false; s.flags.tore = true; }, then: [`It won't tear. You have to use your teeth.`, `tetsu.love|THERE he is! THAT'S my idiot!`] },
      { t: `"I'm sorry. It's my whole future."`, fx: { crowd: -14, tetsu: -14, kaede: -14, safiya: -14, imani: -14, natsumi: -14, dig: -8 }, then: [`Nobody shouts at you. Tetsu just goes back to his noodles. That hurts more.`] },
    ] } },
  ]),
  { on: [] },
  `Then the big screen turns on. It's Reiji's father. His face is as big as a house.`,
  `"This street is old and dirty. I'll give you a shopping mall. Vote for me."`,
  { ch: { q: `You're holding the microphone. Two thousand people are looking at you.`, timer: 12, timeout: 2, opts: [
    { t: `"Put up your hand if you ever felt lonely in this city."`, fx: { crowd: 14, dig: 4 }, then: [ `you|Me too. This street gave me a room, a job, friends and a raccoon. Please don't turn it into a car park.`, { sfx: 'applause' }] },
    { t: `"That cat is our MAYOR! Show some RESPECT!"`, fx: { crowd: 11, dig: -2 }, then: [`The cat walks out at the perfect moment. He yawns. The crowd goes crazy.`, { sfx: 'applause' }] },
    { t: `Drop the microphone, like a rapper.`, fx: { crowd: -5, dig: -8 }, then: [`It lands on your foot. Everybody hears you scream.`] },
  ] } },
  `Showtime! You only have time for a few acts.`,
  { go: 'c11_act' }, { go: 'c11_act' },
  { gen: s => { const good = s.stats.path >= 50; return {
    uni: good ? [{ on: ['reiji'] }, `Your professor holds up your report. "This street makes MORE money if we keep it!"`, { fx: { crowd: 14 } }] : [`You show your report on the big screen. By mistake, it's still "WHY AM I STILL SINGLE?"`, { fx: { crowd: 5 } }],
    work: good ? [{ on: ['daigo'] }, `You open the bathhouse. Free for everybody! Two thousand cold people say "Ohhh".`, { fx: { crowd: 14 } }] : [`You open the bathhouse for free. The hot water lasts twenty minutes.`, { fx: { crowd: 5 } }],
    manga: good ? [{ on: ['kuroda'] }, `Ten buses arrive. "Your readers," says Ms. Kuroda. "They came to see the real street."`, { fx: { crowd: 14 } }] : [`You sell your comic from a small table. Eleven people buy it.`, { fx: { crowd: 5 } }],
    host: good ? [{ on: ['romeo'] }, `Mrs. Tanaka gets out of a black car. She shouts at the screen: "KENJI! TAKE YOUR ELBOWS OFF THE TABLE!"`, `The giant face turns white. "...Mother?"`, `romeo.shock|Your THURSDAY LADY is the big boss's MOTHER?!`, { fx: { crowd: 16 } }] : [`You and Romeo build a champagne tower. With paper cups and hot chocolate. People love it.`, { fx: { crowd: 5 } }],
  }[s.path]; } },
  { on: [], sfx: 'alarm', shake: true, flash: 'red' },
  `Ten minutes before the vote. Three bulldozers, and twelve big men in black suits!`,
  { on: ['genzo'] },
  `genzo.neutral|Young lady. Hold my tea.`,
  { ch: { q: `The old man walks towards the bulldozers. Alone. With a broom.`, timer: 9, timeout: 0, opts: [
    { t: `Hold his tea.`, fx: { crowd: 16, genzo: 10 }, then: [`You only hear it. WHACK. Twelve times.`, { sfx: 'thwack' }, { shake: true, sfx: 'crash' }, `Twelve men are lying by the road in a neat line. They've been SWEPT.`, `genzo.smile|Rubbish day is Tuesday.`, { sfx: 'applause' }] },
    { t: `Run in with him, screaming!`, fx: { crowd: 13, dig: -3, genzo: 6, tetsu: 5 }, then: [`You run in screaming. Tetsu runs in screaming. Romeo too, but that's because of a bee.`, { on: ['daigo'] }, `Then Boss Daigo puts two hands on the first bulldozer. He pushes.`, { shake: true, sfx: 'crash' }, `daigo.angry|...NO. ...SHOES. ...IN. ...MY. ...BATHHOUSE.`, `It goes backwards for forty metres.`, { sfx: 'applause' }] },
  ] } },
  { on: ['reiji'] },
  `Then you see Reiji. If he signs the paper, the street is gone.`,
  { go: 'c11_reiji' },
  { gen: s => {
    s.duel = false; const win = s.stats.crowd >= tune.winCrowd; s.saved = win;
    return [{ sfx: 'drumroll' }, `Nine o'clock. They're counting the votes.`,
      ...(win ? [
        { on: ['kota', 'riku'] }, `kota.shock|Four thousand people voted. And they said... YES!`, `riku.love|WE WON! WE WON! WE WON! WE WON!`, { sfx: 'firework', flash: 'white' }, { sfx: 'applause' },
        `Adam's cannon goes BOOM. It rains crackers for eleven minutes.`, { on: ['daigo', 'genzo'] },
      ] : [
        { on: ['kota', 'riku'] }, `kota.sad|We needed two thousand. We got one thousand, nine hundred and four.`, { sfx: 'sadEnd' },
        { on: ['daigo', 'genzo'] }, `You lost the street. But nobody goes home. All night long, everybody carries things out by hand.`, `genzo.neutral|A street is only a place to keep the people. We still have the people.`,
      ])];
  } },
  { tension: false },
  { go: 'c12' },
];
STORY.c11_act = [{ ch: { q: `Who goes on stage next?`, optsFn: s => {
  const A = [
    { id: 'kaede', t: `Kaito. Playing his violin on the roof.`, ok: s2 => has(s2, 'kaede', 40) || s2.flags.kaede_played, win: [{ cue: ['violin', 'kaede'], shot: 'low' }, `Two thousand people hold up their phones. He finds your face, and lifts his violin.`, `After one minute, nobody is taking videos. They're just listening.`, `kaede.love|...I looked at them! I looked at ALL of them!`], lose: [`He's too scared. He plays from behind the water tank. Only the front row can hear it.`] },
    { id: 'safiya', t: `Adam. With Mochi the robot. Now twice as big!`, ok: s2 => has(s2, 'safiya', 40), win: [`Mochi rolls out. She gives a hot towel to every cold person. "ENOUGH. TOWELS. FOR. EVERYBODY."`, ], lose: [`Mochi sees two thousand people wearing scarves. She thinks they're towels. RUN!`] },
    { id: 'imani', t: `Malik. Painting a giant picture on the wall.`, ok: s2 => has(s2, 'imani', 40), win: [`He paints the whole street in twenty minutes. Even the cat.`, `imani.smile|Now sign your name on it. Nobody can knock down what's yours.`, `The line to sign goes all the way around the corner.`], lose: [`He paints well. But his suitcase is next to the ladder, and people feel sad.`] },
    { id: 'natsumi', t: `Haru. The whole street will dance with no music.`, ok: s2 => has(s2, 'natsumi', 40), win: [`He turns the music OFF. He stamps his foot. He points at the crowd.`, { cue: ['dance', 'natsumi'], shot: 'low' }, `Two thousand people stamp back. BOOM. The windows shake.`, `natsumi.love|THERE! NOW YOU CAN ALL HEAR ME!`], lose: [`It's beautiful. But people think the speaker is broken.`] },
    { id: 'romeo', t: `Romeo. He says he wants to "give a speech".`, ok: s2 => has(s2, 'romeo', 24), win: [`For the first time, he doesn't make a joke.`, `romeo.neutral|I got rejected 1,205 times. And every time, this street gave me a drink.`, `romeo.sad|If you build a car park, where do I go when I'm sad?`, `A woman shouts, "I'LL HAVE DINNER WITH YOU!" Romeo falls off the stage.`], lose: [`He starts with his famous Lean. There's no wall. He falls over.`] },
    { id: 'tetsu', t: `Tetsu. Free noodles for everybody!`, ok: s2 => has(s2, 'tetsu', 32), win: [`Thunder Noodles! Two thousand plates!`, `tetsu.love|EAT FIRST, THEN VOTE! I THINK THAT'S THE LAW!`], lose: [`After ninety plates, he has no more noodles.`] },
  ].filter(a => !(s.acts || []).includes(a.id));
  return A.map(a => ({ t: a.t, fn: st => { st.acts.push(a.id); }, then: [{ gen: st => { const ok = a.ok(st); return [{ on: [a.id] }, ...(ok ? a.win : a.lose), { fx: { crowd: ok ? 11 : 3, [a.id]: ok ? 5 : 2 } }, ...(ok ? [{ sfx: 'applause' }] : [])]; } }] }));
} } }];
STORY.c11_reiji = [
  { gen: s => s.stats.reiji >= 26 ? [
    `reiji.neutral|My whole life, I signed everything my father gave me.`,
    `reiji.sad|Excuse me, Boss. You won't remember me. I was seven...`,
    { on: ['reiji', 'daigo'] },
    `daigo.sad|...Little Rei. Scared of the deep water. I carried you.`,
    { sfx: 'sting', flash: 'white' },
    `Reiji tears the paper in half. Then he takes off his glasses, the ones he never needed.`,
    `reiji.laugh|FATHER! I QUIT! AND I HATE GOLF!`,
    { sfx: 'applause' }, { fx: { crowd: 18, reiji: 15 }, set: 'reiji_free' },
    `Boss Daigo lifts him onto his shoulders. Just like when he was seven.`,
  ] : [
    `reiji.neutral|Give me one reason not to sign.`,
    { ch: { q: `His pen is already open. What do you say?`, timer: 12, timeout: 2, opts: [
      { t: `"Because you counted us. Two times. You care."`, fx: { crowd: 12, reiji: 12 }, then: [ `He folds the paper, and puts it in his pocket.`] },
      { t: `"Because this doesn't make you happy. You know it."`, fx: { crowd: 9, reiji: 8 }, then: [ `He closes his pen. His hands are shaking.`] },
      { t: `"...Please?"`, fx: { crowd: 3, dig: -4 }, then: [`reiji.sad|...I'm sorry. I'm really sorry.`, `He signs. It really is beautiful handwriting.`] },
    ] } },
  ] },
];

STORY.c12 = [
  { title: 12, sub: 'Christmas Eve', era: 'year', bg: 'streetn', look: 'winter' },
  `Christmas Eve. In Japan, tonight is for couples. And it's your deadline.`,
  { on: ['tetsu', 'riku', 'kota'] },
  `riku.love|THREE HOURS LEFT! THE RADISH COSTUME IS READY!`,
  `tetsu.neutral|Bro. There's a guy, right? Where is he now?`,
  { on: ['genzo'] },
  `genzo.neutral|Young lady. I kept this for you.`,
  { sfx: 'clink' },
  `He puts something small in your hand. It's your school button.`,
  `genzo.smile|Give it to the one you want beside you when things are hard.`,
  { gen: s => {
    const c = ranked(s).filter(id => s.stats[id] >= tune.loveMin);
    if (s.flags.two_timer && s.main && s.rival && s.flags['fl_' + s.rival]) return [{ go: 'c12_caught' }];
    if (!c.length) return [{ go: 'c12_single' }];
    const say = { kaede: `Kaito. Under the train bridge.`, safiya: `Adam. At the train station, with his suitcase.`, imani: `Malik. On the rooftop with the broken lock.`, natsumi: `Haru. Somewhere in the big crowd, dancing.` };
    return [{ ch: { q: `The last train is at midnight. Who do you run to?`, big: true, opts: [...c.map(id => ({ t: say[id], fn: st => { st.main = id; }, then: [{ go: 'run' }, { go: 'cf_' + id }] })), { t: `Nobody. I think I'm okay by myself.`, then: [{ go: 'c12_single' }] }] } }];
  } },
  { gen: s => LOVES.includes(s.romance) ? [{ go: 'radish_tetsu' }] : [{ go: 'radish_you' }] },
  { go: 'c13' },
];
STORY.run = [
  { bg: 'station', on: [], sfx: 'riser' },
  `You run! Past the fish shop, past the cat, up an escalator that's going down.`,
  { ch: { q: `At the station gate, your card has no money. BEEP.`, timer: 7, timeout: 2, opts: [
    { t: `"PLEASE! IT'S FOR LOVE!"`, fx: { dig: -6 }, then: [`Everybody moves aside for you. The guard salutes.`] },
    { t: `Add money to the card, like a normal person.`, fx: { dig: 4 }, then: [`You drop all your coins. Four strangers help you. "Go get him, girl."`] },
    { t: `Jump over the gate!`, fx: { dig: -10 }, then: [`You get stuck on top. Then a very small policewoman lifts you down.`, `It's Minami. "Go!" she says. "I didn't see anything."`] },
  ] } },
];
const confess = (id, open, right, yes, wrong, no) => [
  ...open,
  { chFn: s => { const o = [
    { t: right, fx: { [id]: 20 }, then: [...yes, { romance: id }] },
    { t: wrong, fx: { [id]: -10 }, then: [...no, { romance: 'friend' }] },
    { t: `"You're one of the best friends I ever had."`, then: [`${id}.sad|...Oh. Okay.`, `${id}.smile|...Yeah. You too. Come on, you're freezing. I'll buy you a hot chocolate.`, { romance: 'friend' }] },
  ]; const k = (s.stats[id] + s.stats.dig) % 3 | 0; const r = [...o.slice(k), ...o.slice(0, k)]; return { q: `The button is in your hand. What do you say?`, timer: 18, timeout: r.indexOf(o[1]), opts: r }; } },
];
STORY.cf_kaede = confess('kaede', [
  { bg: 'bridge', on: ['kaede'] },
  { cue: ['violin', 'kaede'], shot: 'side' }, `Kaito is playing in the snow. People are watching. And he isn't hiding.`,
  `kaede.smile|You're late. I played the slow song nine times.`,
], `"You don't need the dark any more." Give him the button.`, [
  `kaede.blush|...No. I want to see your stupid face.`,
  `kaede.love|IS THIS YOUR SCHOOL BUTTON? NOBODY asked for it? You POOR, STUPID girl, COME HERE...`,
  { sfx: 'heart' },
  { kiss: 'kaede' }, `He kisses you in front of forty strangers and one passing train.`,
  `Much later, the light goes off in your small room. The raccoon leaves through the window.`,
], `"Play the song from your video!"`, [
  `kaede.sad|...The video.`,
  `kaede.neutral|I think I want to play alone tonight. You're a good friend, {name}.`,
]);
STORY.cf_safiya = confess('safiya', [
  { bg: 'station', on: ['safiya'] },
  `Platform two. Adam has a suitcase, a robot, and a flight home.`,
  `safiya.neutral|I said I'd wait five minutes. Just to see if anybody comes.`,
  `safiya.neutral|It's been four minutes and fifty seconds.`,
], `"Then I'll stay for minute five. And every minute after that." Give him the button.`, [
  `He looks at his watch. Three, two, one.`,
  { sfx: 'bell' },
  `safiya.love|FIVE! NOBODY EVER MADE IT TO FIVE! I DON'T HAVE A PLAN FOR FIVE!`,
  { near: 'safiya' }, `You drop the button into his hand. You don't touch. But you've never felt so close.`,
  { sfx: 'heart' },
  `His suitcase shouts: "SHE MADE IT? MUM! COOK THE RICE!"`,
  `safiya.blush|I'm only going for two weeks, you know. ...I bought a second ticket. For you.`,
], `"Please don't leave me!"`, [
  `The train doors open. He looks at you one more time.`,
  `safiya.neutral|I wanted you to ask me what I want. Just one time.`,
]);
STORY.cf_imani = confess('imani', [
  { bg: 'illum', on: ['imani'] },
  `The rooftop. The whole of Tokyo is shining. Malik has two beers.`,
  `imani.smirk|Took you long enough, rookie.`,
  `There's a new tattoo on his wrist, the same as yours. A small open door.`,
], `"I won't ask how long you'll stay. I just want to be where you are." Give him the button.`, [
  `imani.sad|I threw it away. The suitcase. This morning.`,
  `He takes the button. He holds it next to the little key on his neck.`,
  `imani.blush|I'll be a terrible boyfriend. I'll panic once a week.`,
  { sfx: 'heart' },
  { kiss: 'imani' }, `He pulls you close by your scarf. It tastes like cherry. The door locks behind you. You don't mind.`,
], `"So... when are you leaving?"`, [
  `imani.neutral|...I'd just stopped thinking about that.`,
  `imani.neutral|You're a good one, rookie. Stay my friend.`,
]);
STORY.cf_natsumi = confess('natsumi', [
  { bg: 'crossing', on: ['natsumi'] },
  `Ten thousand people. If you shout, Haru can't hear you. So you stamp. One, two.`,
  `natsumi.laugh|You found me by STAMPING? Like a RABBIT?`,
], `Tell him everything with your hands. Then give him the button.`, [
  `You sign it all. You get one word wrong, so you go back, and fix it.`,
  `He doesn't laugh. He never looks away from your hands.`,
  `natsumi.sad|You said "every day". Really every day?`,
  `You sign it again. Every. Day.`,
  { sfx: 'heart' },
  `natsumi.love|I was waiting for you to say something GOOD, you SLOW, SLOW girl!`,
  { near: 'natsumi' }, `He runs and lifts you up. You both fall down in the snow. Everybody cheers.`,
], `Shout, really loudly: "I LOVE YOU!"`, [
  `natsumi.sad|I was looking at the snow. What did you say?`,
  `And you say it: "Never mind."`,
  `He smiles. It's the smile people give you when they say goodbye.`,
]);
STORY.c12_caught = [
  { bg: 'crossing', on: [] },
  `You told two guys: "Meet me at ten, by the big Christmas tree."`,
  { gen: s => [
    { on: [s.main, s.rival], sfx: 'sting', shake: true },
    `They're both there. They've been talking for one hour.`,
    `${s.main}.neutral|Hi, {name}. I met your COUSIN.`,
    `${s.rival}.neutral|You sent us the same joke. On the same day.`,
    { ch: { q: `You got caught.`, timer: 10, timeout: 1, opts: [
      { t: `"I'm sorry. I was a coward. You both deserve better."`, fx: { [s.main]: -10, [s.rival]: -10, dig: 5 }, then: [`${s.main}.sad|Yes. We do.`, `They walk away together, to eat ramen.`] },
      { t: `"Which joke?"`, fx: { [s.main]: -20, [s.rival]: -20, dig: -12 }, then: [`Each of them is holding a big cup of iced coffee. In winter. SPLASH.`, { splash: true }, { sfx: 'applause' }, ] },
    ] } },
    { romance: 'caught' },
  ] },
];
STORY.c12_single = [
  { on: ['genzo'] },
  `you|There's nobody waiting for me, sir.`,
  `genzo.neutral|Hm. Turn around.`,
  { on: ['tetsu', 'daigo', 'romeo'] },
  `A table in the snow. Fried chicken. All your friends. And one empty chair.`,
  `tetsu.smile|We always save you a seat, bro.`,
  `All year you were running after one person. And these people were running with you.`,
  { romance: 'single' },
];
STORY.radish_tetsu = [
  { bg: 'crossing', on: ['tetsu'], look: 'winter' },
  { radish: 'tetsu' }, { cue: ['dance', 'tetsu'], shot: 'two' }, `Midnight. A giant white radish walks into the busiest crossing in Tokyo.`,
  `But it's not you inside!`,
  W(s => s.flags.counter_bet, [`tetsu.laugh|A DEAL IS A DEAL, BRO! LOOK AT MY LITTLE LEAVES!`], [`tetsu.laugh|YOU WON! BUT SOMEBODY MUST WEAR THE COSTUME!`]),
  { sfx: 'applause' },
  `He dances for eleven minutes. His girlfriend arrests him. Then she dances too.`,
];
STORY.radish_you = [
  { bg: 'crossing', on: ['tetsu', 'riku', 'kota'], look: 'winter' },
  { fx: { dig: 1 } }, { radish: 'you' },
  `Midnight. You lost the bet. The radish costume fits perfectly.`,
  `The traffic light turns green.`,
  { ch: { q: `Ten thousand people are looking at one radish.`, opts: [
    { t: `Dance like nobody is watching!`, fx: { dig: 20 }, then: [{ cue: ['dance', 'you'], shot: 'hero' }, `You spin. You shake. Your leaves are flying.`, { sfx: 'applause' }, `Soon half the crossing is dancing with you.`, `kota.shock|Her pride went UP? That's not possible. Calculating again.`] },
    { t: `Just stand there. Let the snow fall on your leaves.`, fx: { dig: 6 }, then: [`A small girl pats you. "It's okay, Miss Radish. My aunt is single too."`, ] },
  ] } },
  { on: ['tetsu'] },
  `tetsu.love|I love you, bro. You're the best radish I know.`,
];

STORY.c13 = [
  { title: 13, sub: 'Five Years Later', era: 'life', bg: 'home', look: '' },
  `Five years later. You're twenty-five now. This is your life.`,
  { gen: s => { const w = s.stats.path >= tune.pathWin; s.life = s.path + (w ? '_win' : '_ok'); return ({
    uni_win: [`You're the youngest city planner in Tokyo. Your job is to save old streets.`],
    uni_ok: [`You teach geography at an after-school class. The kids make fun of your haircut graph.`],
    work_win: [`Now there are three Sunny Baths. On TV they call you the Queen of Baths.`],
    work_ok: [`You still open the bathhouse every morning. People come just to hear you sing.`],
    manga_win: [`Book eleven of your comic came out today. There's an anime. There's even a café!`],
    manga_ok: [`You print your comic yourself now. Forty people wait for it every year. You know all their names.`],
    host_win: [`You bought Romeo's club. Now it's a tea house for lonely people. You listen.`],
    host_ok: [`Every Thursday, you pour tea for lonely people in Romeo's club. Your table is always full.`],
  })[s.life]; } },
  { bg: 'street', on: ['genzo', 'daigo'] },
  W(s => s.saved, [
    `Sunny Street is still here. There's a sign that says HERITAGE STREET. The cat is sleeping on it.`,
  ], [
    `In the end, they built the shopping mall.`,
    `But two streets away, you all built a new one together. They call it New Sunny Street.`,
    `genzo.smile|I told you. We still have the people.`,
  ]),
  W(s => s.flags.reiji_free || s.stats.reiji >= 45, [{ on: ['reiji'] }, `Reiji sells corn dogs from a van now. He's very happy.`], [`There's a postcard from Reiji on the wall. "I ate a pudding. I thought of all of you."`]),
  { bg: 'shrine', on: ['tetsu'] },
  `Today, Tetsu is marrying Minami! He's been crying since Thursday.`,
  { on: ['tetsu', 'riku', 'kota'] },
  { gen: s => LOVES.includes(s.romance) ? [{ go: 'life_' + s.romance }] : [{ go: 'life_solo' }] },
  { bg: 'streetn', on: [] },
  `When you were eighteen, you waited at a gate, and you thought nobody was coming.`,
  `They were just a little bit late.`,
  { ending: true },
];
const propose = (id, a, b, c) => [{ chFn: s => ({ q: `Everybody is looking at the bride and groom. But he's looking at you.`, opts: [a, b, c].filter(Boolean).map(o => ({ t: o[0], then: [...o[1], { sfx: 'heart' }, { set: 'proposed' }] })) }) }];
STORY.life_kaede = [
  { on: ['kaede'], look: 'yukata' },
  `Kaito played his violin at the wedding. He wasn't scared at all.`,
  { text: 'kaede', msgs: [`i can see you staring at me from up here`, `YOUR TIE IS CROOKED. I LOVE YOU. FIX IT`] },
  ...propose('kaede', [`Text him: "Marry me."`, [`Across the room, his phone lights up. You watch him read it.`, `Kaito climbs onto a chair, and shouts so loudly that the birds fly away.`, `kaede.love|YES! OF COURSE YES! YOU STUPID, WONDERFUL WOMAN!`]], [`Take him to the bridge. Turn around, face the wall, and ask him.`, [ `He's quiet. Then he hugs you from behind. His face is wet.`, `kaede.blush|...Turn around, idiot. I want to see you. The answer is yes.`]]),
];
STORY.life_safiya = [
  { on: ['safiya'], look: 'yukata' },
  `You married Adam last year, on the ferry back in his hometown. His father cried into his moustache.`,
  `safiya.laugh|Our wedding was better. We had a FERRY.`,
  `You hold his hand the whole time, because now you can.`,
  { ch: { q: `You lean close to him. You have a secret.`, opts: [
    { t: `"I'm building something. It's not ready yet."`, then: [`safiya.smile|A new robot? How long will it take?`, `you|Nine months. It's... half your design.`, { sfx: 'heart' }, `safiya.love|FARAH, BUY A SMALLER PHONE STAND!`] },
    { t: `"I signed us up for a competition."`, then: [`safiya.laugh|The three-legged race?! We're going to DESTROY everybody!`, { sfx: 'heart' }] },
  ] } },
];
STORY.life_imani = [
  { on: ['imani'], look: 'yukata' },
  `Malik never left. His shop has four chairs now, and a very old banana in a glass box.`,
  ...propose('imani', [`Give him the needle. "Write yes or no on me. Anywhere you like."`, [ `He writes it around your ring finger. YES, ROOKIE.`]], [`Take out a suitcase. An empty one.`, [ `you|It has two names on it. Let's see the world, and then come back here. Together.`, `imani.love|...Come back. Nobody ever said that part to me. YES!`]]),
];
STORY.life_natsumi = [
  { on: ['natsumi'], look: 'yukata' },
  `Haru went to Berlin, then New York, then he came home to you.`,
  `natsumi.smirk|You have something in your pocket. You've touched it eleven times.`,
  ...propose('natsumi', [`You can't hide anything from him. Sign it: "Will you marry me?"`, [ `He puts your hand on his chest. His heart is going like fireworks. That's a yes.`]], [`Stamp the question on the floor. The whole wedding helps you!`, [`One, two. Two hundred people stamp together.`, `natsumi.sad|You HID something from ME? HOW?!`, `natsumi.love|YES! Yes, yes, yes, YES!`]]),
];
STORY.life_solo = [
  { on: ['romeo', 'tetsu'], look: 'yukata' },
  `You're Tetsu's "best man", in a dress. You tell the story of the vending machine. Everybody cries.`,
  `romeo.smile|I have a girlfriend now, you know. How about you, kid?`,
  { ch: { q: `Pink flowers are falling everywhere. You check your heart. It feels okay. It feels good, actually.`, opts: [
    { t: `"No. I'm busy carrying flower pots."`, then: [ `On your way out, a man walks right into you. His arms are full of plants.`, `"Oh, sorry! Wait, is this your button? It just fell off."`, `you|...Yeah. It does that.`] },
    { t: `"I have a street, a raccoon and a best friend. I'm already rich."`, then: [ `tetsu.love|I'M PRINTING THAT ON A T-SHIRT!`] },
  ] } },
];

const ENDINGS = {
  life: {
    uni_win: { t: 'The Woman Who Saves Streets', d: 'You fight against car parks for a living. And you win.' },
    uni_ok: { t: 'Favourite Teacher', d: 'A small classroom, a big map, and thirty kids who all pass.' },
    work_win: { t: 'Queen of Baths', d: 'Three bathhouses, one TV show, and no more missing towels.' },
    work_ok: { t: 'Four Thousand Tiles', d: 'You sing while you clean. The whole street loves it.' },
    manga_win: { t: 'Famous Comic Artist', d: 'Your four princes are on the side of a bus. All four complained about their hair.' },
    manga_ok: { t: 'Forty Readers', d: 'The magazine cancelled you. Your forty fans never did.' },
    host_win: { t: 'The Third S', d: 'Smile, Sparkle, Shut up and listen. The last one made you rich.' },
    host_ok: { t: 'The Thursday Table', d: 'Warm tea, one candle, and somebody who really listens.' },
    dignity: { t: 'Died of Shame', d: 'Your body is fine. Your pride is dead.' },
  },
  love: {
    kaede: { t: 'Kaito', d: 'He used to play for a bridge. Now he plays for the world. He still shouts at you by text.' },
    safiya: { t: 'Adam', d: 'You made it to minute five. Now you lose to him every day, and you love it.' },
    imani: { t: 'Malik', d: 'The suitcase is full of onions now. He is never leaving.' },
    natsumi: { t: 'Haru', d: 'Every day you tell him with your hands. Every day he waits until you get it right.' },
    friend: { t: 'Just Friends', d: 'You said the wrong thing on the most important night. He still sends you memes at 3am.' },
    caught: { t: 'The Cousin Incident', d: 'You dated two guys and got caught. Now they are best friends. Without you.' },
    single: { t: 'Single, and Happy', d: 'Your friends always saved you a seat. It took you one year to see it.' },
  },
  street: {
    saved: { t: 'Street Saved!', d: 'You won with 4,009 votes. The mayor is still a cat.' },
    lost: { t: 'New Sunny Street', d: 'They took the land. You carried everything else.' },
  },
  bonus: { reiji: { t: 'Kamiya & Nobody', d: 'Your rival quit his rich life to sell corn dogs. Now he is like your brother.' } },
};
const END_LABEL = { life: 'Life', love: 'Love', street: 'The street', bonus: 'Bonus' };

// ===== EVENINGS AND TEXTS =====
const TEXTS = {
  kaede: [
    { msgs: [`what are you doing`, `i'm fine btw. just looking at my ceiling. IT'S A STUPID CEILING`], opts: [
      { t: `Is your ceiling worse than mine?`, fx: { kaede: 7 }, reply: `send photo of ceiling` },
      { t: `Want me to come over and fight your ceiling?`, fx: { kaede: 9 }, reply: `YES. no. maybe. goodnight. don't reply, my face is red` },
    ] },
    { msgs: [`a pigeon sat on my violin case today`, `it looked at me like it watched my video`], opts: [
      { t: `Maybe the pigeon is just your fan.`, fx: { kaede: 8 }, reply: `it stayed for the whole song. then it pooped on my shoe. so, mixed review` },
      { t: `Lol`, fx: { kaede: -3 }, reply: `"lol". okay. i'll tell the pigeon you said lol` },
    ] },
    { msgs: [`do you think people can change`, `like really change. not just buy a new jacket`], opts: [
      { t: `You talked to the noodle man today. Out loud. I saw it.`, fx: { kaede: 10 }, reply: `i said "large one, please". best three words of my life. i'm not crying YOU'RE crying` },
      { t: `Your new jacket is nice though.`, fx: { kaede: 6 }, reply: `it IS nice. thank you. IT HAS POCKETS` },
    ] },
  ],
  safiya: [
    { msgs: [`QUICK QUESTION`, `If my robot learns to make pancakes but it throws them at people, is that good or bad`], opts: [
      { t: `Good. Bring it to my house.`, fx: { safiya: 8 }, reply: `ON MY WAY. Wear a helmet` },
      { t: `How far can it throw?`, fx: { safiya: 9 }, reply: `ELEVEN METRES!!! See, you ask the RIGHT questions` },
    ] },
    { msgs: [`Can't sleep. I miss home`, `Nobody here asks "have you eaten?" when they mean "I care about you"`], opts: [
      { t: `Have you eaten?`, fx: { safiya: 12 }, reply: `...` },
      { t: `If you were home now, what would you eat?`, fx: { safiya: 8 }, reply: `Fried noodles. From an old man who is angry with everybody. He gives me extra egg. That's how I know he likes me` },
    ] },
    { msgs: [`My robot wrote a poem`, `"Towel. Towel. Towel. You are warm. Towel."`], opts: [
      { t: `I like it. Very deep.`, fx: { safiya: 8 }, reply: `Now she wants to publish a book` },
      { t: `Who is "you"?`, fx: { safiya: 9 }, reply: `NOBODY. It's a ROBOT. It doesn't know anything. Goodnight!!!` },
    ] },
  ],
  imani: [
    { msgs: [`You awake, rookie?`, `A customer just asked me to tattoo his own face. On his face.`], opts: [
      { t: `Same size, or smaller?`, fx: { imani: 9 }, reply: `THAT'S WHAT I ASKED HIM. This is why I text you` },
      { t: `I'm awake. For you, I'm always awake.`, fx: { imani: 8 }, reply: `Careful. I might start to believe you` },
    ] },
    { msgs: [`Truth or dare`], opts: [
      { t: `Dare.`, fx: { imani: 8, dig: -3 }, reply: `Go to your window and wave. ...Oh my god. You're wearing DUCK pyjamas` },
      { t: `Truth.`, fx: { imani: 9 }, reply: `What did you think when you first saw me? ...No, don't type it. Tell me next time. I want to see your face` },
    ] },
    { msgs: [`I called my mum today. First time in one year`, `She asked if I'm eating well. I said a girl here keeps drawing bananas for me`], opts: [
      { t: `What did she say?`, fx: { imani: 10 }, reply: `She said, "Keep that one." She doesn't even know your name` },
      { t: `I can draw other fruits too.`, fx: { imani: 7 }, reply: `Don't you dare` },
    ] },
  ],
  natsumi: [
    { msgs: [`I saw you talking to yourself outside my class`, `You said "be cool, be cool". Then you walked into a bicycle`], opts: [
      { t: `The bicycle attacked me.`, fx: { natsumi: 8 }, reply: `It was PARKED` },
      { t: `Before the bicycle, did I look cool?`, fx: { natsumi: 9 }, reply: `For half a second. I'll remember it forever` },
    ] },
    { msgs: [`Sign of the day!`, `Two fingers, touch your lips, look sad. It means "I'm out of milk"`], opts: [
      { t: `I looked it up. It means "kiss me".`, fx: { natsumi: 10 }, reply: `Hm!!! What a strange dictionary you have` },
      { t: `I already did it to Boss Daigo.`, fx: { natsumi: 8, dig: -4 }, reply: `I KNOW. I SAW. HE GAVE YOU MILK AND A HUG` },
    ] },
    { msgs: [`Do you ever get tired of facing me when we talk?`, `You can be honest`], opts: [
      { t: `No. It's my favourite view.`, fx: { natsumi: 12 }, reply: `...` },
      { t: `No. Do you ever get tired of MY face?`, fx: { natsumi: 8 }, reply: `No. It's like watching TV` },
    ] },
  ],
};
const EVENINGS = {
  path: {
    uni: { t: 'Study until the library closes', d: 'Good for your career. Bad for your sleep.', l: [`The library, eleven at night. Reiji is asleep on a law book. You put your jacket on him.`, `You finally understand chapter six! The vending machine gives you a free coffee.`, `Your report is getting good. Really good.`], fx: { path: 9, dig: -3, reiji: 2 } },
    work: { t: 'Work the late shift', d: 'Good for your career. Bad for your back.', l: [`You fix the fridge. You fix the fan. Boss Daigo nods at you. Wow.`, `You invent a new drink: orange milk. It sells out.`, `You sing in the empty bathhouse. Then somebody claps. It wasn't empty.`], fx: { path: 9, dig: -3, daigo: 2 } },
    manga: { t: 'Draw all night', d: 'Good for your career. Bad for your hands.', l: [`You draw twelve pages. On page nine, the boy laughs. You can almost hear it.`, `You draw two hundred hands. You dream about hands.`, `Four in the morning. The raccoon is sitting on your finished pages.`], fx: { path: 9, dig: -3 } },
    host: { t: 'Take an extra shift at the club', d: 'Good for your career. Very tiring.', l: [`A tired nurse sits at your table. Nobody talks. "Best night ever," she says.`, `You fold a tissue into a rose. It looks like a cabbage. Now everybody wants a cabbage.`, `Romeo falls into the fountain again. The club doesn't HAVE a fountain.`], fx: { path: 9, dig: -3, romeo: 2 } },
  },
  other: [
    { t: 'Relax in a hot bath', d: 'Get your Pride back.', bg: 'bath', l: [`Hot water up to your chin. Your mistakes float away.`, `You sit with Boss Daigo. Nobody talks. It's perfect.`, `Cold coffee milk after a hot bath. You feel great.`], fx: { dig: 13 } },
    { t: "Romeo's love lesson", d: 'Costs a little Pride. Gives you coins.', bg: 'club', who: 'romeo', l: [`romeo.smirk|Wink with one eye! No, not both! That's a BLINK!`, `romeo.neutral|When he talks, just listen. ...Hey, that's quite good. Write it down!`, `romeo.love|Lesson nine! Always bring an extra sock! No questions!`], fx: { dig: -5, romeo: 8, coins: 3 } },
    { t: 'Help the neighbours', d: 'The street will like you more.', bg: 'streetn', who: 'daigo', l: [`daigo.smile|...You carried forty boxes. ...Good girl. ...Eat.`, `The flower shop lady gives you flowers "for your boyfriend". You give them to the cat.`, `You and Tetsu fix the old light outside the cinema. It turns on!`], fx: { street: 9, dig: 3, daigo: 3, tetsu: 2 } },
  ],
};

return { STORY, LOVES, CHAPTERS, PARTS, PATHS, TEASE, ENDINGS, END_LABEL, TEXTS, EVENINGS };
})();
// the life being played now
let { STORY, LOVES, CHAPTERS, PARTS, PATHS, TEASE, ENDINGS, END_LABEL, TEXTS, EVENINGS } = STORIES.m;
function useStory(v) { ({ STORY, LOVES, CHAPTERS, PARTS, PATHS, TEASE, ENDINGS, END_LABEL, TEXTS, EVENINGS } = STORIES[v]); Object.assign(CASTINFO, v === 'f' ? CAST_F : CAST_M); }
