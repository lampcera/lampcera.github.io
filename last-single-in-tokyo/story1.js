// The guy life: every scene, message and ending
const STORIES = { m: (() => {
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
  c4: 'Four girls. One week. You are not ready.',
  c5: 'You have a date. A real one. With a girl.',
  c6: 'A robot steals your towel in front of everybody.',
  c7: 'Somebody wants to knock down your street.',
  c8: 'The most romantic night of summer. What could go wrong?',
  c9: 'She is hiding a secret. Tonight you find out.',
  c10: 'A rich man offers you your dream. But there is a price.',
  c11: 'One night to save the street. Get the people to love you!',
  c12: 'Tonight is the deadline. Run to the one you love.',
  c13: 'This is the life you built.',
};

STORY.c1 = [
  { title: 1, sub: 'The Last Button', era: 'school', bg: 'gate', look: 'school' },
  `Tokyo, Japan. Today is your last day of high school.`, `Last month your parents moved to another city for work. You stayed here. Now you're on your own.`,
  `Japan has a funny custom. On the last day of school, if a girl likes you, she asks for a button from your school jacket.`, `So no buttons left means you're popular. All buttons left means nobody likes you.`,
  `You've been standing at the school gate for three hours, waiting.`,
  `You still have all five buttons.`,
  { on: ['tetsu'] },
  `tetsu.neutral|Bro. They're locking the gate.`,
  `you|Five more minutes.`,
  `tetsu.sad|You said that at lunch, bro. Even the flowers gave up and fell off the tree.`,
  `This is Tetsu. Your best friend since primary school.`, `His jacket has no buttons at all. Not because girls like him. He fought a vending machine that ate his money. The machine won.`,
  { ch: { q: `Five buttons. No girl. What do you do?`, opts: [
    { t: `Loosen one button, so it looks like somebody wanted it.`, fx: { dig: -4, tetsu: 4 }, then: [`You twist it a little. It pops off, bounces, and rolls into the drain.`, { sfx: 'clink' }, `tetsu.laugh|Even the DRAIN didn't ask for it, bro!`, `You take eleven minutes to fish it out with a stick. People watch.`] },
    { t: `Stand tall. "I'm a great guy. The girls are just shy."`, fx: { dig: 5, tetsu: 4 }, then: [`tetsu.love|YES bro! Say it louder!`, `You say it louder. A teacher asks if you have a fever.`] },
    { t: `Shout: "FREE BUTTON! WHO WANTS?"`, fx: { dig: -8, tetsu: 8 }, then: [`A crow lands on the gate. It looks at you. It flies away.`, `tetsu.laugh|REJECTED BY A CROW! I'm so proud to be your friend!`] },
  ] } },
  { on: ['reiji'] },
  `Then everybody moves aside, because Reiji is walking through.`,
  `Reiji Kamiya. Number one in every exam. Rich family. They own half the tall buildings in Tokyo.`, `The girls took all his buttons. They even took his sleeves.`,
  `reiji.smirk|All five buttons still there, {name}? Wow. Not even one.`,
  { ch: { q: `Reiji is smiling at you. What do you say?`, opts: [
    { t: `"I'm limited edition."`, fx: { dig: 5, reiji: 3 }, then: [`reiji.neutral|Limited edition. No buyers.`, `But he almost smiles. Almost.`] },
    { t: `"Are you okay? You look cold."`, fx: { reiji: 8 }, then: [`reiji.shock|...What?`, `Nobody asked him that today. Maybe nobody ever asks him that. He goes quiet for a moment.`, `reiji.neutral|...I'm fine. My driver is waiting.`] },
    { t: `"One day I'll be happier than you."`, fx: { reiji: -4, dig: 3 }, then: [`reiji.neutral|That's easy.`, `He says it so softly, you almost don't hear it.`] },
  ] } },
  { on: [] },
  `Everybody goes home. Now it's only you, and the sound of somebody sweeping.`,
  { on: ['genzo'] },
  `genzo.neutral|Boy. That button. You still using it?`,
  `An old man with a broom. Eighty years old at least.`, `He has been sweeping outside this school for three years. You always thought he was sleeping while standing.`,
  { ch: { q: `The old man puts out his hand.`, opts: [
    { t: `Give him the button. "Take it, sir. Nobody else wants it."`, fx: { genzo: 10 }, set: 'gave_button', then: [`He holds it up to the light, like it's gold.`, `genzo.smile|Sixty-four years ago, I had the same button. I'll take good care of it.`, `genzo.neutral|And my pyjamas are missing one.`] },
    { t: `"Sorry, sir. I'm keeping it for a special girl."`, fx: { genzo: 6, dig: 4 }, then: [`genzo.laugh|Ho ho! Good. Then I'll keep it for you until you find her. You'll only lose it.`, `You look down. The button is already gone. You didn't even see him take it.`] },
  ] } },
  `genzo.neutral|Do you need a room? I have one to rent. Sunny Street. Very cheap. There's a ghost, but it's a friendly ghost.`,
  { bg: 'konbini', on: ['tetsu'] },
  `Night time. You and Tetsu are eating fried chicken outside the convenience store. This is your favourite place in the world.`,
  `tetsu.neutral|So. School is finished. What now, bro? Me, I'm going to sell fried noodles from a cart. I already gave the cart a name.`,
  `tetsu.smile|How about you? Study some more? Work? Do something crazy?`,
  { on: ['tetsu', 'riku', 'kota'] },
  `riku.smile|We can tell your future! We know everything about everybody on Sunny Street!`,
  `kota.neutral|One fortune, one hundred yen. Seventy-one per cent correct.`,
  `Two small boys are standing next to the dustbin. The loud one is Riku. The one with the tablet is Kota. It's way past their bedtime.`,
  { ch: { q: `Pay the boys to tell your future?`, opts: [
    { t: `Pay the hundred yen.`, fx: { street: 3 }, then: [`kota.neutral|Calculating. ...You will be single for two more years.`, `you|Can I have my money back?`, `riku.laugh|No refunds! But the third year gets REALLY messy! Bye!`] },
    { t: `"No need. I make my own future."`, fx: { dig: 4 }, then: [`kota.neutral|The last man said that too. Now he's a pigeon.`, `you|What?`, `kota.neutral|What?`] },
  ] } },
  { on: ['tetsu'] },
  `tetsu.neutral|Ignore them. It's your life, bro. You choose.`,
  { ch: { q: `This choice changes your whole life. What will you do after high school?`, big: true, opts: [
    { t: `Go to university.`, sub: `Study hard, get a good job. Reiji is in the same class.`, fn: s => { s.path = 'uni'; }, then: [`you|University. I'll study, get a good job, and meet a nice girl in the library.`, `tetsu.laugh|Bro, you've never been inside a library.`] },
    { t: `Start work at the public bathhouse.`, sub: `A place where people pay to take a hot bath together. Honest work. Very big boss.`, fn: s => { s.path = 'work'; }, then: [`you|No more studying. The old bathhouse on Sunny Street needs a worker. Real job, real salary.`, `tetsu.smirk|Real NAKED people, bro.`, `you|Men and women bathe in separate rooms! That's not why!`, `tetsu.smirk|A little bit why.`] },
    { t: `Follow your dream. Draw comics.`, sub: `No money, no sleep, but you're free.`, fn: s => { s.path = 'manga'; }, then: [`you|I'm going to draw manga. A love story. The best one ever.`, `tetsu.neutral|You've never been in love, bro.`, `you|I'll do research.`] },
    { t: `Go wild. Work at a host club.`, sub: `A club where rich women pay handsome boys to chat and drink with them.`, fn: s => { s.path = 'host'; }, then: [`you|A host club is hiring. Women pay to sit and talk with the guys. Only talk! "No experience needed. Hair gel provided."`, `tetsu.shock|YOU?! Paid to talk to women?! Last week a waitress said "enjoy your meal", and you said "I love you too"!`, `you|That's why I need the training.`] },
  ] } },
  `tetsu.smile|Okay. No matter what happens, we stay best friends. Deal?`,
  `you|Deal.`,
  `You bump fists. Your chicken falls on the ground. Still a beautiful moment.`,
  { bg: 'room', on: [] },
  `You move into the old man's room on Sunny Street. It's tiny. One window.`, `The ghost is not a ghost. It's a raccoon that comes in to steal your instant noodles.`,
  `And just like that, almost two years go by.`,
  { go: 'c2' },
];

STORY.c2 = [
  { title: 2, sub: 'The Bet', era: 'year', bg: 'hall' },
  `Two years later. January. You're twenty now.`, `In Japan, everybody who turns twenty goes to one big party in the town hall. The mayor gives a speech and says, "You're an adult now."`,
  `An adult. Yesterday you ate instant noodles straight from the pot, standing up.`,
  byPath({
    uni: [`Two years of university. You finally went to the library. You and a stranger reached for the same book, just like in the movies. It was your professor. He's sixty.`],
    work: [`Two years at the bathhouse. Your arms are strong now. You have also seen far too many old men's backsides.`],
    manga: [`Two years of drawing comics. Forty-one rejection letters. You stuck them on the wall to keep the room warm.`],
    host: [`Two years at Club Diamond. Your stage name is Prince Rice Ball. You said it as a joke. They printed it on the sign.`],
  }),
  `Number of girlfriends so far: zero.`,
  { on: ['tetsu'] },
  `tetsu.laugh|BROOO! We're ADULTS! I cried when they played the national anthem! I cried in the CAR PARK!`,
  { on: ['reiji'] },
  `Reiji gives a speech in front of everybody. It's perfect. One grandmother almost faints.`,
  `reiji.neutral|...My family's company will build a new Tokyo. On top of the old one. Thank you.`,
  `On top of the old one? What does he mean by that?`,
  { on: ['romeo'] },
  { sfx: 'crash', shake: true },
  `Outside, a man in a flower shirt climbs out of the water fountain. He's soaking wet.`,
  `romeo.smirk|I told her I'd fall for her. So she pushed me into the fountain. She likes me.`,
  W(s => s.path === 'host', [
    `romeo.love|PRINCE RICE BALL! My star! My boy! Do you have a towel?`,
    `This is your boss. He owns Club Diamond. He tells everybody to call him Romeo. His real name is Goro.`,
  ], [
    `romeo.love|You there! I know that face! That's the face of a man whose girl never replies! Call me Romeo. All the ladies do.`,
    `romeo.neutral|Okay, fine. I call me Romeo. The ladies call security.`,
  ]),
  { ch: { q: `He's dripping water on your shoes, and still smiling. What do you say?`, opts: [
    { t: `"How many girls have rejected you?"`, fx: { romeo: 6 }, then: [`romeo.smirk|One thousand, two hundred and four.`, `you|...And you still try?`, `romeo.smile|Kid, if I fell down 1,204 times and stood up 1,204 times, I'm not a loser. I'm an athlete.`] },
    { t: `"Teach me."`, fx: { romeo: 10, dig: -5 }, then: [`It comes out of your mouth before you can stop it.`, `romeo.sad|...Nobody ever asked me to teach them before.`, `He's crying. Or it's the fountain water. No, he's crying.`] },
    { t: `"Please get off my shoes."`, fx: { dig: 5 }, then: [`romeo.laugh|He speaks his mind! Good! That's lesson one!`] },
  ] } },
  `romeo.smirk|I'll teach you one move to impress a girl. Free of charge. Choose carefully. You'll use it on everyone.`,
  { ch: { q: `Choose your special move for meeting girls.`, opts: [
    { t: `The Lean. Put one arm on the wall and act cool.`, fn: s => { s.move = 'lean'; }, then: [`You try it on the nearest wall. It's not a wall. It's a curtain.`, { sfx: 'crash', shake: true }, `romeo.laugh|Perfect! Now do it again, with a real wall!`] },
    { t: `The Look. Stare into her eyes for four seconds.`, fn: s => { s.move = 'look'; }, then: [`You practise on Tetsu. After four seconds, your eyes are watering. After six seconds, his eyes are watering too.`, `tetsu.blush|Bro... why is my heart beating fast?`] },
    { t: `The Truth. Just say what you really feel.`, fn: s => { s.move = 'truth'; }, then: [`romeo.neutral|That one is the most dangerous. If she says no, it really hurts. Even I'm scared to use it.`, `For one second, he doesn't look like a joker at all.`] },
  ] } },
  { bg: 'yatai', on: ['tetsu'] },
  `That night, you sit at Tetsu's noodle cart. It's called Thunder Noodles.`, `You both drink your first beer. It tastes like old coins. You both pretend it's nice.`,
  `tetsu.neutral|Bro. Serious talk. It's been two years, and it's still just you, me and noodles.`,
  `you|I'll find a girlfriend. This year. I'm serious.`,
  `tetsu.smirk|Oh yeah? By when?`,
  { ch: { q: `You're a bit drunk. What do you say?`, opts: [
    { t: `"By Christmas Eve!"`, fx: { dig: 3, tetsu: 5 }, then: [`tetsu.love|CHRISTMAS EVE! In Japan that's the big couples' night! Like Valentine's Day, but with snow! YES BRO!`] },
    { t: `"Before I die."`, fx: { dig: -3, tetsu: 5 }, then: [`tetsu.neutral|That's too long. Make it Christmas Eve. In Japan that's the big couples' night. Like Valentine's Day.`] },
  ] } },
  { on: ['tetsu', 'riku', 'kota'] },
  `riku.love|Is this a BET? We LOVE bets!`,
  `kota.neutral|Please state the rules.`,
  `tetsu.smirk|Okay. If {name} is still single at midnight on Christmas Eve, he must dance in the middle of the busiest road crossing in Tokyo. Dressed as a giant white radish.`,
  `riku.laugh|WITH A SIGN THAT SAYS "STILL SINGLE"!`,
  `kota.smile|We already have the costume.`,
  `you|WHY do you already have the costume?`,
  { ch: { q: `Everybody puts a hand on the table. Only your hand is missing.`, timer: 9, timeout: 0, opts: [
    { t: `Slam your hand down. "DEAL!"`, fx: { dig: 5, tetsu: 5 }, then: [`The whole street hears it. No turning back now.`] },
    { t: `"Deal. But if I win, YOU wear the radish!"`, fx: { dig: 5, tetsu: 5 }, set: 'counter_bet', then: [`tetsu.smirk|Ha. Sure. I'd look great as a radish.`, `But he looks away when he says it. Like he's hiding something.`] },
  ] } },
  { on: ['genzo'] },
  `Across the street, in the dark, you hear a broom.`,
  `genzo.neutral|Three hundred and forty-eight days left. Plenty of time.`,
  `genzo.smile|...For a normal person. For you, not enough.`,
  { evening: true },
  { go: 'c3' },
];

STORY.c3 = [
  { title: 3, sub: 'First Day at Work', era: 'year', bg: 'street' },
  `Story so far: you have until Christmas Eve to find a girlfriend, or you dance as a giant radish.`, `February. Sunny Street, eight in the morning. It's a small old street full of family shops. Fish shop, flower shop, bathhouse, old cinema.`, `There's also a fat cat. Everybody calls him the Mayor.`,
  byPath({ uni: [{ go: 'c3_uni' }], work: [{ go: 'c3_work' }], manga: [{ go: 'c3_manga' }], host: [{ go: 'c3_host' }] }),
  { evening: true },
  { go: 'c4' },
];
STORY.c3_uni = [
  { bg: 'campus' },
  `East Tokyo University. Today you must find a partner for the big project. Everybody already has one.`,
  { on: ['reiji'] },
  `Only two people are left. You, and the boy everybody is scared to ask.`,
  `reiji.neutral|Looks like nobody chose us.`,
  `reiji.neutral|I'll do the research, the writing, the slides and the talking. You carry the laptop.`,
  { ch: { q: `He thinks you're useless. What do you say?`, opts: [
    { t: `"No. We each do half. I'm not your maid."`, fx: { reiji: 8, path: 8, dig: 5 }, then: [`reiji.shock|...You WANT to do work?`, `In his whole life, no partner ever said that to him. Slowly, he takes out his second pen, and gives it to you.`] },
    { t: `"Okay. I'll carry the laptop AND the snacks."`, fx: { reiji: 4, path: 2 }, then: [`reiji.neutral|...What snacks?`, `The richest boy in Tokyo has never eaten a corn dog. He eats four.`] },
  ] } },
  { bg: 'hall', on: ['reiji'], tension: true },
  `Presentation day. You plug in your laptop. Eighty people look at the big screen.`,
  { sfx: 'sting', shake: true },
  `It's not your project on the screen. It's your private file. The title is: WHY AM I STILL SINGLE? There are graphs.`,
  { ch: { q: `Eighty people are reading it. Quick, do something!`, timer: 9, timeout: 2, opts: [
    { t: `Act like it's on purpose. "Nobody wants me. And nobody wants old streets. Same problem!"`, fx: { path: 12, dig: -4, reiji: 6 }, then: [`Everybody is quiet. Then one person laughs. Then the whole room laughs.`, `You turn it into a talk about old streets that people forget. The professor laughs until he cries.`, { sfx: 'applause' }, `reiji.smile|That was the best presentation I've ever seen.`] },
    { t: `Pull out the cable!`, fx: { path: 4, dig: -8 }, then: [`You pull too hard. The projector falls down. The table falls down. Somebody takes a video.`] },
    { t: `Freeze.`, fx: { path: -2, dig: -14 }, then: [`You can't move. Reiji closes your laptop with one finger, and does your part for you.`, `reiji.neutral|The graph about your haircut was interesting.`] },
  ] } },
  { tension: false },
  `Your project is about old streets: should we save them, or knock them down? Your example is Sunny Street.`, `When you say the name, Reiji goes quiet.`,
];
STORY.c3_work = [
  { bg: 'sento', on: ['daigo'] },
  `Sunny Bath, open since 1951. In the old days, homes here had no bathroom, so everybody came to a public bath. People still love it.`, `Your boss used to be a sumo wrestler. One time a car was blocking his way. He picked it up and moved it.`,
  `daigo.neutral|...Morning.`,
  `For him, that's a long speech.`,
  `daigo.neutral|Today. You run the shop. Alone.`,
  `you|Alone?! Where are you going, Boss?`,
  `daigo.blush|...Wife's birthday. I bake cake.`,
  { ch: { q: `You're the boss for one day. What do you do first?`, opts: [
    { t: `Scrub every tile before opening.`, fx: { path: 10, daigo: 6, dig: 3 }, then: [`Three hours. Four thousand tiles. The floor is so shiny, you can see your own tired face.`] },
    { t: `Change the boring music.`, fx: { path: 5, street: 5 }, then: [`You play old disco songs. By noon, nine grandmothers are dancing in the women's changing room. You can hear it. You don't look.`] },
  ] } },
  { on: [], tension: true },
  `Six o'clock. The place is full. You call Tetsu from the front desk.`,
  `you|Tetsu, I'm so lonely. Last night I said good night to my rice cooker. It went BEEP. And I felt happy, bro.`,
  { sfx: 'sting', shake: true },
  `Then you hear your own voice coming from the ceiling. The loudspeaker is on. It has been on the whole time.`,
  { ch: { q: `Sixty naked people just heard everything.`, timer: 9, timeout: 2, opts: [
    { t: `Talk into the mic. "...And that's why rice cookers are half price at Mr. Sato's shop!"`, fx: { path: 12, dig: -3, street: 5 }, then: [`Nobody believes you. Everybody claps. Mr. Sato sells fourteen rice cookers that week. He gives you one for free.`] },
    { t: `"Okay, listen. If anybody has a single granddaughter, I'm at the front desk."`, fx: { path: 8, dig: -10, street: 8 }, then: [{ sfx: 'applause' }, `By closing time you have nine photos, two phone numbers and one goat. The goat was a mistake.`] },
    { t: `Slowly hide under the desk.`, fx: { dig: -12 }, then: [`You stay there for forty minutes. Somebody kindly passes you a packet of milk.`] },
  ] } },
  { tension: false, on: ['daigo'] },
  `daigo.sad|...I'm back. Cake fell down. I heard you. From outside.`,
  `He puts one very big hand on your head, very gently.`,
  `daigo.smile|...Rice cooker. Good listener.`,
];
STORY.c3_manga = [
  { bg: 'desk', on: ['kuroda'] },
  `Rocket Comics, the biggest comic company in Japan. Your editor, Ms. Kuroda, reads your whole love story in ninety seconds. She doesn't smile once.`,
  `kuroda.neutral|Your drawing is good. The boy is okay. But the girl in your story has no feelings. She's like a stapler.`,
  `kuroda.neutral|Have you ever talked to a real woman?`,
  { ch: { q: `She's holding a red pen. What do you say?`, opts: [
    { t: `"Does my mum count?"`, fx: { path: 5, dig: -5 }, then: [`She laughs. Only one time. The other editors look scared. They've never heard that sound.`] },
    { t: `"No. That's why I draw them. I'm trying to understand."`, fx: { path: 12 }, then: [`kuroda.neutral|...`, `She puts the red pen down.`, `kuroda.neutral|That's the first honest thing you've said in this office.`] },
    { t: `"Staplers have feelings too."`, fx: { path: 2, dig: -3 }, then: [`kuroda.angry|GET OUT.`, `You stand up.`, `kuroda.neutral|...No, sit down. That was a little bit funny.`] },
  ] } },
  `kuroda.smirk|Bring me new pages at eight tomorrow morning. Make the girl feel like a real person. If not, don't come back.`,
  { on: ['tetsu'], bg: 'desk', tension: true },
  `Midnight. Thirty-two pages to draw. Eight hours left. Tetsu came to help you. He's sleeping on page nine.`,
  { sfx: 'sting' },
  `Four in the morning. You knock over the ink bottle. Black ink runs towards page thirty!`,
  { ch: { q: `Quick! Save the page!`, timer: 7, timeout: 2, opts: [
    { t: `Block the ink with your own body!`, fx: { path: 10, dig: -8 }, then: [`You save the page. Your white shirt is now black. You wear it to the meeting.`, `kuroda.neutral|...At least you're serious about this.`] },
    { t: `Use the ink. Turn it into a rainy night.`, fx: { path: 14, dig: 3 }, then: [`You grab a brush and paint with the mess. The last scene becomes a storm. It's the best thing you've ever drawn.`, { on: ['kuroda'] }, `kuroda.shock|...Who taught you to draw like this?`, `you|An accident.`] },
    { t: `Scream.`, fx: { path: 1, dig: -8 }, then: [`You scream. Tetsu wakes up and screams too. The ink doesn't care. You draw page thirty again with one eye open.`] },
  ] } },
  { tension: false, on: ['kuroda'] },
  `kuroda.neutral|Better. But I still don't believe this girl is real. Go outside. Meet people. Get your heart broken. Then draw THAT.`,
];
STORY.c3_host = [
  { bg: 'club', on: ['romeo'] },
  `Club Diamond. Fake gold everywhere. The big crystal lamp is mostly plastic.`, `Remember, a host only chats, pours drinks and makes the guest feel happy.`,
  `romeo.love|PRINCE RICE BALL! Tonight you get your own table! Remember my three S's! Smile! Sparkle! And...`,
  `you|And?`,
  `romeo.dead|I always forget the third one. Maybe that's my whole problem.`,
  { on: [] },
  `Your first guest sits down. Mrs. Tanaka. Seventy-eight years old. She looks at the drinks menu, and she looks at the price, and she looks sad.`,
  { ch: { q: `Everybody is watching you.`, opts: [
    { t: `Do the full show. Wink. Pose. Finger guns.`, fx: { path: 3, dig: -8 }, then: [`You wink so hard that your contact lens falls out. It lands in her drink.`, `She takes it out with a spoon and gives it back. "You dropped your eye, dear."`] },
    { t: `Put the menu away. "Would you like some warm tea?"`, fx: { path: 12, dig: 5 }, then: [`She smiles for the first time.`, `She talks for four hours. Her husband passed away this spring. You don't wink. You don't pose. You just listen.`, { on: ['romeo'] }, `romeo.neutral|...Kid. She booked you every Thursday until December. How did you do that?`, `you|I asked her a question. Then I kept quiet.`, `romeo.shock|KEPT QUIET?! Is THAT the third S?! SHUT UP?!`] },
  ] } },
  { tension: true, on: ['romeo'] },
  `Big night at the club. They built a tower with seventy-two champagne glasses. You must pour from the top. But there's ice on the floor.`,
  { sfx: 'riser' },
  { ch: { q: `You're slipping!`, timer: 7, timeout: 2, opts: [
    { t: `Turn it into a cool spin!`, fx: { path: 12, dig: 5 }, then: [`You spin. You go down on one knee. You pour. All seventy-two glasses fill up, perfect.`, { sfx: 'applause' }, `romeo.love|I'M NOT CRYING! IT'S THE HAIRSPRAY!`] },
    { t: `Throw the bottle to Romeo!`, fx: { path: 5, romeo: 5 }, then: [`He catches it with his face. Still, he caught it.`] },
    { t: `Just fall down.`, fx: { path: 1, dig: -14 }, then: [{ sfx: 'crash', shake: true }, `CRASH. Seventy-two glasses. It takes a long time. Everybody thinks it's over. Then the last one falls.`] },
  ] } },
  { tension: false },
  `romeo.neutral|You're good at this, kid. Being kind to strangers. But don't forget to have your own life too.`,
];

const move = (s, lines) => lines[s.move || 'lean'];
STORY.c4 = [
  { title: 4, sub: 'Four Girls', era: 'year', bg: 'street' },
  `Story so far: Romeo taught you one special move. Now you need to meet some girls.`, `April. All the trees in Tokyo are full of pink flowers. Tetsu says it's a good sign. Tetsu also says that about traffic lights.`,
  `But this week something crazy happens. You meet four girls in seven days.`,
  { bg: 'bridge', on: [] },
  `Girl number one. Monday, almost midnight. You're walking home under the train bridge. You hear a violin.`,
  { on: ['kaede'] }, { cue: ['violin', 'kaede'], shot: 'side' },
  `It's so beautiful that you stop walking. Your mouth is open.`,
  `She turns around and sees you. She makes a sound like a kettle.`,
  `kaede.shock|...!`,
  `She hides behind her violin case. The case is too small. You can see all of her.`,
  { ch: { q: `This girl is super shy. What do you do?`, opts: [
    { t: `Turn around and face the wall. "I'm not looking. Please play some more."`, fx: { kaede: 12 }, set: 'fl_kaede', then: [`She says nothing for a long time. A train goes past.`, `Then, very softly, she starts to play again.`, { cue: ['violin', 'kaede'], shot: 'mid' }, `You stand there facing a wall for forty minutes. It's the best concert of your life.`] },
    { t: `Use your special move.`, fx: { kaede: 6, dig: -6 }, set: 'fl_kaede', then: [{ gen: s => move(s, { lean: [`You lean on the bridge. Wet paint. Now your arm is stuck.`, `kaede.laugh|...pfft.`, `She helps you pull it off. It takes ten minutes. She laughs the whole time, without any sound.`], look: [`You look into her eyes for four seconds. On the third second, a moth flies into your eye.`, `kaede.shock|A-are you crying?`, `you|Yes. But not because I'm romantic.`], truth: [`you|I'm not good at talking to people. But that's the best music I've heard in my life.`, `kaede.blush|...I'm not good at people either.`] }) }] },
    { t: `Clap very loudly.`, fx: { kaede: -2, dig: -3 }, then: [`Too loud. It sounds like a gun. She runs away in four seconds. She comes back to take her violin. She runs away again.`] },
  ] } },
  `Then your phone buzzes. It's her! She's too shy to talk, so she's texting you. From two metres away.`,
  { text: 'kaede', msgs: [`hi. i'm kaede. sorry i can't talk to humans`, `IF YOU TELL ANYBODY I PLAY HERE I WILL BURY YOU UNDER THIS BRIDGE`, `love, kaede`] },
  `You look up. She hides her face behind her hair, and waves with two fingers.`,
  `So shy in real life. So scary by text. Okay, noted.`,

  { bg: 'arcade', on: [] },
  `Girl number two. Wednesday, at the arcade. You're trying to catch a toy from the claw machine. You've already spent 1,800 yen. Now it's personal.`,
  { on: ['safiya'] },
  `safiya.smirk|Wrong angle. Wrong timing. Wrong everything. Want me to show you?`,
  `She puts a small robot on the machine. The robot has its own claw.`,
  `you|Hey, isn't that cheating?`,
  `safiya.smile|It's called ENGINEERING. I'm Safiya. I'm from Malaysia, and I build robots.`, `safiya.smirk|I also have the high score on every machine in this building. So please move your elbow.`,
  { ch: { q: `One toy left. Two people want it. What do you do?`, opts: [
    { t: `"One coin each. The loser buys dinner."`, fx: { safiya: 12 }, set: 'fl_safiya', then: [`safiya.love|Oh, I LIKE you. Get ready to lose!`, `She misses. You miss. She misses. Three hours go by. The security guard brings two chairs for you.`, `In the end you win by accident. Your elbow hit the button. She stares at your elbow.`, `safiya.blush|...I want a rematch. With your elbow.`] },
    { t: `Use your special move.`, fx: { safiya: 6, dig: -6 }, set: 'fl_safiya', then: [{ gen: s => move(s, { lean: [`You lean on the machine. It tilts over. The alarm rings. Two hundred toys fall out.`, `safiya.shock|THAT'S your plan? Just PUSH it?!`, `safiya.laugh|...Okay, I respect that.`], look: [`You look into her eyes for four seconds.`, `safiya.neutral|Oh, a staring contest? Okay.`, `Nine minutes later your eyes are burning. She hasn't blinked even once. She's eating potato chips.`], truth: [`you|To be honest, I just want to win something. Anything. These two years have been hard.`, `safiya.neutral|...`, `She catches the toy on her first try. Then she puts it in your arms.`, `safiya.blush|There. You won. Don't make it weird.`] }) }] },
    { t: `Let her have it. "Never mind, you take it."`, fx: { safiya: -3 }, then: [`safiya.angry|Don't you DARE lose on purpose!`, `She's so angry that she beats you at six more games.`] },
  ] } },
  `safiya.smile|My robot workshop is on Sunny Street. If something in your house is broken, come and find me. If nothing is broken, come anyway.`,

  { bg: 'studio', on: [] },
  `Girl number three. Friday. You need a toilet, right NOW. You run into the first open door on Sunny Street.`,
  { on: ['imani'] },
  `imani.smirk|You're my three o'clock. You're late. Take off your shirt and lie down.`,
  `you|But we just met!`,
  `imani.neutral|Big dragon on your back. Six hours. You already paid.`,
  `You look around. This is a tattoo shop! She thinks you're a customer. The needle is already buzzing. And you still need the toilet.`,
  { ch: { q: `She's coming with the needle. What do you say?`, timer: 10, timeout: 2, opts: [
    { t: `"I only came to use the toilet. But for you, I'd do it."`, fx: { imani: 12, dig: -3 }, set: 'fl_imani', then: [`She stares at you. Then she laughs so hard that she has to put the needle down.`, `imani.laugh|You were going to let me draw a DRAGON on you, because you're too shy to ask for the toilet?!`, `imani.smirk|I like you, rookie. Toilet's the second door on the left.`] },
    { t: `Use your special move.`, fx: { imani: 7, dig: -6 }, set: 'fl_imani', then: [{ gen: s => move(s, { lean: [`You lean on the chair. The chair goes down. Slowly. All the way to the floor. You keep looking at her the whole time.`, `imani.laugh|That's the best entrance I've ever seen. And one man came in here on a horse.`], look: [`You look into her eyes for four seconds.`, `imani.smirk|Careful, rookie. I can look back.`, `You last two seconds. She could do it all day.`], truth: [`you|I'm scared of needles, I need the toilet, and you're the prettiest girl who ever told me to take off my shirt.`, `imani.blush|...`, `imani.laugh|How many girls told you to take off your shirt?`, `you|One. She was a doctor.`] }) }] },
    { t: `Just lie down and accept the dragon.`, fx: { imani: 5, dig: -10 }, then: [`You lie down. She makes one dot.`, `You scream. They can hear you at the police station.`, `imani.neutral|...You're not my customer, are you?`, `So now you have one dot on your back. She tells people it's a dragon that is very far away.`] },
  ] } },
  `imani.smile|I'm Imani. From London. I move to a new city every two years, so be nice to me while I'm here.`,

  { bg: 'dance', on: [] },
  `Girl number four. Sunday. You go back to the community hall to get your umbrella.`, `A girl is stretching in front of the mirror. The music is so loud that your trousers are shaking.`,
  `you|Excuse me? Hello? Hi? Sorry?`,
  `She doesn't turn around. Is she angry? You say sorry. You say sorry for saying sorry. You tell her about your whole day.`,
  { on: ['natsumi'] },
  { sfx: 'pop' },
  `She turns around. She points at her ears. She's wearing hearing aids.`, `Then she points at the mirror. She could see your face in it the whole time.`,
  `natsumi.smirk|I'm deaf. I read lips. You practised "hello" four times before you came in.`,
  `She talks with her hands. That's sign language. She also types it on her phone in very big letters, so you can feel shy twice.`,
  { ch: { q: `She saw everything, and she thinks it's funny. What do you do?`, opts: [
    { t: `"How do I say sorry in sign language?"`, fx: { natsumi: 12 }, set: 'fl_natsumi', then: [`She looks surprised. Almost nobody ever asks her that.`, `She shows you, slowly. You copy her hands. She nods, very serious.`, `natsumi.laugh|You just said, "I'm a pregnant horse."`, `natsumi.smile|Come back next Sunday. I'll teach you the real one. Maybe.`] },
    { t: `Use your special move.`, fx: { natsumi: 7, dig: -6 }, set: 'fl_natsumi', then: [{ gen: s => move(s, { lean: [`You lean on the mirror. It's a sliding door. CRASH.`, { sfx: 'crash', shake: true }, `natsumi.laugh|I'm deaf, and even I felt that! The whole FLOOR shook!`], look: [`You look into her eyes for four seconds. But she reads faces every day. She reads yours like a menu.`, `natsumi.smirk|Lonely. Kind. Had eggs for lunch.`, `You look at your shirt. There's egg on it.`], truth: [`You type on her phone: "I talk too much when I'm nervous. You make me very nervous."`, `She reads it. Then she reads it one more time.`, `natsumi.blush|Then talk less. And mean it more.`] }) }] },
    { t: `Say it again, LOUDER and S L O W E R.`, fx: { natsumi: -5, dig: -8 }, then: [`natsumi.neutral|I'm deaf. I'm not stupid.`, `She puts one hand on your face, and pushes you out of the door.`] },
  ] } },

  { bg: 'streetn', on: ['daigo'] },
  `That night, Boss Daigo makes a big dinner for the whole street. Thirty people come. He cooked for eighty.`,
  `daigo.smile|...Eat. More. ...More.`,
  { on: ['kaede', 'imani'] },
  `You turn around with a plate in each hand. And you see them. All four girls. At the SAME table.`,
  `imani.smirk|Look who's here. Toilet boy.`,
  `kaede.shock|...wall person?`,
  { on: ['safiya', 'natsumi'] },
  `safiya.laugh|Wait, you all know ELBOW BOY?`,
  `natsumi.laugh|The pregnant horse lives HERE?`,
  `All four of them live or work on Sunny Street. They're friends. And now they're telling each other stories about you.`,
  { ch: { q: `Four girls are looking at you. What do you do?`, opts: [
    { t: `Bow down. "I'm sorry for everything I did. To all of you."`, fx: { dig: 5, kaede: 3, safiya: 3, imani: 3, natsumi: 3 }, then: [`You say sorry to them one by one. The last one in sign language. They give you a score. Seven out of ten.`] },
    { t: `Slowly walk backwards into the bathhouse.`, fx: { dig: -8, natsumi: 4, imani: 4 }, then: [`You walk backwards, still smiling. You walk into the women's side. Now it's worse.`] },
    { t: `"Everything they said is true. But I can juggle!"`, fx: { dig: -3, safiya: 4, imani: 4, kaede: 2 }, then: [`You can't juggle. Three meatballs fly across the room.`] },
  ] } },
  { on: ['riku', 'kota'] },
  `riku.love|WE COUNTED YOUR CHANCES WITH EACH GIRL!`,
  `kota.neutral|One by one, your chances are very low. All together, they're still very low.`,
  `riku.smile|But not ZERO! Last month it was zero!`,
  { evening: true },
  { go: 'c5' },
];

STORY.c5 = [
  { title: 5, sub: 'First Dates', era: 'year', bg: 'room' },
  `Story so far: you met four girls. Kaede, the shy violinist. Safiya, the robot engineer. Imani, the tattoo artist. Natsumi, the deaf dancer.`, `May. A long school holiday. You own one nice shirt. You've ironed it four times.`,
  { on: ['romeo'] },
  `romeo.smirk|Okay, kid. Big question. Four great girls. Which one will you ask out?`,
  { ch: { q: `Who will you take on a date?`, big: true, optsFn: s => LOVES.map(id => ({ t: { kaede: `Kaede. The shy violinist under the bridge.`, safiya: `Safiya. The robot engineer who hates losing.`, imani: `Imani. The tattoo artist who calls you rookie.`, natsumi: `Natsumi. The deaf dancer who notices everything.` }[id], fx: { [id]: 6 }, set: 'fl_' + id, fn: st => { st.d1 = id; }, then: [{ go: 'date_' + id }] })) } },
  { on: ['tetsu'], bg: 'yatai' },
  `A few days later, at the noodle cart, you tell Tetsu everything about the date. Twice.`,
  `tetsu.love|She SMILED at you?! With her own MOUTH?!`,
  { evening: true },
  `Then it's the weekend again. Your phone is in your hand.`,
  { ch: { q: `You have one more free day. What will you do?`, optsFn: s => [
    { t: `Don't ask anybody else. ${CASTINFO[s.d1].name} is enough for me.`, fx: { [s.d1]: 10, dig: 5 }, set: 'loyal', then: [`You spend the day learning about something she likes. You're very bad at it. She'll love that.`] },
    ...LOVES.filter(id => id !== s.d1).map(id => ({ t: `We're not official yet. Ask ${CASTINFO[id].name} out too. (Risky!)`, fx: { [id]: 6, [s.d1]: -2 }, set: 'fl_' + id, fn: st => { st.d2 = id; }, then: [{ go: 'date_' + id }] })),
  ] } },
  { on: ['kota'], bg: 'street' },
  `kota.neutral|We know who you've been texting. Our advice: be careful.`,
  { go: 'c6' },
];
STORY.date_kaede = [
  { bg: 'karaoke', on: ['kaede'] },
  `A small private karaoke room, because Kaede is too shy to talk in a restaurant. She sits at one end of the sofa. You sit at the other end. It's a very long sofa.`,
  `kaede.blush|...`,
  { text: 'kaede', msgs: [`this is nice`, `i can see you smiling at your phone. STOP IT`, `if that waiter knocks again i will throw him out the window. thank you for inviting me`] },
  `She's sitting two metres away, and still she texts you. She holds her drink with both hands, like a baby cat.`,
  { ch: { q: `There's a microphone on the table. Nobody dares to touch it.`, opts: [
    { t: `Sing first. Sing really badly, on purpose.`, fx: { kaede: 10, dig: -5 }, then: [`You pick a love song. You sing it in the wrong key. Then in a worse key.`, `kaede.laugh|Stop! Stop! That's not singing! That's a CRIME!`, `That's the first full sentence she ever said to you out loud. She covers her mouth in shock.`] },
    { t: `Text her from your end of the sofa: "Will you play for me?"`, fx: { kaede: 14 }, then: [`She reads it. Her ears turn red.`, `She takes out her violin. She turns off the lights so you can't see her face. And she plays.`, { cue: ['violin', 'kaede'], shot: 'side' }, `When the song ends, she's sitting right next to you. You don't know when that happened.`] },
  ] } },
  `kaede.neutral|There's a video of me. At a big concert, I got so scared that I couldn't move. I just stood there for four minutes. Ten million people watched it. They turned me into a meme.`,
  `kaede.sad|So now I only play under the bridge. The bridge doesn't take videos.`,
  { ch: { q: `She looks down. She's folding a small piece of paper. What do you say?`, opts: [
    { t: `"Then I'll be your bridge."`, fx: { kaede: 12 }, then: [`She looks at you. For the first time, she doesn't look away.`, `kaede.blush|...That's the most stupid thing anybody ever said to me.`, `She puts the paper in your hand. She folded it into a tiny heart. She doesn't want you to talk about it.`, { sfx: 'heart' }] },
    { t: `"Ten million views? Wow, you're famous!"`, fx: { kaede: -6 }, then: [`kaede.sad|...Yes. That's what they all said. In the comments.`, `Wrong thing to say. You wish you could take it back.`] },
    { t: `Move closer. Touch her little finger with yours.`, coin: 3, fx: { kaede: 18 }, then: [`She doesn't move away. For three songs, both of you forget how to breathe.`, { text: 'kaede', msgs: [`your hand is warm`, `if you say anything now i will SCREAM`, `don't move it`] }, { sfx: 'heart' }] },
  ] } },
];
STORY.date_safiya = [
  { bg: 'batting', on: ['safiya'] },
  `You're at a baseball place. A machine throws balls at you very fast, and you hit them with a bat. Safiya thinks this is romantic.`,
  `Behind you, there's a phone on a stand. It's a video call. On the screen, a big man with a moustache is eating his dinner.`,
  `safiya.smile|This is my big brother, Faiz. He's at home in Malaysia. He's watching us so we behave. Say hi!`,
  `The phone shouts: "BRO. ONE METRE APART. I'M WATCHING."`,
  { ch: { q: `You're on a date with a girl and her brother. What do you say to him?`, opts: [
    { t: `"Hello, sir. Thank you for letting me lose to your sister."`, fx: { safiya: 12, dig: 3 }, then: [`The phone goes quiet.`, `"...Okay. This one can stay."`, `safiya.shock|He NEVER says that. The last boy cried.`] },
    { t: `"One metre from the bat, or one metre from her?"`, fx: { safiya: 8 }, then: [`safiya.laugh|From the BAT, if you like your teeth!`, `The phone says: "FROM BOTH."`] },
  ] } },
  `She hits the ball. And again. And again. Eleven perfect hits. The workers come out to watch.`,
  `safiya.smirk|Your turn. If you hit ONE, I'll tell you a secret. If you miss, you tell me yours.`,
  { ch: { q: `The ball is coming!`, timer: 8, timeout: 1, opts: [
    { t: `Close your eyes and swing!`, fx: { safiya: 10, dig: 4 }, then: [{ sfx: 'thwack' }, `You hit it! You really hit it! It flies backwards, over the fence, into the car park. A car alarm goes off.`, `safiya.love|THAT COUNTS! I don't know what it counts as, but it COUNTS!`] },
    { t: `Miss it, and tell her a secret.`, fx: { safiya: 12, dig: -4 }, then: [`you|This is my first real date. Ever.`, `safiya.neutral|...First? THIS one? With my brother watching?`, `safiya.blush|...Then I'm glad I wore my nice goggles.`] },
  ] } },
  `She sits down on the bench. One metre away from you. Exactly.`,
  `safiya.neutral|I'll tell you my secret anyway. I don't date for fun. I pray, I fast, and no touching before marriage. If I like somebody, I'm SERIOUS. You'd have to meet my dad.`,
  `safiya.neutral|When I say this, most boys run away. I timed it. On average, four minutes.`,
  { ch: { q: `She's really looking at her watch. What do you say?`, opts: [
    { t: `"And what if I'm still here after five minutes?"`, fx: { safiya: 14 }, then: [`She looks at her watch. Then at you. Then at her watch again.`, `safiya.blush|I... don't know. Nobody ever made it to five.`, `On the phone, Faiz stops chewing.`, { sfx: 'heart' }] },
    { t: `"Does your dad like fried chicken?"`, fx: { safiya: 9 }, then: [`safiya.laugh|If it's halal and there's a LOT of it, yes.`, `You write it down. She sees you write it down. Her face turns pink.`] },
    { t: `Stand up and tell the phone: "Sir, I want to do this the proper way."`, coin: 3, fx: { safiya: 18, dig: 5 }, then: [`"...Say again?" says the phone.`, `you|If it takes one year, never mind. If you're watching every time, never mind. I want to do it properly.`, `Faiz puts down his spoon. He wipes his eye. "It's the curry," he says.`, `Safiya pulls her goggles down to hide her eyes. Everybody please look somewhere else.`, { sfx: 'heart' }] },
  ] } },
];
STORY.date_imani = [
  { bg: 'studio', on: ['imani'] },
  `Imani doesn't like restaurants. She invites you to her tattoo shop after closing time. Pink lights on. Door locked.`,
  `imani.smirk|House rule, rookie. Before I tattoo anybody, they must tattoo a banana.`,
  `She gives you a banana and a needle.`,
  { ch: { q: `What will you draw on the banana?`, opts: [
    { t: `Her face.`, fx: { imani: 12 }, then: [`You try very hard for one hour. It doesn't look like her. It looks like a potato with earrings.`, `imani.laugh|Is that my HAIR? Why is it on FIRE?`, `But she doesn't eat the banana. She puts it on the shelf, next to her trophies.`] },
    { t: `Another banana, but smaller.`, fx: { imani: 10, dig: 2 }, then: [`imani.neutral|...`, `imani.neutral|That's either really stupid or really smart.`, `She posts a photo of it. Four thousand likes. Somebody in Germany now has your banana on his leg.`] },
  ] } },
  `She holds your hand to show you how to hold the needle. Her hand is steady. Yours is shaking.`,
  `imani.smirk|You're shaking.`,
  { ch: { q: `Her face is very close to yours. What do you say?`, opts: [
    { t: `"Because of you. And you know it."`, fx: { imani: 14 }, then: [`imani.blush|...`, `For once, she has no smart answer. She looks at your lips. Then she looks away.`, { sfx: 'heart' }] },
    { t: `"No, it's the banana. I respect the banana."`, fx: { imani: 8 }, then: [`imani.laugh|You're so stupid. Don't stop.`] },
    { t: `Take the lollipop from her mouth, and put it in yours.`, coin: 3, fx: { imani: 18, dig: 5 }, then: [`The whole room goes quiet.`, `imani.shock|...`, `imani.smirk|Well, well. The rookie is brave tonight.`, `She comes very, very close. She whispers in your ear:`, `imani.smirk|That was cherry flavour. You owe me one.`, { sfx: 'heart' }, `You walk home. You can't feel your legs. You walk past your own house.`] },
  ] } },
  `Before you go home, you see a suitcase next to her door. It's already packed.`,
  `imani.neutral|It's always packed. I stay two years, then I go. It's better to leave first, before people leave you.`,
  `She smiles when she says it. But it's not a happy smile.`,
];
STORY.date_natsumi = [
  { bg: 'club', on: ['natsumi'] },
  `Natsumi takes you to a dance club. The music is so loud that nobody can hear anything. People are shouting at each other. You two just use your hands. Easy.`,
  `natsumi.smile|This is why I love clubs. In here, EVERYBODY is deaf.`,
  `She teaches you some signs. "Thank you." "Delicious." And one more. She says it means "nice to meet you".`,
  `You use it on the waiter. You use it on a couple. You use it on the big security guard.`,
  { ch: { q: `She's laughing until she cries. Why?`, opts: [
    { t: `"Natsumi. What did I just say to all these people?"`, fx: { natsumi: 10, dig: -6 }, then: [`natsumi.laugh|You said, "I'm lost. Where's my mummy?"`, `The security guard is now looking for your mum. He's very worried about you.`] },
    { t: `You already knew. Sign: "I know what it means. I did it to make you laugh."`, fx: { natsumi: 16 }, then: [`Her hands stop moving.`, `natsumi.shock|You... STUDIED sign language?`, `You show her your notebook. Eleven pages of hands. All the drawings are ugly.`, `natsumi.blush|That's not fair. Now I like you more.`, { sfx: 'heart' }] },
  ] } },
  `She pulls you to the dance floor. You dance like a man fighting a plastic chair.`, { cue: ['dance', 'natsumi'], shot: 'two' },
  `She takes your hands, and puts them flat on the speaker. Then she puts her hands on top of yours.`,
  `natsumi.neutral|Don't listen. Feel it. Here. Now move.`,
  { ch: { q: `You can feel the music through her hands.`, opts: [
    { t: `Close your eyes and follow her.`, fx: { natsumi: 12 }, then: [`For one whole song, you're not shy about anything.`, `When you open your eyes, she's looking at you. It's a different look this time.`] },
    { t: `Do the robot dance.`, fx: { natsumi: 8, dig: -4 }, then: [`People make a circle around you. Not because you're good. Then she joins in, and suddenly it's cool.`] },
    { t: `Pull her close, and sign "beautiful" with your hand on hers.`, coin: 3, fx: { natsumi: 18 }, then: [`You do it right. You practised that one for a whole week.`, `Three hundred people are jumping. She stands completely still.`, `natsumi.blush|...Do it again. I didn't see.`, `She did see. You do it again anyway.`, { sfx: 'heart' }] },
  ] } },
  { bg: 'streetn', on: ['natsumi'] },
  `She walks you home. She says if not, you'd get lost, and everybody would have to find your mummy.`,
  `natsumi.neutral|People are nice to me for one week. Then they get tired. Tired of facing me when they talk.`, `natsumi.neutral|Tired of writing things down. Then they start saying, "Never mind, it's not important."`,
  `natsumi.neutral|Don't ever say "never mind" to me. Okay?`,
  { ch: { q: `She's looking at your face very carefully.`, opts: [
    { t: `Pinky promise.`, fx: { natsumi: 10 }, set: 'promise_nat', then: [`She hooks her little finger with yours, and pulls hard, like she's testing a rope.`] },
    { t: `"Never mi..." No! Bad joke! Stop!`, fx: { natsumi: -4, dig: -4 }, then: [`Too late. She already read your lips. She punches your arm. It's half a joke.`] },
  ] } },
];

STORY.c6 = [
  { title: 6, sub: 'The Towel', era: 'year', bg: 'sento' },
  `Story so far: you went on your first real date, and it went well!`, `June. It has been raining for eleven days. Everybody on Sunny Street is at the bathhouse to keep warm.`,
  { on: ['daigo'] },
  `daigo.sad|...Hot water machine. Making noise. Like my wife.`,
  { on: ['daigo', 'safiya'] },
  `safiya.smirk|Relax, Boss. I built a robot to look after it. Her name is Mochi. She's gentle, she's smart, and she can lift three hundred kilos.`,
  `Mochi the robot rolls in. Her eyes are green. She gives you a towel. What a nice robot.`,
  { bg: 'bath', on: ['romeo'], look: 'yukata' },
  `The men's side. Hot water, and one tall wall. On the other side of the wall are the women. You can hear them laughing.`,
  `romeo.smirk|Kid. See that wall? There's a ladder right there. It's a sign from above.`,
  `you|It's a ladder for cleaning, boss.`,
  `romeo.love|I'm going up to take a small look. Are you coming?`,
  { ch: { q: `Romeo wants to peep at the women. He already has one foot on the ladder!`, timer: 10, timeout: 1, opts: [
    { t: `Kick the ladder away. "No! That's wrong!"`, fx: { dig: 10, daigo: 6, kaede: 5, imani: 5, natsumi: 5, safiya: 5 }, set: 'good_guy', then: [{ sfx: 'crash' }, `He falls into the cold pool. SPLASH.`, `romeo.neutral|...You're right, kid. That was low. I'm ashamed of myself.`, `From behind the wall, Imani shouts: "WE HEARD EVERYTHING! GOOD BOY!"`, `Then a bar of soap flies over the wall, and hits Romeo right on the forehead.`] },
    { t: `"I'll just... hold the ladder for you."`, fx: { dig: -12, kaede: -5, imani: -5, natsumi: -4, safiya: -5 }, then: [`He gets to the top. A bucket of cold water is waiting for him. A second bucket is waiting for you.`, { splash: true }, `Somebody shouts: "TWO of them! Natsumi, more ice!"`, `You deserved that. You know it.`] },
    { t: `Shout: "BOSS DAIGO'S WIFE IS COMING!"`, fx: { dig: 5, natsumi: 3, imani: 6, romeo: 3 }, then: [`Romeo falls off the ladder and through a door. Every man in the room hides under the water. Even Boss Daigo hides, and he's not even in the bath.`] },
  ] } },
  { tension: true, on: [] },
  { sfx: 'alarm', shake: true },
  `Then the lights start to flicker. Downstairs, the robot's eyes change from green to red.`,
  `A robot voice says: "NOT. ENOUGH. TOWELS. COLLECTING. ALL. TOWELS."`,
  { sfx: 'crash', shake: true, flash: 'white' },
  `The robot breaks through the door! You run! You're wearing only one towel. A small one.`,
  { bg: 'sento' },
  `You run out to the front hall. The robot is right behind you. You feel a small pull. Then you feel... wind.`,
  { on: ['imani', 'natsumi'], sfx: 'sting', nohero: true },
  `The hall is full of people. Sixty of them. They all stop and look at you. You have no towel.`,
  `natsumi.shock|...`,
  `imani.laugh|OH. MY. GOD.`,
  { ch: { q: `You're wearing NOTHING. Grab something! NOW!`, timer: 6, timeout: 3, opts: [
    { t: `The plant!`, fx: { dig: -8, imani: 5 }, then: [`It's a cactus.`, { shake: true, sfx: 'shock' }, `imani.laugh|IT'S A CACTUS! HE TOOK THE CACTUS!`] },
    { t: `The "PLEASE COME AGAIN" sign!`, fx: { dig: -6, natsumi: 6, safiya: 3 }, then: [`It covers everything. It says PLEASE COME AGAIN in three languages.`, `natsumi.laugh|FIVE STARS! WILL COME AGAIN!`] },
    { t: `Hands on hips. Stand proud. "Good evening, everybody."`, fx: { dig: -15, imani: 10, natsumi: 8 }, then: [`Three seconds of silence.`, `Then one old lady starts to clap.`, { sfx: 'applause' }, `imani.love|So CONFIDENT! Somebody give that man a DRINK!`] },
    { t: `Freeze.`, fx: { dig: -20 }, then: [`You can't move. A kind old man puts a paper cup in front of you. Thank you, sir. But it's a very small cup.`] },
  ] } },
  { on: ['safiya'] },
  `safiya.shock|I'M NOT LOOKING! I'M NOT LOOKING! MOCHI, STOP! SIT!`,
  `Safiya runs in backwards, with one hand covering her eyes. She finds the robot's off button by touch.`,
  { sfx: 'thunder', dark: true },
  `Click. And every light on Sunny Street goes out.`,
  { on: [], tension: false, nohero: false },
  `It's completely dark. Boss Daigo puts his big jacket on you. It's as big as a tent.`,
  `You feel your way to a bench. Somebody is already sitting there.`,
  { gen: s => { const r = ranked(s), id = r[0] || LOVES.slice().sort((a, b) => s.stats[b] - s.stats[a])[0]; s.flags['fl_' + id] = true; return [{ go: 'steam_' + id }]; } },
  { dark: false, bg: 'sento', on: ['daigo'], sfx: 'bell' },
  `The lights come back. Everybody cheers! Then the front door opens, and everybody goes quiet.`,
  { on: ['reiji'], look: '' },
  `It's Reiji. Black umbrella, expensive suit. Two men with files are standing behind him.`,
  `reiji.neutral|Good evening. Sorry to disturb your... party.`,
  `He looks at you. At the giant jacket. At your bare legs.`,
  `reiji.neutral|...{name}.`,
  `you|...Reiji.`,
  `He puts a letter on the counter. His hand is shaking a little.`,
  `reiji.neutral|My father's company bought all the land under Sunny Street. They will knock everything down on the twenty-fourth of December. The law says I must tell you myself.`,
  { sfx: 'sting', shake: true, flash: 'red' },
  { on: ['daigo'] },
  `daigo.shock|...My father built this place.`,
  `Nobody says anything. You only hear the rain.`,
  { go: 'c7' },
];
STORY.steam_kaede = [
  { on: ['kaede'], look: 'yukata' },
  `It's Kaede. In the dark, she isn't shy at all.`,
  `kaede.smile|It's easier when nobody can see me.`,
  `kaede.neutral|You know, you can hear when people smile. You're smiling now.`,
  { ch: { q: `Her shoulder is touching yours.`, opts: [
    { t: `"What do I sound like?"`, fx: { kaede: 10 }, then: [`She thinks about it. Then she hums one note. Low and warm.`, `kaede.blush|That's you. I put you in a song last week. ...Forget I said that.`, { sfx: 'heart' }] },
    { t: `Share your milk with her. One bottle, two straws.`, fx: { kaede: 8 }, then: [`You both lean in at the same time. Your foreheads bump. Nobody moves back.`, `kaede.blush|...ow.`, { sfx: 'heart' }] },
  ] } },
];
STORY.steam_safiya = [
  { on: ['safiya'] },
  `It's Safiya. She's holding the robot's head on her lap.`,
  `safiya.sad|I broke the bathhouse. I broke my robot. And I saw... things. I need to wash my eyes.`,
  `you|How much did you see?`,
  `safiya.blush|I saw a CACTUS. Only a CACTUS. That's my final answer.`,
  { ch: { q: `She's trying to laugh. But she's sad.`, opts: [
    { t: `"You built something amazing. She just loves towels too much."`, fx: { safiya: 10 }, then: [`safiya.smile|...She really loves towels.`, `safiya.neutral|Other people would say "I told you so". You just sat here with me.`, `You find a candle, and put it between the two of you. One metre apart. Exactly.`, { sfx: 'heart' }] },
    { t: `Pick up a screwdriver. "Teach me. We'll fix her together."`, fx: { safiya: 12 }, then: [`You fix the robot together by candlelight. The green light comes back on. Nobody wants to say "it's done".`, `safiya.blush|...I think this screw is loose. Better check again.`, { sfx: 'heart' }] },
  ] } },
];
STORY.steam_imani = [
  { on: ['imani'], look: 'yukata' },
  `It's Imani. You can't see her, but you can smell her cherry lollipop.`,
  `imani.smirk|Nice jacket. Too bad. I was enjoying the view.`,
  `imani.neutral|You know, most bathhouses in Japan don't allow people with tattoos. They think we're gangsters.`, `imani.neutral|But Boss Daigo looked at my arms and said, "Pretty flowers." Then he gave me a towel.`,
  `imani.neutral|I cried in the car park after that. Tell anybody and you're dead.`,
  { ch: { q: `In the dark, her voice is different. No jokes. No show.`, opts: [
    { t: `"They really are pretty flowers."`, fx: { imani: 10 }, then: [`She takes your hand, and puts it on her wrist.`, `imani.neutral|This flower is for my grandmother. She lived on the same street her whole life. I used to think she was crazy.`, `imani.blush|...Now I think I understand her.`, { sfx: 'heart' }] },
    { t: `"Then stay longer than two years."`, fx: { imani: 8 }, then: [`She doesn't answer. She doesn't joke. In the dark, she puts her head on your shoulder.`, { sfx: 'heart' }] },
  ] } },
];
STORY.steam_natsumi = [
  { on: ['natsumi'], look: 'yukata' },
  `It's Natsumi. It's completely dark. She can't see your lips. She can't see your hands.`,
  `You hear her breathing fast. She's scared. She tries to grab your arm, and misses.`,
  { ch: { q: `She can't hear you, and she can't see you. How do you talk to her?`, timer: 10, timeout: 1, opts: [
    { t: `Take her hand. Write letters on her palm with your finger.`, fx: { natsumi: 16 }, then: [`You write slowly. I. A. M. H. E. R. E.`, `Her breathing slows down. Then she writes on your palm.`, `I. K. N. O. W. And after a while: S. T. A. Y.`, `You stay. You two write rude things about Romeo on each other's hands until the lights come back.`, { sfx: 'heart' }] },
    { t: `Shine your phone light on your own face.`, fx: { natsumi: 10 }, then: [`You look like a ghost in a horror movie. She laughs, and she isn't scared any more.`, `natsumi.laugh|You look like a sad moon.`, `natsumi.blush|...Leave the light on. Please.`, { sfx: 'heart' }] },
  ] } },
];

// ===== STORY, chapters 7 to 13 =====
const main = s => (s.main ? [s.main] : []);
const byLove = o => ({ gen: s => o[s.main] || o.none || [] });

STORY.c7 = [
  { title: 7, sub: 'Bad News', era: 'year', bg: 'street' },
  `Story so far: Reiji's father is going to knock down Sunny Street on Christmas Eve!`, `July. There's a notice on every door. The cat vomited on one of them. Good cat.`,
  { on: ['genzo', 'daigo'] },
  `Everybody meets in the bathhouse. Boss Daigo is crying into a towel.`,
  `genzo.neutral|There's one way. If enough people vote for it, our street becomes a heritage street. Then nobody can touch it. The vote is on the twenty-third of December, one day before.`,
  { on: ['kota', 'riku'] },
  `kota.neutral|A heritage street is protected by law. But last time they had a vote, only four people came. One of them was lost.`,
  `riku.smile|So we make a FESTIVAL! On the same night! Food, music, lights! The biggest one EVER!`,
  { ch: { q: `Everybody looks at you. Why you?`, opts: [
    { t: `Stand on a chair. "Let's give them the best night of their lives!"`, fx: { street: 12, dig: 4 }, then: [`The chair breaks. But the speech was good.`, { on: ['imani', 'safiya'] }, `imani.smile|I'm in.`, `safiya.love|I'm SO in! I'm going to build something ILLEGAL!`] },
    { t: `"First, let's find out why they want our street so badly."`, fx: { street: 8, reiji: 4 }, then: [`genzo.smile|Hm. Think first, then shout. You're growing up, boy.`] },
  ] } },
  byPath({ uni: [{ go: 'c7_uni' }], work: [{ go: 'c7_work' }], manga: [{ go: 'c7_manga' }], host: [{ go: 'c7_host' }] }),
  { bg: 'bridge', on: ['reiji'] },
  `That night, you see somebody sitting alone under the train bridge. Expensive suit. He's secretly eating a cheap pudding from the convenience store.`,
  `reiji.shock|...You didn't see this.`,
  { ch: { q: `It's Reiji! There's pudding on his chin.`, opts: [
    { t: `Sit down next to him. Eat pudding together.`, fx: { reiji: 14 }, set: 'pudding', then: [`Two boys, two puddings. Nobody talks for a while.`, `reiji.neutral|My father chooses everything for me. My school. My job. Even my glasses. My eyes are perfect. I don't need glasses.`, `reiji.sad|When I was seven, my nanny used to bring me to that bathhouse. Boss Daigo carried me on his shoulders. That was the happiest day of my life.`] },
    { t: `"You're knocking down my home."`, fx: { reiji: 3, dig: 3 }, then: [`reiji.sad|I know. Sixty-three people live there.`, `reiji.neutral|I counted two times. I was hoping I was wrong.`] },
    { t: `Take a photo of him. Use it against him.`, fx: { reiji: -10, street: 3 }, set: 'pudding_photo', then: [`reiji.neutral|...I see. My father would do that too.`, `He walks away and leaves his pudding there. You won. So why do you feel bad?`] },
  ] } },
  { evening: true },
  { go: 'c8' },
];
STORY.c7_uni = [
  { bg: 'campus' },
  `Your professor gives back your report about Sunny Street. Top marks! Then you turn to page nine.`, `Your maps. Your interviews with the grandmothers. And on every page, a stamp from Reiji's father's company.`,
  `They're using YOUR homework to knock down the street!`,
  { ch: { q: `The professor wants you to sign, so they can publish it.`, timer: 10, timeout: 2, opts: [
    { t: `Don't sign. "Those grandmothers trusted me."`, fx: { path: 6, street: 10, dig: 5 }, then: [`The professor looks at you for a long time. Then he puts his pen away.`, `"Then write a better report," he says. "One that wins."`] },
    { t: `Sign, but add one more chapter: why we must save this street.`, fx: { path: 12, street: 6 }, then: [`You write forty pages in one night. For the first time, homework makes you angry.`] },
    { t: `Just sign. It's only homework.`, fx: { path: 6, street: -8, dig: -5 }, then: [`You sign it. It doesn't feel good.`] },
  ] } },
];
STORY.c7_work = [
  { bg: 'sento', on: ['daigo'] },
  `You're looking for a light bulb in the office. You find eleven letters from the bank. All of them say: PAY NOW.`,
  `Sunny Bath has been losing money for three years. Boss Daigo sold his sumo trophies to pay your salary.`,
  { ch: { q: `You turn around. He's standing at the door.`, timer: 10, timeout: 2, opts: [
    { t: `"Boss, why didn't you tell me?"`, fx: { daigo: 12, path: 5 }, then: [`daigo.sad|...You were happy. You sing. When you clean.`, `daigo.sad|...It's nice. When somebody sings.`, `You hug him. It's like hugging a big warm wall. The wall is crying.`] },
    { t: `"Let's fix this! Open late, live music, special drinks. We start tonight!"`, fx: { path: 14, daigo: 6, street: 6 }, then: [`By August, people are lining up outside. Somebody online calls it "the coolest bathhouse in Tokyo". Boss Daigo is so shocked that he has to lie down.`] },
    { t: `Act like you didn't see anything.`, fx: { path: -2, daigo: -4 }, then: [`You put the letters back. He knows. You know that he knows. Both of you scrub the floor very hard that day.`] },
  ] } },
];
STORY.c7_manga = [
  { bg: 'desk', on: ['kuroda'] },
  `You drew a new comic. "The Four Goddesses of Sunny Street." A shy violinist.`, `An engineer who hates losing. A tattoo artist who always runs away. A deaf dancer who sees everything.`,
  `Ms. Kuroda reads it. She takes off her glasses. She reads it again.`,
  `kuroda.shock|These women feel real. I love them. I'm scared of them.`,
  `kuroda.smirk|I'll print it in September. They know that they're in your comic, right?`,
  { ch: { q: `They don't know.`, timer: 10, timeout: 2, opts: [
    { t: `"Give me one day. I have to ask them first."`, fx: { path: 8, kaede: 6, safiya: 6, imani: 6, natsumi: 6, dig: -3 }, set: 'asked_manga', then: [`You ask all four of them. It's the scariest day of your life.`, `Kaede wants more swearing. Safiya wants to win more. Imani wants nicer boots. Natsumi fixes all the hands, because you drew the signs wrong.`, `The new pages are twice as good.`] },
    { t: `Change their names and their hair.`, fx: { path: 8 }, then: [`You change the names and the hair. Everybody still knows in four seconds. At least you tried.`] },
    { t: `"...Yes. Of course they know." (Lie)`, fx: { path: 14, dig: -6 }, set: 'secret_manga', then: [`kuroda.neutral|Good.`, `She looks at you like she can smell the lie.`] },
  ] } },
];
STORY.c7_host = [
  { bg: 'club', on: ['romeo'] },
  `Romeo is sitting in the back room with the lights off. He has a letter in his hand. It's from Reiji's father's company.`,
  `romeo.sad|They own this building too, kid. All this time I was paying rent to a shark.`,
  `romeo.neutral|They said I can keep my club. But my best host must give them names. The people on Sunny Street who might agree to sell their house.`,
  `romeo.neutral|My best host is you, by the way. Congratulations. I wanted to buy a cake.`,
  { ch: { q: `The plastic lamp makes a buzzing sound. What do you say?`, timer: 10, timeout: 2, opts: [
    { t: `"No. And you don't want me to do it."`, fx: { path: 6, romeo: 12, dig: 6, street: 5 }, then: [`He laughs. Then his voice breaks.`, `romeo.sad|That's my rejection number 1,205. The first one that makes me proud.`] },
    { t: `"Give them names. FAKE names."`, fx: { path: 12, romeo: 8, street: 6 }, then: [`You write down one name: "Mr. Meow". He's the cat. The company sends the cat eleven letters and a basket of fruit.`] },
    { t: `"...How many names do they want?"`, fx: { path: 8, street: -10, dig: -8 }, set: 'gave_names', then: [`You give them two names. Only two. You tell yourself that's not a lot. But it's two families.`] },
  ] } },
];

STORY.c8 = [
  { title: 8, sub: 'Fireworks', era: 'year', bg: 'streetn', look: 'yukata' },
  `Story so far: everybody is planning a big festival to save the street.`, `August. Tonight is the summer fireworks night. One whole hour of fireworks, and a million people sitting by the river.`, `Everybody wears a yukata, a thin cotton kimono for summer. You're wearing yours inside out.`,
  { on: ['romeo'] },
  `romeo.neutral|Listen, kid. In Japan, who you watch the fireworks with means something. It means you like that person. So choose with your heart.`,
  { ch: { q: `Who will you watch the fireworks with?`, big: true, optsFn: s => [
    ...LOVES.filter(id => s.flags['fl_' + id] && s.stats[id] >= 18).sort((a, b) => s.stats[b] - s.stats[a]).map(id => ({ t: `${CASTINFO[id].name}.`, fx: { [id]: 6 }, fn: st => { st.main = id; } })),
    { t: `Nobody. I'll go with Tetsu.`, fx: { tetsu: 8 }, fn: st => { st.main = null; } },
  ] } },
  { bg: 'river', on: ['tetsu'] },
  `You find Tetsu by the river. He's holding two candy apples. He's sweating a lot.`,
  `tetsu.blush|Bro. I need to tell you something. Don't be angry.`,
  `He moves to one side. Behind him is a policewoman. She's very small. She's holding his hand.`,
  `tetsu.blush|This is Minami. She caught me in February, because my cart had no licence. Then she came back to buy noodles. Then she came back again. And again.`,
  `you|FEBRUARY?! We made the bet in JANUARY!`,
  `tetsu.sad|I didn't know how to tell you! You were so lonely! I didn't want to be happy in front of you!`,
  { ch: { q: `Your best friend was hiding a girlfriend for six months.`, opts: [
    { t: `Hug him. "You idiot. I'm so happy for you!"`, fx: { tetsu: 14, dig: 5 }, then: [`He cries. Minami cries. You cry. A small kid walks past and gives you a tissue.`] },
    { t: `"So who's wearing the radish now, huh?"`, fx: { tetsu: 8 }, then: [`tetsu.shock|Wait, I'm not single at Christmas! That means I already WON!`, `Minami is writing something in her police book. You're a bit scared.`] },
    { t: `Take his candy apple and walk away without a word.`, fx: { tetsu: 5, dig: 2 }, then: [`You walk ten steps. Then you come back, and give him half. That's what friends do.`] },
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
    `${A}, in a summer kimono, under the lights. She's so pretty that you forget your own name. Then you hear another girl call it.`,
    { on: [s.main, s.rival], sfx: 'sting', shake: true },
    `${s.rival}.smile|{name}! There you are! You told me you'd...`,
    `${s.rival}.shock|...Oh.`,
    `${s.main}.angry|"Oh"? What do you mean, "oh"?`,
    `A big firework explodes. It's shaped like a heart. Very bad timing.`,
    { tension: true },
    { ch: { q: `You asked out two girls, and now they're both here. Say something! ANYTHING!`, timer: 9, timeout: 3, opts: [
      { t: `Tell the truth. "I'm sorry, ${B}. I should have told you. I like ${A}."`, fx: { [s.main]: 12, [s.rival]: -18, dig: -3 }, fn: st => { delete st.flags['fl_' + st.rival]; }, then: [`${s.rival}.sad|...Okay. At least you said it to my face.`, `She gives you her candy apple, and walks away. She isn't angry. That's worse.`, { on: [s.main] }, `${s.main}.neutral|That was horrible. ...But you did the right thing.`] },
      { t: `Tell the truth. "I'm sorry, ${A}. I like ${B}."`, fx: { [s.rival]: 14, [s.main]: -20, dig: -4 }, fn: st => { const m = st.main; delete st.flags['fl_' + m]; st.main = st.rival; st.rival = m; }, then: [`${s.main}.sad|...You invited me here to tell me THAT?`, `She walks into the crowd. She doesn't look back.`, { on: [s.rival] }, `${s.rival}.neutral|...I don't know if I should be happy right now.`] },
      { t: `"Oh, her? She's my cousin." (Lie)`, fx: { dig: -10 }, set: 'two_timer', then: [`${s.rival}.neutral|...Your cousin.`, `${s.main}.neutral|...His cousin.`, `They look at each other. They look at you. They decide to believe you. For now. This will explode one day.`, { on: [s.main] }] },
      { t: `Jump into the river.`, fx: { dig: -18, [s.main]: 4, [s.rival]: 2 }, set: 'two_timer', then: [{ splash: true }, `SPLASH. By the time somebody pulls you out, both girls are laughing too hard to be angry. For now.`, { on: [s.main] }] },
    ] } },
    { tension: false },
  ]; } },
];
STORY.fw_kaede = [
  { bg: 'river', on: ['kaede'] },
  `A million people is too much for Kaede. You find a small space behind a drinks machine. Just enough for two.`,
  `kaede.blush|I like it when it's this loud. Nobody can hear me.`,
  `A big gold firework goes off. She says something, but you can't hear it.`,
  { ch: { q: `Her face is very, very red. What did she say?`, opts: [
    { t: `"Say it again. When it's quiet."`, fx: { kaede: 12 }, then: [`The last firework ends. A million people go silent. And in that silence, she says it out loud:`, `kaede.blush|I SAID I LIKE YOU.`, `Forty people turn around and look. This time, she doesn't hide.`, { sfx: 'heart' }] },
    { t: `Kiss her.`, fx: { kaede: 14 }, set: 'kiss_kaede', then: [`She makes the kettle sound.`, { kiss: 'kaede' }, `Then she grabs your shirt and kisses you back. She's been wanting to do that for four months.`, { sfx: 'firework' }, { sfx: 'heart' }, { text: 'kaede', msgs: [`I'M STANDING NEXT TO YOU BUT I CAN'T TALK SO I'M TYPING`, `again`] }] },
  ] } },
];
STORY.fw_safiya = [
  { bg: 'river', on: ['safiya'] },
  `You two sit one metre apart by the river. Faiz is watching on video call. This time he brought his mum, two aunts and a neighbour. They have snacks.`,
  `safiya.smile|Back home, we watch fireworks from the ferry. It smells like diesel and fried bananas. I miss it.`,
  { ch: { q: `There's one metre between you, and no touching. What do you do?`, opts: [
    { t: `Hold out the end of your sleeve to her.`, fx: { safiya: 14 }, then: [`She looks at your sleeve. She looks at the phone. Slowly, the phone turns away to face the river. You hear one of the aunts say, "GIVE THEM SOME PRIVACY, FAIZ!"`, { near: 'safiya' }, `Safiya holds the very end of your sleeve, with two fingers.`, `safiya.blush|...This is the naughtiest thing I've ever done.`, `You watch the whole show like that. Only a sleeve. But your heart is so loud.`, { sfx: 'heart' }] },
    { t: `"Will you take me there one day? To your home?"`, fx: { safiya: 12 }, then: [`safiya.shock|...You know what it means, right? If I bring a boy home?`, `you|It means your whole family will check me.`, `safiya.love|ALL of them! Even Auntie Zaharah! And she's not even my real aunt!`, { sfx: 'heart' }] },
  ] } },
];
STORY.fw_imani = [
  { bg: 'river', on: ['imani'] },
  `Imani found a rooftop. The lock is broken. Don't ask how. She has two beers, and no shoes.`,
  `imani.smile|Best seat in Tokyo. If anybody asks, we're here to fix the TV antenna.`,
  `Red light, blue light. The flowers on her shoulders look like they're moving.`,
  { ch: { q: `She saw you looking. She turns around, so you can look properly.`, opts: [
    { t: `"Which one hurt the most?"`, fx: { imani: 12 }, then: [`imani.neutral|...Nobody ever asks me that. They only ask how much it cost.`, `She points at a small one, near her neck. It's a key.`, `imani.neutral|The key to my old home in London. I got this the day I left. Sometimes I want to cover it up. I never do.`, `You touch it softly, with one finger. She closes her eyes.`, { sfx: 'heart' }] },
    { t: `Kiss her before you get scared.`, fx: { imani: 14 }, set: 'kiss_imani', then: [{ kiss: 'imani' }, `She lets you kiss her for one second. Then she kisses you back, much better.`, { sfx: 'firework' }, { sfx: 'heart' }, `When you open your eyes, the fireworks are finished. They finished ten minutes ago.`, `imani.smirk|That's one cherry paid back. You still owe me more.`] },
  ] } },
];
STORY.fw_natsumi = [
  { bg: 'river', on: ['natsumi'] },
  `Natsumi pulls you right to the front, where it's the loudest. She takes your hand, and puts it just below her neck.`,
  `natsumi.love|Wait for it!`,
  { sfx: 'firework', shake: true },
  `BOOM. You can feel the sound inside her bones.`,
  `natsumi.smile|That's how I hear fireworks. Good, right?`,
  { ch: { q: `Her heart is beating faster than the fireworks.`, opts: [
    { t: `Sign: "I like you." Get it right!`, fx: { natsumi: 14 }, then: [`You get it wrong.`, `natsumi.laugh|You LEMON me?`, `natsumi.blush|...I lemon you too, idiot.`, { sfx: 'heart' }] },
    { t: `Kiss her at the biggest boom.`, fx: { natsumi: 14 }, set: 'kiss_natsumi', then: [`You count. Three. Two. One.`, { kiss: 'natsumi' }, { sfx: 'firework', shake: true }, { sfx: 'heart' }, `BOOM. You don't know which part was the firework, and which part was the kiss.`, `natsumi.love|AGAIN! For science!`] },
  ] } },
];
STORY.fw_none = [
  { bg: 'river', on: ['tetsu'] },
  `So you watch the fireworks with your best friend and his girlfriend. You're the third wheel. You're holding everybody's bags.`,
  `tetsu.neutral|You okay, bro?`,
  { ch: { q: `The sky is so beautiful tonight.`, opts: [
    { t: `"Yeah. You know what? I'm okay."`, fx: { dig: 10, tetsu: 6 }, then: [`This year you came out to look for one person. But when you turn around, half the street is here. And they saved you a seat.`] },
    { t: `"Pass me the squid."`, fx: { dig: 4, tetsu: 4 }, then: [`He passes you the grilled squid. He holds your shoulder for a while. Good squid. Good friend.`] },
  ] } },
];

STORY.c9 = [
  { title: 9, sub: 'Her Secret', era: 'year', bg: 'shrine', look: '' },
  `Story so far: ten weeks left until Christmas Eve, and ten weeks until they knock down the street.`, `October. The leaves turn red. And tonight, a secret comes out.`,
  { gen: s => s.flags.secret_manga ? [{ go: 'manga_blow' }] : [] },
  byLove({ kaede: [{ go: 'c9_kaede' }], safiya: [{ go: 'c9_safiya' }], imani: [{ go: 'c9_imani' }], natsumi: [{ go: 'c9_natsumi' }], none: [{ go: 'c9_none' }] }),
  { evening: true },
  { go: 'c10' },
];
STORY.manga_blow = [
  { on: ['imani', 'kaede'], sfx: 'sting' },
  `Your comic is out. Imani throws the magazine on the table. All four girls are here. Nobody is smiling.`,
  `imani.angry|Page twelve. "She always packs her suitcase, because she's scared that somebody will love her." Who is that, {name}?! WHO?!`,
  `kaede.sad|...You drew my video. You drew the worst day of my life.`,
  { on: ['safiya', 'natsumi'] },
  `natsumi.angry|We told YOU those things. We didn't tell the whole of Japan!`,
  { ch: { q: `They trusted you. And you never asked them. What do you say?`, timer: 12, timeout: 2, opts: [
    { t: `"I was wrong. No excuse. I'll stop the comic tonight."`, fx: { kaede: -4, safiya: -4, imani: -4, natsumi: -4, path: -10, dig: 5 }, then: [`You call Ms. Kuroda in front of them, and cancel it. Your voice is shaking.`, `safiya.neutral|...But that was your dream. You just...`, `natsumi.neutral|Good. NOW you can ask us properly.`, `They let you wait for one week. Then they say yes, you can draw them. But they have rules. So many rules.`] },
    { t: `"But it's the best thing I ever made!"`, fx: { kaede: -14, safiya: -12, imani: -14, natsumi: -12, path: 6, dig: -6 }, then: [`imani.neutral|Yeah. It really is. That's why it hurts.`, `They leave the magazine on the table, and walk out quietly. You wish they would shout at you.`] },
    { t: `Say nothing.`, fx: { kaede: -12, safiya: -12, imani: -12, natsumi: -12, dig: -10 }, then: [`You say nothing. They say nothing. It's a very long night.`] },
  ] } },
];
STORY.c9_kaede = [
  { on: ['kaede'] },
  `kaede.shock|I got a letter. A famous orchestra wants me to try out for them. Somebody sent them a recording of me.`,
  { ch: { q: `She's staring at you.`, opts: [
    { t: `"It wasn't me! I swear!"`, fx: { kaede: 4 }, then: [`It really wasn't you. You both turn around slowly. Two small boys are hiding behind the bridge with a tablet.`, `"No comment," says Kota.`, ] },
    { t: `"You should try. You're good enough."`, fx: { kaede: 2 }, then: [`kaede.angry|You should go and fall in a HOLE!`, `She shouted that out loud. In public. Both of you are very impressed.`] },
  ] } },
  { bg: 'concert', on: ['kaede'], tension: true },
  { cue: ['violin', 'kaede'], shot: 'low' }, `The big day. A huge hall. Two thousand empty seats, and six judges. She walks out. She lifts her violin.`,
  `Then one judge whispers, too loudly: "Wait, isn't that the girl from the video?"`,
  { sfx: 'heartbeat' },
  `She stops. Ten seconds. Twenty seconds. She can't move. It's happening again.`,
  { ch: { q: `You're standing at the side of the stage, next to the light switches. Do something!`, timer: 10, timeout: 2, opts: [
    { t: `Turn off all the lights!`, fx: { kaede: 22 }, set: 'kaede_played', then: [{ dark: true, sfx: 'door' }, `Everything goes black. Somebody shouts. And then...`, `One note. Low and warm. It's YOUR note. The one she hummed for you in the dark, back in June.`, { cue: ['violin', 'kaede'], shot: 'xclose' }, `Then she plays the whole song. It's perfect. The lights come back on. She's still playing, and her eyes are open.`, { dark: false, sfx: 'applause' }, `kaede.love|I DIDN'T STOP! DID YOU HEAR? I DIDN'T BLOODY STOP!`, `She shouted that into the microphone. The judges are smiling.`] },
    { t: `Walk onto the stage. Sit down, and face the wall.`, fx: { kaede: 20, dig: -5 }, set: 'kaede_played', then: [`You walk out in front of six judges. You sit on the floor with your back to her. Just like the first night.`, `"Young man," says one judge. "What are you doing?"`, `you|I'm the bridge.`, `Behind you, somebody laughs a little. Then, very softly, she starts to play.`, { sfx: 'applause' }, `kaede.blush|...You idiot. My idiot.`] },
    { t: `Shout: "YOU CAN DO IT!"`, fx: { kaede: -8, dig: -6 }, then: [`Everybody looks at you. Then everybody looks at her. She goes pale.`, `kaede.sad|...Please don't look at me. Nobody look at me. Please.`, `She runs away. You find her under the bridge at midnight. She lets you sit there. But she doesn't want to talk.`] },
  ] } },
  { tension: false },
  W(s => s.flags.kaede_played, [{ bg: 'bridge', on: ['kaede'] }, `kaede.neutral|They want me. I start in January. It's a real orchestra. A real job.`, `kaede.blush|I'll have to play in front of people every night. After that... will you still come here with me? To the bridge?`, `you|Every night. I'll stand at my wall.`, { sfx: 'heart' }]),
];
STORY.c9_safiya = [
  { on: ['safiya'] },
  `safiya.shock|Okay. Don't panic. Are you panicking? I'M panicking. My dad's here.`,
  `you|Here in Japan?`,
  `safiya.dead|Here behind you.`,
  { bg: 'street', on: ['safiya'], tension: true },
  `Mr. Rahman, her father. He used to be an engineer on big ships. He shakes your hand so hard that it makes a sound. Faiz came too. He brought the phone stand, out of habit.`,
  `He flew seven hours from Malaysia to ask you one question. He asks it at dinner, in front of the whole street.`,
  `"What are your plans with my daughter?"`,
  { ch: { q: `Everybody stops eating. How do you answer?`, timer: 12, timeout: 3, opts: [
    { t: `"Sir, I want to lose to her at everything, for the rest of my life."`, fx: { safiya: 22, dig: 6 }, set: 'dad_ok', then: [`Silence. Somebody drops a spoon.`, `Then his moustache starts to shake. He's laughing! No sound, just like Safiya when she tries not to laugh.`, `"This one can stay," he tells Faiz. "Did you record that?"`] },
    { t: `"I don't know everything about your religion yet, sir. But I'm reading. I have some questions."`, fx: { safiya: 24 }, set: 'dad_ok', then: [`You take out your notebook. It's full of notes. He turns the pages very slowly.`, `"This is a good question," he says. "This is a very good question. This one is about chicken."`, { sfx: 'heart' }, `safiya.sad|You never told me you were doing that.`, `you|If I told you, you'd turn it into a competition.`] },
    { t: `"Sir, please have some fried chicken. It's halal. I checked four times."`, fx: { safiya: 14 }, set: 'dad_ok', then: [`He eats one piece. Then he eats eleven pieces. He doesn't say yes. But he asks for the recipe. Faiz says that in their family, it's the same thing.`] },
    { t: `Hide under the table.`, fx: { safiya: -10, dig: -14 }, then: [`He lifts the tablecloth and looks at you. You're holding somebody's leg. It's his leg.`, `safiya.sad|...Four minutes and ten seconds. I really thought you'd make it to five.`] },
  ] } },
  { tension: false, bg: 'workshop', on: ['safiya'] },
  `Later, in her workshop. The robot is charging in the corner.`,
  `safiya.neutral|My dad wants me to come home to Malaysia, and run his company.`,
  `safiya.neutral|And one more thing. Don't change yourself just to keep me. If you change, you must really mean it, from your own heart. If you don't, I'll know.`,
  { ch: { q: `She means every word. What do you say?`, opts: [
    { t: `"Then I'll take my time, and I'll be sincere. And about the job, you decide. It's your life."`, fx: { safiya: 14 }, then: [`safiya.sad|Everybody tells me what to do. Everybody. You're the first person who didn't.`, `She pulls her goggles down. She's crying inside them.`, { sfx: 'heart' }] },
    { t: `"Please don't go."`, fx: { safiya: 6 }, then: [`safiya.blush|...I didn't say I'm going. I said he ASKED.`, `She holds the end of your sleeve for a long time.`] },
  ] } },
];
STORY.c9_imani = [
  { bg: 'studio', on: ['imani'] },
  `The lights are off at Imani's tattoo shop. The walls are empty. The suitcase isn't by the door any more. It's in her hand.`,
  `imani.neutral|Hey, rookie. I was going to leave you a note.`,
  { sfx: 'sting' },
  `imani.neutral|They're knocking this place down anyway. And it's been two years. That's my rule. It was fun. Don't make it sad.`,
  { ch: { q: `She won't look at you.`, timer: 12, timeout: 2, opts: [
    { t: `"You still owe me a tattoo."`, fx: { imani: 10 }, then: [`imani.neutral|...What?`, `you|If you're leaving, then leave something with me.`, `She stands there. She's holding the suitcase very, very tightly.`, `imani.sad|...Sit down, then.`] },
    { t: `"You're not bored. You're scared."`, fx: { imani: 6 }, then: [`imani.angry|Scared of WHAT? Of THIS? You think I've never had...`, `imani.sad|...I've never had this. Okay? That's the problem. Sit down. Let me draw something. I can't think when I'm not drawing.`] },
    { t: `"Okay. Take care of yourself."`, fx: { imani: -10 }, then: [`imani.sad|...Right. Yeah. I knew you'd say that.`, `She goes to the train station. Forty minutes later, you run there too. You're only wearing one shoe.`, { bg: 'station', on: ['imani'], fx: { imani: 10, dig: -5 } }, `imani.laugh|Where's your SHOE?`, `She's crying, sitting on her suitcase. She let three trains go without her. On purpose.`] },
  ] } },
  { bg: 'studio', on: ['imani'] },
  `She gives you a tattoo on the inside of your wrist. It hurts less than you thought. She keeps her head down, so you can't see her face.`,
  `imani.neutral|I always leave before people leave me. It works. Nobody has ever dumped me.`,
  `imani.sad|But nobody has ever really been mine, either.`,
  { ch: { q: `She wipes your wrist. The tattoo is tiny. It's a door. A little bit open.`, opts: [
    { t: `"I'm not asking you to stay. I'm asking if I can help you unpack."`, fx: { imani: 20 }, set: 'imani_unpack', then: [`imani.shock|...`, `The suitcase falls over and opens. It's full of banana drawings. YOUR banana drawings. She kept every single one.`, `imani.blush|...Don't look at that!`, { sfx: 'heart' }] },
    { t: `Kiss the ink on her fingers.`, coin: 4, fx: { imani: 24 }, set: 'imani_unpack', then: [`One finger. Then the next. On the third one, she stops breathing.`, `imani.blush|That's... that's so dirty. That's ink.`, `imani.smirk|Lock the door.`, `You lock the door. The lights go off.`, { sfx: 'heart' }, `The next morning, the suitcase is empty. Your shirt is hanging on the lamp. There's a lollipop on the pillow, and a note: PAID IN FULL.`] },
    { t: `"At least come back and visit."`, fx: { imani: -4 }, then: [`imani.neutral|Yeah. Sure.`, `She takes her needles out of the suitcase. But not her clothes. It's not a yes. It's not a no.`] },
  ] } },
];
STORY.c9_natsumi = [
  { bg: 'dance', on: ['natsumi'] },
  `You're looking for a towel in Natsumi's bag. You find a letter. A dance company in Berlin, Germany wants her. For two years. The letter came in July.`,
  `She saw your face in the mirror. Of course she did.`,
  `natsumi.neutral|...You read it.`,
  { ch: { q: `She knew for three months, and never told you.`, timer: 12, timeout: 2, opts: [
    { t: `Sign it with your hands: "Why didn't you tell me?"`, fx: { natsumi: 10 }, then: [`natsumi.sad|Because you'd say, "Go! Good for you!" You'd be so nice about it. And then I'd have to be brave.`, `natsumi.angry|I'm ALWAYS brave! I'm so TIRED of being brave!`] },
    { t: `"Were you ever going to tell me?"`, fx: { natsumi: 2 }, then: [`natsumi.angry|I was waiting for a good time! There's NO good time! You're ALWAYS smiling at me!`] },
    { t: `Look away. "Never mind. It's not important."`, fx: { natsumi: -20 }, set: 'never_mind', then: [{ sfx: 'crash', shake: true }, `Those are the exact words she told you never to say.`, `Her hands drop. She doesn't sign anything. For the first time, she has nothing to say to you.`] },
  ] } },
  `You two have a big fight, in sign language. There's no sound at all. It's the loudest fight of your life.`,
  `Her hands are too fast. You're crying. You try to sign "I'll miss you", but you get it wrong.`,
  `natsumi.shock|You'll... you'll HAUNT me? Like a ghost?`,
  { ch: { q: `She's staring at your hands.`, opts: [
    { t: `"...Yes. That too."`, fx: { natsumi: 16 }, set: 'nat_true', then: [`She laughs. She doesn't want to, but she can't stop.`, `natsumi.laugh|You'll be my GHOST! In GERMANY!`, `You both end up on the floor, laughing and crying together. She puts her head on your chest, so she can feel you laugh.`, `natsumi.blush|Okay. Now say it properly. I'll wait.`, `You try again, slowly. She waits until you get it right.`, { sfx: 'heart' }] },
    { t: `Stamp on the floor. The beat of your first dance together.`, fx: { natsumi: 18, dig: -4 }, set: 'nat_true', then: [`You stamp like an angry horse. She feels it through the floor. Her lips start to shake.`, `She stamps back. One, two. You don't know what it means. But it's not goodbye.`, { sfx: 'heart' }] },
    { t: `"Go to Berlin. I'll be fine."`, fx: { natsumi: -4 }, then: [`natsumi.neutral|See? So "nice".`, `She takes her bag. She squeezes your hand one time, and walks out.`] },
  ] } },
];
STORY.c9_none = [
  { on: ['genzo'] },
  `You're sitting alone on the temple steps with a can of coffee. After a while you notice that the old man is sitting right next to you. How long has he been there?`,
  `genzo.neutral|No girl.`,
  `you|No girl.`,
  `genzo.neutral|When I was twenty, I looked for a wife for one year. I looked everywhere. Found nobody.`,
  `genzo.smile|Then I stopped looking. One day I helped a lady carry some flower pots. I carried her flower pots for forty-one years.`,
  { ch: { q: `A leaf falls on his head. He doesn't notice.`, opts: [
    { t: `"So I should stop looking?"`, fx: { genzo: 8, dig: 8 }, then: [`genzo.neutral|No. You should help somebody carry something.`, `He gives you his broom. You sweep the whole hill. When you're done, you feel better than you've felt all year.`] },
    { t: `"What was she like?"`, fx: { genzo: 12 }, then: [`genzo.smile|Loud.`, `He's quiet for a long time. Then he laughs by himself, at something that happened fifty years ago.`] },
  ] } },
  { on: ['tetsu', 'romeo'], bg: 'yatai' },
  `When you get home, the guys are waiting with a cake. It says SORRY ABOUT WOMEN.`,
  `romeo.love|You can't lose if the game isn't finished! Cheers, brothers!`,
];

STORY.c10 = [
  { title: 10, sub: 'The Offer', era: 'year', bg: 'street' },
  `Story so far: the vote is next month. If enough people vote yes, Sunny Street is saved.`, `November. There are festival posters on every wall. Safiya built a cannon that shoots crackers. Nobody asked her to.`,
  { on: ['reiji'] },
  `reiji.neutral|{name}. My father wants to see you.`,
  { bg: 'tower', on: ['reiji'], tension: true },
  `His father's office. Forty-fourth floor. From up here, Sunny Street looks as small as a stamp.`,
  `Reiji's father doesn't even turn around. "Everybody has a dream, boy," he says. "I know yours."`,
  byPath({
    uni: [`He gives you a file. A free scholarship to London, and a good job after that. "Just tell everybody your report about the street was wrong."`],
    work: [`He gives you a cheque. So much money that you count the zeros twice. A brand new bathhouse, with your name on it. "Just make the fat man sign."`],
    manga: [`He gives you a contract. Your own comic in full colour. Even an anime! His company owns the publisher. "Just don't come to the festival. That's all."`],
    host: [`He gives you some keys. The biggest club in Tokyo. It's yours, with a real crystal lamp. "Just keep your friends busy on the night of the vote."`],
  }),
  `Reiji is standing next to you. He's looking at the floor.`,
  { ch: { q: `This is everything you ever wanted. It's right there on the table. Do you take it?`, timer: 14, timeout: 2, big: true, opts: [
    { t: `"No, thank you. I live on Sunny Street."`, fx: { street: 15, dig: 12, reiji: 10, genzo: 5 }, set: 'refused', then: [`Best line of your life. Then you turn around, and walk straight into a glass door.`, { sfx: 'thwack' }, `reiji.smile|...You have to pull it.`] },
    { t: `Take it. Then secretly use his money for the festival!`, req: s => s.stats.path >= 45, fx: { street: 10, path: 8, reiji: 4 }, set: 'double', then: [`you|Thank you, sir. I'll use this very, very well.`, `In the lift, Reiji looks at you.`, `reiji.smirk|You're going to do something bad with that money, right?`, `you|Lots of crackers.`] },
    { t: `Take it. You're tired of being poor.`, fx: { path: 20, street: -12, dig: -6, reiji: -8 }, set: 'took_offer', then: [`You sign. The pen is very heavy.`, `reiji.sad|...I see. I thought you... no. Forget it.`] },
  ] } },
  { tension: false, bg: 'streetn', on: ['riku'] },
  `When you get back, Riku is running towards you. He isn't smiling. You've never seen Riku not smiling.`,
  { sfx: 'sting' },
  `riku.sad|It's Grandpa Genzo! He won't wake up!`,
  { bg: 'hospital', on: ['tetsu', 'daigo'] },
  `The hospital. The whole street is waiting outside his room. Boss Daigo is so worried that his chair is shaking. Two chairs, actually.`,
  `The doctor comes out. She looks at everybody. She takes a deep breath.`,
  `"He's asleep," she says.`,
  `tetsu.sad|...You mean... he's...`,
  `"I mean he's SLEEPING. He's eighty-two and he's taking a NAP. We put him in the MRI. He SNORED the whole time. Please go home."`,
  { sfx: 'laugh' },
  { on: ['genzo'] },
  `You stay with him. At three in the morning, he opens one eye.`,
  `genzo.smile|Good mattress.`,
  `His wallet is open on the bed. There's an old photo inside. A woman holding flowers, shouting at the camera. Next to the photo there are two buttons. One of them is yours.`,
  `genzo.neutral|My wife, Hana. She had the flower shop. In 1962 she took my button. She said, "Don't be happy. My coat needs one."`,
  `genzo.neutral|She passed away eleven years ago. But the street is still here. So when I sweep in the morning, I feel like she's still inside the shop. I just can't see her from outside.`,
  { ch: { q: `You hold his hand. It's as light as paper.`, opts: [
    { t: `"Nobody will knock down that street. I promise."`, fx: { street: 12, genzo: 14 }, then: [`genzo.smile|...No. I don't think they will.`, `genzo.neutral|Now go away. You're breathing on my jelly.`] },
    { t: `Hold his hand until he falls asleep again.`, fx: { genzo: 16, dig: 6, street: 6 }, then: [`It takes four seconds. He's a champion.`] },
  ] } },
  { evening: true },
  { go: 'c11' },
];

const has = (s, id, n) => (s.stats[id] || 0) >= n;
STORY.c11 = [
  { title: 11, sub: 'Save Sunny Street', era: 'year', bg: 'festival', look: 'winter' },
  `Tonight is the night. Twenty-third of December. Very cold. The whole street is full of lights, food and music. It's the biggest festival you've ever seen.`,
  `At nine o'clock, everybody votes. If we lose, they knock down the street tomorrow morning.`,
  { fn: s => { s.stats.crowd = Math.round(Math.max(8, Math.min(40, 6 + s.stats.street * 0.4))); s.duel = true; s.acts = []; } },
  { on: ['kota', 'riku'], tension: true },
  `kota.neutral|This bar shows how many people like us. We need seventy-five to win. Now it's... not seventy-five.`,
  W(s => s.flags.took_offer, [
    { on: ['tetsu'] },
    `tetsu.sad|Bro. Riku told me something. You took money from Reiji's father. Is it true?`,
    `Everybody stops and looks at you.`,
    { ch: { q: `The contract is inside your jacket. What do you do?`, timer: 10, timeout: 1, opts: [
      { t: `Tear it up in front of everybody!`, fx: { crowd: 10, path: -22, dig: 5, tetsu: 8, reiji: 8 }, fn: s => { s.flags.took_offer = false; s.flags.tore = true; }, then: [`It's very expensive paper. It won't tear. You have to use your teeth.`, `tetsu.love|THERE he is! THAT'S my idiot!`] },
      { t: `"I'm sorry. It's my whole future."`, fx: { crowd: -14, tetsu: -14, kaede: -14, safiya: -14, imani: -14, natsumi: -14, dig: -8 }, then: [`Nobody shouts at you. Tetsu just nods, and goes back to his noodles. That hurts more.`] },
    ] } },
  ]),
  { on: [] },
  `Then the big screen at the end of the street turns on. It's Reiji's father. His face is as big as a house.`,
  `"Good evening," says the giant face. "This street is old and dirty. I'll give you a shopping mall, a car park and fourteen coffee shops. Vote for me. Then go home. It's cold."`,
  `People look at each other. Some of them are nodding. Oh no.`,
  { ch: { q: `You're holding the microphone. Two thousand people are looking at you.`, timer: 12, timeout: 2, opts: [
    { t: `"Put up your hand if you ever felt lonely in this city."`, fx: { crowd: 14, dig: 4 }, then: [`Nobody moves. Then one hand goes up. Then ten. Then everybody.`, `you|Me too. My family moved away, and I stayed here alone. This street gave me a room, a job, friends, and a raccoon. Please don't turn it into a car park.`, { sfx: 'applause' }] },
    { t: `"That cat is our MAYOR! Show some RESPECT!"`, fx: { crowd: 11, dig: -2 }, then: [`The cat walks out at the perfect moment. He sits down. He looks at the giant face. He yawns.`, `The crowd goes crazy.`, { sfx: 'applause' }] },
    { t: `Drop the microphone, like a rapper.`, fx: { crowd: -5, dig: -8 }, then: [`It lands on your foot. Everybody hears you scream, through forty loudspeakers.`] },
  ] } },
  `Now it's showtime! You only have time for a few acts. You choose who goes on stage.`,
  { go: 'c11_act' }, { go: 'c11_act' },
  { gen: s => { const good = s.stats.path >= 50; return {
    uni: good ? [{ on: ['reiji'] }, `Then your professor walks up with your report. "This young man proved it," he tells everybody.`, `"This street makes MORE money if we keep it! I checked his maths. I was hoping to find a mistake!"`, { fx: { crowd: 14 } }] : [`You show your report on the big screen. By mistake, slide four is still "WHY AM I STILL SINGLE?" Everybody cheers.`, { fx: { crowd: 5 } }],
    work: good ? [{ on: ['daigo'] }, `Then you open the bathhouse doors. Free for everybody, all night! Hot steam rolls down the street. Two thousand cold people say "Ohhh".`, `daigo.sad|...It's full. Last time it was full, my father was alive.`, { fx: { crowd: 14 } }] : [`You open the bathhouse for free. The hot water lasts for twenty minutes. But it's a very good twenty minutes.`, { fx: { crowd: 5 } }],
    manga: good ? [{ on: ['kuroda'] }, `A bus arrives. Then nine more buses! Ms. Kuroda gets out. "Your readers," she says. "They love your comic, so they came to see the real street. Maybe I printed a map."`, { fx: { crowd: 14 } }] : [`You sell your comic from a small table. Eleven people buy it. One of them is crying. It's Tetsu.`, { fx: { crowd: 5 } }],
    host: good ? [{ on: ['romeo'] }, `A black car stops. Mrs. Tanaka gets out. Your guest from the club, every Thursday! She walks to the big screen, and shouts: "KENJI! TAKE YOUR ELBOWS OFF THE TABLE!"`, `The giant face turns white. "...Mother?"`, `romeo.shock|Your THURSDAY LADY is the big boss's MOTHER?!`, { fx: { crowd: 16 } }] : [`You and Romeo build a champagne tower. But with paper cups and hot chocolate. It's a bit crooked. People love it.`, { fx: { crowd: 5 } }],
  }[s.path]; } },
  { on: [], sfx: 'alarm', shake: true, flash: 'red' },
  `Ten minutes before the vote. Bright lights at the end of the street. Three bulldozers, and twelve big men in black suits. Reiji's father isn't waiting for tomorrow!`,
  { on: ['genzo'] },
  `genzo.neutral|Boy. Hold my tea.`,
  { ch: { q: `The old man walks towards the bulldozers. Alone. With only a broom.`, timer: 9, timeout: 0, opts: [
    { t: `Hold his tea.`, fx: { crowd: 16, genzo: 10 }, then: [`It's so fast that you can't see anything. You only hear it. WHACK. Twelve times.`, { sfx: 'thwack' }, { shake: true, sfx: 'crash' }, `Twelve men in black suits are lying by the road in a neat line. Nobody is hurt. They've been SWEPT.`, `genzo.smile|Rubbish day is Tuesday.`, { sfx: 'applause' }] },
    { t: `Run in with him, screaming!`, fx: { crowd: 13, dig: -3, genzo: 6, tetsu: 5 }, then: [`You run in screaming. Tetsu runs in screaming. Romeo runs in screaming too, but that's because of a bee.`, { on: ['daigo'] }, `Then Boss Daigo walks up to the first bulldozer. He bows to it. He puts two hands on it. He pushes.`, { shake: true, sfx: 'crash' }, `daigo.angry|...NO. ...SHOES. ...IN. ...MY. ...BATHHOUSE.`, `The bulldozer goes backwards for forty metres.`, { sfx: 'applause' }] },
  ] } },
  { on: ['reiji'] },
  `Then you see Reiji. He's standing in the middle of the road, with a paper in his hand. If he signs it, the street is gone.`,
  { go: 'c11_reiji' },
  { gen: s => {
    s.duel = false; const win = s.stats.crowd >= tune.winCrowd; s.saved = win;
    return [{ sfx: 'drumroll' }, `Nine o'clock. They're counting the votes. The whole street is holding hands.`,
      ...(win ? [
        { on: ['kota', 'riku'] }, `kota.shock|Four thousand, one hundred and twelve people voted. And the number who said YES is... four thousand and nine.`, `riku.love|WE WON! WE WON! WE WON! WE WON!`, { sfx: 'firework', flash: 'white' }, { sfx: 'applause' },
        `Safiya's cannon goes BOOM. It rains crackers on Sunny Street for eleven minutes.`, { on: ['daigo', 'genzo'] }, `Boss Daigo hugs ten people at the same time. The old man starts to sweep up the crackers. He's humming a song.`,
      ] : [
        { on: ['kota', 'riku'] }, `kota.sad|One thousand, nine hundred and four. We needed two thousand.`, { sfx: 'sadEnd' }, `riku.sad|...That's only ninety-six more people.`,
        { on: ['daigo', 'genzo'] }, `You lost the street. But nobody goes home. All night long, everybody carries things out by hand.`, `The signs. The milk fridge. Even the big painting from the bathhouse wall, in nineteen pieces.`, `genzo.neutral|A street is only a place to keep the people. We still have the people. Now lift that side, boy.`,
      ])];
  } },
  { tension: false },
  { go: 'c12' },
];
STORY.c11_act = [{ ch: { q: `Who goes on stage next?`, optsFn: s => {
  const A = [
    { id: 'kaede', t: `Kaede. Playing her violin on the roof.`, ok: s2 => has(s2, 'kaede', 40) || s2.flags.kaede_played, win: [{ cue: ['violin', 'kaede'], shot: 'low' }, `She walks to the edge of the roof. Two thousand people look up at her. Everybody is holding up a phone.`, `She looks for one face. She finds you. She lifts her violin.`, `After one minute, nobody is taking videos any more. They forgot. They're just listening.`, `kaede.love|...I looked at them! I looked at ALL of them!`], lose: [`She climbs up, but she's too scared. She plays from behind the water tank, where nobody can see her. It's beautiful. But only the front row can hear it.`] },
    { id: 'safiya', t: `Safiya. With Mochi the robot. Now twice as big!`, ok: s2 => has(s2, 'safiya', 40), win: [`Mochi rolls out, three metres tall. She gives a hot towel to every cold person on the street. "ENOUGH. TOWELS. FOR. EVERYBODY."`, `One big man hugs his towel and cries. Now everybody wants one.`, `safiya.love|TWO THOUSAND TOWELS! THAT'S A WORLD RECORD! I THINK!`], lose: [`Mochi rolls out. She sees two thousand people wearing scarves. She thinks the scarves are towels. Oh no. RUN!`] },
    { id: 'imani', t: `Imani. Painting a giant picture on the wall.`, ok: s2 => has(s2, 'imani', 40), win: [`She paints the whole street in twenty minutes. Every shop, every face, even the cat. But she leaves one empty white space at the bottom.`, `imani.smile|That space is for all of you. Sign your name. If your name is on it, it's yours. And nobody can knock down what's yours.`, `The line to sign goes all the way around the corner.`], lose: [`She paints fast, and she paints well. But her suitcase is standing next to the ladder. People see it, and they feel sad.`] },
    { id: 'natsumi', t: `Natsumi. The whole street will dance with no music.`, ok: s2 => has(s2, 'natsumi', 40), win: [`She turns the music OFF. Everybody is confused. Then she stamps her foot. Once. She points at the crowd.`, { cue: ['dance', 'natsumi'], shot: 'low' }, `Two thousand people stamp back. BOOM. The windows shake. On the big screen, even the big boss's teacup is moving.`, `natsumi.love|THERE! NOW YOU CAN ALL HEAR ME!`], lose: [`It's beautiful. But half of the people think the speaker is broken. They go and buy noodles.`] },
    { id: 'romeo', t: `Romeo. He says he wants to "give a speech".`, ok: s2 => has(s2, 'romeo', 24), win: [`He opens his mouth. For the first time, he doesn't make a joke.`, `romeo.neutral|Girls rejected me 1,205 times. And every time, I came back to this street, and somebody gave me a drink. They laughed at me. But they gave me the drink first.`, `romeo.sad|If you build a car park, where do I go when I'm sad?`, `Two thousand people go "Awwww". A woman at the back shouts, "I'LL HAVE DINNER WITH YOU!" Romeo falls off the stage.`], lose: [`He starts with his famous Lean. There's no wall on the stage. He falls over.`] },
    { id: 'tetsu', t: `Tetsu. Free noodles for everybody!`, ok: s2 => has(s2, 'tetsu', 32), win: [`Thunder Noodles! Two thousand plates! He cooks for forty minutes without stopping. His policewoman girlfriend controls the line with a whistle.`, `tetsu.love|EAT! EAT FIRST, THEN VOTE! NOBODY CAN VOTE WITH AN EMPTY STOMACH! I THINK THAT'S THE LAW!`], lose: [`After ninety plates, he has no more noodles. He gives away his own dinner. Then he gives away the cabbage.`] },
  ].filter(a => !(s.acts || []).includes(a.id));
  return A.map(a => ({ t: a.t, fn: st => { st.acts.push(a.id); }, then: [{ gen: st => { const ok = a.ok(st); return [{ on: [a.id] }, ...(ok ? a.win : a.lose), { fx: { crowd: ok ? 11 : 3, [a.id]: ok ? 5 : 2 } }, ...(ok ? [{ sfx: 'applause' }] : [])]; } }] }));
} } }];
STORY.c11_reiji = [
  { gen: s => s.stats.reiji >= 26 ? [
    `reiji.neutral|My whole life, I signed everything my father gave me. I have very nice handwriting.`,
    `He looks at the bathhouse. He looks at Boss Daigo.`,
    `reiji.sad|Excuse me, Boss. You won't remember me. I was seven years old...`,
    { on: ['reiji', 'daigo'] },
    `daigo.sad|...Little Rei. You were scared. Of the deep water. I carried you.`,
    { sfx: 'sting', flash: 'white' },
    `Reiji tears the paper in half. Then he tears it again. Then he takes off his glasses, the ones he never needed, and puts them on the ground.`,
    `reiji.laugh|FATHER! I QUIT! AND I HATE GOLF!`,
    { sfx: 'applause' }, { fx: { crowd: 18, reiji: 15 }, set: 'reiji_free' },
    `Boss Daigo bends down, and lifts a grown man in a suit onto his shoulders. Just like when he was seven.`,
  ] : [
    `reiji.neutral|Give me one reason not to sign. Only one.`,
    { ch: { q: `His pen is already open. What do you say?`, timer: 12, timeout: 2, opts: [
      { t: `"Because you counted us. Two times. You care."`, fx: { crowd: 12, reiji: 12 }, then: [`The pen stops.`, `He doesn't tear the paper. But he folds it, puts it in his pocket, and walks away. Later you see him lining up for noodles.`] },
      { t: `"Because this doesn't make you happy. You know it."`, fx: { crowd: 9, reiji: 8 }, then: [`reiji.shock|...`, `He closes his pen. His hands are shaking.`] },
      { t: `"...Please?"`, fx: { crowd: 3, dig: -4 }, then: [`reiji.sad|...I'm sorry. I'm really sorry.`, `He signs. It really is beautiful handwriting.`] },
    ] } },
  ] },
];

STORY.c12 = [
  { title: 12, sub: 'Christmas Eve', era: 'year', bg: 'streetn', look: 'winter' },
  `Story so far: the vote is over. Tomorrow is Christmas, and tonight is your deadline.`, `Christmas Eve. In Japan, tonight is for couples. Like Valentine's Day. And everybody eats fried chicken. Nobody knows why.`,
  `Nine at night. It starts to snow.`,
  { on: ['tetsu', 'riku', 'kota'] },
  `riku.love|THREE HOURS LEFT! THE RADISH COSTUME IS WASHED AND READY!`,
  `kota.neutral|We checked the size. It will fit you.`,
  `tetsu.neutral|Ignore them. Bro. There's a girl, right? The one you think about every night. Where is she now?`,
  { on: ['genzo'] },
  `You hear a broom behind you. It stops.`,
  `genzo.neutral|Boy. I told you I'd keep this until you need it.`,
  { sfx: 'clink' },
  `He puts something small and cold in your hand. It's your school button.`,
  `genzo.smile|Don't give it to the prettiest girl. Give it to the one you want beside you when things are hard.`,
  { gen: s => {
    const c = ranked(s).filter(id => s.stats[id] >= tune.loveMin);
    if (s.flags.two_timer && s.main && s.rival && s.flags['fl_' + s.rival]) return [{ go: 'c12_caught' }];
    if (!c.length) return [{ go: 'c12_single' }];
    const say = { kaede: `Kaede. Under the train bridge.`, safiya: `Safiya. At the train station, with her suitcase.`, imani: `Imani. On the rooftop with the broken lock.`, natsumi: `Natsumi. Somewhere in the big crowd, dancing.` };
    return [{ ch: { q: `The last train is at midnight. Who do you run to?`, big: true, opts: [...c.map(id => ({ t: say[id], fn: st => { st.main = id; }, then: [{ go: 'run' }, { go: 'cf_' + id }] })), { t: `Nobody. I think I'm okay by myself.`, then: [{ go: 'c12_single' }] }] } }];
  } },
  { gen: s => LOVES.includes(s.romance) ? [{ go: 'radish_tetsu' }] : [{ go: 'radish_you' }] },
  { go: 'c13' },
];
STORY.run = [
  { bg: 'station', on: [], sfx: 'riser' },
  `You run! Past the fish shop, past the flower shop, past the cat. You run up an escalator that's going down. You say sorry to nineteen people.`,
  { ch: { q: `You reach the station gate. Your train card has no money. BEEP. Red light.`, timer: 7, timeout: 2, opts: [
    { t: `"PLEASE! IT'S FOR LOVE!"`, fx: { dig: -6 }, then: [`Everybody in the line moves aside for you. The guard salutes. An old man gives you his own ticket.`] },
    { t: `Add money to the card, like a normal person.`, fx: { dig: 4 }, then: [`Your hands are shaking. You drop all your coins. Four strangers help you pick them up. One of them says, "Go get her, boy."`] },
    { t: `Jump over the gate!`, fx: { dig: -10 }, then: [`You don't make it over. You get stuck on top. A student takes a video. Then a very small policewoman lifts you down.`, `It's Minami. "Go!" she says. "I didn't see anything."`] },
  ] } },
];
const confess = (id, open, right, yes, wrong, no) => [
  ...open,
  { chFn: s => { const o = [
    { t: right, fx: { [id]: 20 }, then: [...yes, { romance: id }] },
    { t: wrong, fx: { [id]: -10 }, then: [...no, { romance: 'friend' }] },
    { t: `"You're one of the best friends I ever had."`, then: [`${id}.sad|...Oh. Okay.`, `${id}.smile|...Yeah. You too. Come on, you're freezing. I'll buy you a hot chocolate.`, { romance: 'friend' }] },
  ]; const k = (s.stats[id] + s.stats.dig) % 3 | 0; const r = [...o.slice(k), ...o.slice(0, k)]; return { q: `The button is in your hand. Your heart is going crazy. What do you say?`, timer: 18, timeout: r.indexOf(o[1]), opts: r }; } },
];
STORY.cf_kaede = confess('kaede', [
  { bg: 'bridge', on: ['kaede'] },
  { cue: ['violin', 'kaede'], shot: 'side' }, `Kaede is under the bridge, playing in the snow. People are standing around, listening to her. And she isn't hiding.`,
  `kaede.smile|You're late. I played the slow song nine times.`,
  `She said that out loud. In front of people. A whole sentence!`,
], `"You don't need the dark any more." Give her the button.`, [
  `kaede.blush|...No. I want to see your stupid face.`,
  `She takes the button. She looks at it for a long time.`,
  `kaede.love|IS THIS YOUR SCHOOL BUTTON? NOBODY asked for it? In THREE YEARS? You POOR, SAD, STUPID boy, COME HERE...`,
  { sfx: 'heart' },
  { kiss: 'kaede' }, `She kisses you in front of forty strangers and one passing train. Somebody claps. She shows him a rude finger without stopping the kiss.`,
  `Much later, the light goes off in your small room. The raccoon is a gentleman. He leaves through the window.`,
], `"Play the song from your video!"`, [
  `kaede.sad|...The video.`,
  `She puts her violin down. She was so close to forgetting about it.`,
  `kaede.neutral|I think I want to play alone tonight. Okay? You're a good friend, {name}.`,
]);
STORY.cf_safiya = confess('safiya', [
  { bg: 'station', on: ['safiya'] },
  `Platform two. Safiya has a suitcase, a robot, and a flight home to Malaysia. She's looking at her watch.`,
  `safiya.neutral|I told myself, I'll wait five minutes. Just to see if anybody comes.`,
  `safiya.neutral|It's been four minutes and fifty seconds.`,
], `"Then I'll stay for minute five. And every minute after that." Give her the button.`, [
  `She looks at the button. She looks at her watch. Five, four, three, two, one.`,
  { sfx: 'bell' },
  `safiya.sad|...Five.`,
  `safiya.love|FIVE! NOBODY EVER MADE IT TO FIVE! I DON'T HAVE A PLAN FOR FIVE!`,
  { near: 'safiya' }, `She holds out her hand. You drop the button into it. You don't touch. But you've never felt so close to anybody.`,
  { sfx: 'heart' },
  `From inside her suitcase, a phone shouts: "HE MADE IT? DAD, HE MADE IT! MUM! COOK THE RICE!"`,
  `safiya.blush|I'm only going home for two weeks, you know. ...I have a second ticket. For you. I bought it in October. I was too scared to tell you.`,
], `"Please don't leave me!"`, [
  `safiya.sad|I'm not leaving YOU. I just...`,
  `The train doors open. She looks at you one more time.`,
  `safiya.neutral|I wanted you to ask me what I want. Just one time. Take care of my workshop, okay? You're a good man. But you're not my man.`,
]);
STORY.cf_imani = confess('imani', [
  { bg: 'illum', on: ['imani'] },
  `The rooftop. The whole of Tokyo is shining below. Imani has two beers. Only one of them is open.`,
  `imani.smirk|Took you long enough, rookie. Yours is getting cold. Actually, everything is cold. It's snowing.`,
  `There's a new tattoo on her wrist. It's the same as yours. A small door, a little bit open.`,
], `"I won't ask how long you'll stay. I just want to be where you are." Give her the button.`, [
  `imani.shock|...`,
  `imani.sad|I threw it away. The suitcase. This morning. The old man is keeping his onions in it now.`,
  `She takes the button. She holds it next to the little key on her neck.`,
  `imani.blush|I'm bad at this. I'll be a terrible girlfriend. I'll panic once a week.`,
  `you|Never mind. I'll buy more bananas.`,
  { sfx: 'heart' },
  { kiss: 'imani' }, `She laughs, and pulls you close by your scarf. The kiss tastes like cherry. The rooftop door locks behind you. You only notice in the morning. You don't mind.`,
], `"So... when are you leaving?"`, [
  `imani.neutral|...`,
  `imani.smile|You see, I'd just stopped thinking about that.`,
  `She taps her beer on your beer, and looks back at the city lights.`,
  `imani.neutral|You're a good one, rookie. Stay my friend. I never leave my friends.`,
]);
STORY.cf_natsumi = confess('natsumi', [
  { bg: 'crossing', on: ['natsumi'] },
  `The busiest crossing in Tokyo. Ten thousand people. You can't find Natsumi. If you shout, she can't hear you.`, `So you stop in the middle of the road, and you stamp. One, two. One, two.`,
  `People walk around you. Then, from somewhere on your left, you feel it through your shoes. One, two.`,
  `natsumi.laugh|You found me by STAMPING? Like a RABBIT?`,
], `Tell her everything with your hands. You practised since April. Then give her the button.`, [
  `You sign it all. It takes almost one minute. Your fingers are frozen. You get one word wrong, so you go back, and fix it.`,
  `She doesn't laugh. She doesn't help. The cars are honking. But she never looks away from your hands.`,
  `natsumi.sad|You said "every day". Do you really mean every day?`,
  `You sign it again. Every. Day.`,
  { sfx: 'heart' },
  `natsumi.love|I asked Berlin for six months only, not two years! They said yes in October! I was waiting for you to say something GOOD first, you SLOW, SLOW man!`,
  { near: 'natsumi' }, `She jumps on you. You catch her. You both fall down in the snow. Everybody at the crossing cheers. She can't hear it, but she can feel it.`,
], `Shout, really loudly: "I LOVE YOU!"`, [
  `You shout it. Ten thousand people hear it.`,
  `natsumi.sad|I was looking at the snow. I didn't see your lips. What did you say?`,
  `It's cold. Everybody is staring at you. And you say it: "Never mind."`,
  `She smiles. It's a kind smile. It's the smile people give you when they say goodbye.`,
]);
STORY.c12_caught = [
  { bg: 'crossing', on: [] },
  `You have two messages, from two different girls. You told both of them: "Meet me at ten, by the big Christmas tree."`,
  { gen: s => [
    { on: [s.main, s.rival], sfx: 'sting', shake: true },
    `They're both there. They're standing together. They've been talking for one hour.`,
    `${s.main}.neutral|Hi, {name}. I met your COUSIN.`,
    `${s.rival}.neutral|We checked our phones. You sent us the same joke. On the same day.`,
    { ch: { q: `You got caught. There's no river to jump into this time.`, timer: 10, timeout: 1, opts: [
      { t: `"I'm sorry. I was a coward. You both deserve better."`, fx: { [s.main]: -10, [s.rival]: -10, dig: 5 }, then: [`${s.main}.sad|Yes. We do.`, `They walk away together, to eat ramen. They sound like they'll be best friends for life. So at least you did one good thing.`] },
      { t: `"Which joke?"`, fx: { [s.main]: -20, [s.rival]: -20, dig: -12 }, then: [`They look at each other. Each of them is holding a big cup of iced coffee. In winter. They didn't buy it to drink. SPLASH.`, { splash: true }, { sfx: 'applause' }, `A tourist asks if he can take a photo with you.`] },
    ] } },
    { romance: 'caught' },
  ] },
];
STORY.c12_single = [
  { on: ['genzo'] },
  `You look at the button in your hand. You think about this whole crazy year.`,
  `you|There's nobody waiting for me, sir.`,
  `genzo.neutral|Hm. Turn around.`,
  { on: ['tetsu', 'daigo', 'romeo'] },
  `There's a table in the snow. A huge bucket of fried chicken. All your friends. And one empty chair.`,
  `tetsu.smile|What? We saved you a seat, bro. We always save you a seat.`,
  `All year you were running after one person. And all year, these people were running with you.`,
  { romance: 'single' },
];
STORY.radish_tetsu = [
  { bg: 'crossing', on: ['tetsu'], look: 'winter' },
  { radish: 'tetsu' }, { cue: ['dance', 'tetsu'], shot: 'two' }, `Midnight. The busiest crossing in Tokyo. A giant white radish walks into the middle of the road.`,
  `But it's not you inside!`,
  W(s => s.flags.counter_bet, [`tetsu.laugh|A DEAL IS A DEAL, BRO! LOOK AT MY LITTLE LEAVES!`], [`tetsu.laugh|YOU WON THE BET! BUT WE ALREADY WASHED THE COSTUME, SO SOMEBODY MUST WEAR IT!`]),
  { sfx: 'applause' },
  `He dances for eleven minutes. His policewoman girlfriend arrests him. Then she dances too.`,
];
STORY.radish_you = [
  { bg: 'crossing', on: ['tetsu', 'riku', 'kota'], look: 'winter' },
  { fx: { dig: 1 } }, { radish: 'you' },
  `Midnight. You lost the bet. The radish costume fits perfectly.`,
  `The sign on your neck says STILL SINGLE. The traffic light turns green.`,
  { ch: { q: `Ten thousand people are looking at one radish. What do you do?`, opts: [
    { t: `Dance like nobody is watching!`, fx: { dig: 20 }, then: [{ cue: ['dance', 'you'], shot: 'hero' }, `You give it everything. You spin. You shake. Your leaves are flying.`, { sfx: 'applause' }, `After one minute, half the crossing is dancing with you. By morning, forty million people have watched the video. Now schools are doing the radish dance.`, `kota.shock|His pride went UP? That's not possible. Calculating again.`] },
    { t: `Just stand there. Let the snow fall on your leaves.`, fx: { dig: 6 }, then: [`A small girl walks up and pats you. "It's okay, Mr. Radish," she says. "My aunt is single too. She has a boat."`, `Somehow, you feel better.`] },
  ] } },
  { on: ['tetsu'] },
  `tetsu.love|I love you, bro. You're the best radish I know.`,
];

STORY.c13 = [
  { title: 13, sub: 'Five Years Later', era: 'life', bg: 'home', look: '' },
  `Five years later. Spring. You're twenty-five now. The coffee machine is making its funny noise. This is your life.`,
  { gen: s => { const w = s.stats.path >= tune.pathWin; s.life = s.path + (w ? '_win' : '_ok'); return ({
    uni_win: [`You finished university. Now you're the youngest city planner in Tokyo. Your job is to stop people from knocking down old streets. You're very good at it.`],
    uni_ok: [`You finished university. Just barely. Now you teach geography at an after-school class. The kids make fun of your haircut graph. But all of them pass.`],
    work_win: [`Boss Daigo gave you the key to the bathhouse. He cried for a week. Now there are three Sunny Baths.`, `On TV they call you the Prince of Baths. You say you hate it. You recorded every episode.`],
    work_ok: [`You still open the bathhouse at six every morning. You scrub four thousand tiles, and you sing. People come just to hear you sing. They act like they came for the hot water.`],
    manga_win: [`Book eleven of your comic came out today. There's an anime. There's even a café! Ms. Kuroda keeps your very first page in a frame at home. She thinks you don't know.`],
    manga_ok: [`The magazine cancelled your comic. So now you print it yourself. Every year forty people wait for it, like it's Christmas. Only forty. But you know all their names.`],
    host_win: [`You bought Romeo's club, and threw out the champagne. Now it's a tea house for lonely people.`, `You ask them a question. Then you keep quiet and listen. People book four months early.`],
    host_ok: [`Prince Rice Ball has retired. But every Thursday you sit at the quiet table in Romeo's club, and pour tea for lonely people. That table is always full.`],
  })[s.life]; } },
  { bg: 'street', on: ['genzo', 'daigo'] },
  W(s => s.saved, [
    `Outside, Sunny Street is still here. The old cinema is open again. So is the flower shop.`, `There's a sign that says HERITAGE STREET. The Mayor is sleeping on top of it. He's fatter now.`,
    `genzo.smile|Eighty-seven years old. Still sweeping. You're standing on the clean part.`,
  ], [
    `In the end, they built the shopping mall. It's okay. It has fourteen coffee shops.`,
    `But two streets away, there's a small lane with a red gate made from old doors. All of you built it together.`, `The bathhouse is smaller now. The painting has nineteen cracks. But everybody came. Everybody. They call it New Sunny Street.`,
    `genzo.smile|I told you. You lift one side, they lift the other side, and you walk.`,
  ]),
  W(s => s.flags.reiji_free || s.stats.reiji >= 45, [{ on: ['reiji'] }, `reiji.smile|Good morning. Want a corn dog? I improved the recipe by nine per cent.`, `Reiji sells corn dogs from a van now. The van is called "Kamiya & Nobody". He's very happy, and he's your best friend after Tetsu. Tetsu checks this every week.`], [`There's a postcard from Reiji on the wall. He works in Singapore now. It only says: "I ate a pudding. I thought of all of you." You put it right in the middle.`]),
  { bg: 'shrine', on: ['tetsu'] },
  `Today is a big day. Tetsu is marrying Minami! He's been crying since Thursday.`,
  `tetsu.sad|Bro, I can't find the rings! I LOST the RINGS! I...`,
  { on: ['tetsu', 'riku', 'kota'] },
  `Two sixteen-year-old boys in suits hold up a small box. It's Riku and Kota. They have a real company now.`,
  `kota.smile|That will be five hundred yen.`,
  `riku.laugh|The price went up!`,
  { gen: s => LOVES.includes(s.romance) ? [{ go: 'life_' + s.romance }] : [{ go: 'life_solo' }] },
  { bg: 'streetn', on: [] },
  `Evening. The lights come on, one by one, all the way down the street. Somewhere, you hear a broom.`,
  `When you were eighteen, you stood at a gate for three hours, and you thought nobody was coming.`,
  `They were just a little bit late.`,
  { ending: true },
];
const propose = (id, a, b, c) => [{ chFn: s => ({ q: `Everybody is looking at the bride and groom. But she's looking at you.`, opts: [a, b, c].filter(Boolean).map(o => ({ t: o[0], then: [...o[1], { sfx: 'heart' }, { set: 'proposed' }] })) }) }];
STORY.life_kaede = [
  { on: ['kaede'], look: 'yukata' },
  `Kaede played her violin at the wedding, in front of two hundred people. She wasn't scared at all.`, `She's in a famous orchestra now. But every Monday, she still plays under the bridge. With you.`,
  { text: 'kaede', msgs: [`i can see you staring at me from up here`, `YOUR TIE IS CROOKED. I LOVE YOU. FIX IT`] },
  ...propose('kaede', [`Text her: "Marry me."`, [`Across the room, her phone lights up. You watch her read it.`, `Kaede climbs onto a chair, in front of two hundred people, and shouts so loudly that the birds fly out of the trees.`, `kaede.love|YES! OF COURSE YES! YOU STUPID, STUPID MAN!`]], [`Take her to the bridge. Turn around, face the wall, and ask her.`, [`She's quiet for a long time. A train goes past.`, `Then she hugs you from behind. Her face is wet.`, `kaede.blush|...Turn around, idiot. I want to see you. The answer is yes.`]]),
];
STORY.life_safiya = [
  { on: ['safiya'], look: 'yukata' },
  `You married Safiya last year, on the ferry back in her hometown! You took two years to learn, to ask questions, and to be sure in your own heart.`, `Her father cried into his moustache. Auntie Zaharah gave you nine out of ten.`,
  `safiya.smirk|Our wedding was better.`,
  `you|It's not a competition, my love.`,
  `safiya.laugh|We had a FERRY.`,
  `She runs her dad's company here in Tokyo now. Her robot is carrying the wedding cake. You hold her hand the whole time, because now you can. You still can't believe it.`,
  { ch: { q: `She leans close to you. She has a secret. You know that face.`, opts: [
    { t: `"What did you build this time?"`, then: [`safiya.blush|It's not ready yet. It takes nine months. It's... half your design.`, `You think for four seconds. Then you're standing on your chair, shouting. They have to pause the wedding.`, { sfx: 'heart' }, `safiya.love|FAIZ ALREADY BOUGHT A SMALLER PHONE STAND!`] },
    { t: `"You signed us up for some competition, right?"`, then: [`safiya.laugh|The three-legged race! We're going to DESTROY everybody!`, `You finish last. You both fall into the fish pond. She says it's the best day of her life. She says that every week.`, { sfx: 'heart' }] },
  ] } },
];
STORY.life_imani = [
  { on: ['imani'], look: 'yukata' },
  `Imani never left. Her tattoo shop has four chairs now, and people book one year early. Next to the cashier there's a glass box with a very old banana inside.`,
  `imani.smile|Five years. Same street. Same man. My grandmother would laugh at me.`,
  ...propose('imani', [`Give her the needle. "Write yes or no on me. Anywhere you like."`, [`imani.shock|You didn't even ask the QUESTION.`, `She looks at you. Her eyes are full of tears.`, `She writes it around your ring finger, in front of everybody. It hurts a lot. It says YES, ROOKIE.`]], [`Take out a suitcase. An empty one.`, [`For one second, she looks scared. Then she sees the name tag. It has two names on it.`, `you|Let's go and see the whole world. And then let's come back here. Together.`, `imani.love|...Come back. Nobody ever said that part to me. Yes. YES. Come here!`]]),
];
STORY.life_natsumi = [
  { on: ['natsumi'], look: 'yukata' },
  `Natsumi went to Berlin, then New York, then she came home to you. Now she has her own dance team.`, `All the dancers are deaf, and they're famous in nine countries. You translate for her. Sometimes you still say you're a pregnant horse.`,
  `natsumi.smirk|You have something in your pocket. You've touched it eleven times since breakfast.`,
  ...propose('natsumi', [`You can't hide anything from her. Sign it: "Will you marry me?"`, [`She doesn't answer. Her hands are shaking too much to make a word.`, `So she takes your hand, and puts it just below her neck. You can feel her heart. It's going like fireworks. That's a yes.`]], [`Stamp the question on the floor. The whole wedding helps you!`, [`One, two. Two hundred people stamp together. They practised for one month behind her back.`, `natsumi.sad|You HID something from ME? HOW?!`, `natsumi.love|YES! Yes, yes, yes, YES!`]]),
];
STORY.life_solo = [
  { on: ['romeo', 'tetsu'], look: 'yukata' },
  `You're the best man. In your speech, you tell the story of Tetsu and the vending machine. Everybody laughs until they cry.`,
  `romeo.smile|I have a girlfriend now, you know. The lady from the festival, the one who shouted. It's been three years. I stopped counting.`,
  `romeo.neutral|How about you, kid? Still looking?`,
  { ch: { q: `Pink flowers are falling everywhere. You check your heart. It feels okay. It feels good, actually.`, opts: [
    { t: `"No. I'm busy carrying flower pots."`, then: [`Romeo doesn't understand. But near the gate, a very old man laughs in his sleep.`, `On your way out, a woman walks right into you. Her arms are full of plants. You catch two of the pots.`, `"Sorry!" says a voice behind the leaves. "Oh, thank you. Wait, is this your button? It just fell off."`, `You look down at your jacket. One button is missing.`, `you|...Yeah. It does that.`] },
    { t: `"I have a street, a raccoon and a best friend. I'm already rich."`, then: [`tetsu.love|I HEARD THAT! I'M PRINTING IT ON A T-SHIRT!`, `He really prints it on a T-shirt. It sells better than his noodles.`] },
  ] } },
];

const ENDINGS = {
  life: {
    uni_win: { t: 'The Man Who Saves Streets', d: 'You fight against car parks for a living. And you win.' },
    uni_ok: { t: 'Favourite Teacher', d: 'A small classroom, a big map, and thirty kids who all pass.' },
    work_win: { t: 'Prince of Baths', d: 'Three bathhouses, one TV show, and no more missing towels.' },
    work_ok: { t: 'Four Thousand Tiles', d: 'You sing while you clean. The whole street loves it.' },
    manga_win: { t: 'Famous Comic Artist', d: 'Your four goddesses are on the side of a bus. All four complained about their hair.' },
    manga_ok: { t: 'Forty Readers', d: 'The magazine cancelled you. Your forty fans never did.' },
    host_win: { t: 'The Third S', d: 'Smile, Sparkle, Shut up and listen. The last one made you rich.' },
    host_ok: { t: 'The Thursday Table', d: 'Warm tea, one candle, and somebody who really listens.' },
    dignity: { t: 'Died of Shame', d: 'Your body is fine. Your pride is dead.' },
  },
  love: {
    kaede: { t: 'Kaede', d: 'She used to play for a bridge. Now she plays for the world. She still shouts at you by text.' },
    safiya: { t: 'Safiya', d: 'You made it to minute five. Now you lose to her every day, and you love it.' },
    imani: { t: 'Imani', d: 'The suitcase is full of onions now. She is never leaving.' },
    natsumi: { t: 'Natsumi', d: 'Every day you tell her with your hands. Every day she waits until you get it right.' },
    friend: { t: 'Just Friends', d: 'You said the wrong thing on the most important night. She still sends you memes at 3am.' },
    caught: { t: 'The Cousin Incident', d: 'You dated two girls and got caught. Now they are best friends. Without you.' },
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
    { msgs: [`I called my mum today. First time in one year`, `She asked if I'm eating well. I said a boy here keeps drawing bananas for me`], opts: [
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
    uni: { t: 'Study until the library closes', d: 'Good for your career. Bad for your sleep.', l: [`The library, eleven at night. Reiji is sleeping on a law book, and drooling a little. You put your jacket on him.`, `You finally understand chapter six! But there's nobody to tell. So you tell the vending machine. It gives you a free coffee.`, `You work until you can't see straight. But your report is getting good. Really good.`], fx: { path: 9, dig: -3, reiji: 2 } },
    work: { t: 'Work the late shift', d: 'Good for your career. Bad for your back.', l: [`You fix the fridge. You fix the fan. You stop a fight between two grandfathers. Boss Daigo nods at you. Wow. A nod.`, `You invent a new drink: orange milk. It's sold out by closing time.`, `You sing in the empty bathhouse at midnight. Then you hear clapping from the women's side. It wasn't empty.`], fx: { path: 9, dig: -3, daigo: 2 } },
    manga: { t: 'Draw all night', d: 'Good for your career. Bad for your hands.', l: [`You draw twelve pages. On page nine, the girl in your comic laughs. You can almost hear it.`, `You can't draw hands. You draw two hundred hands. You dream about hands.`, `Four in the morning. The raccoon is sitting on your finished pages. He looks touched. Maybe he's just hungry.`], fx: { path: 9, dig: -3 } },
    host: { t: 'Take an extra shift at the club', d: 'Good for your career. Very tiring.', l: [`A tired nurse sits at your table. She doesn't talk for one hour. You don't talk either. Before she goes, she says, "Best night ever."`, `You learn how to fold a tissue into a rose. It looks like a cabbage. Now all the guests want a cabbage.`, `Romeo falls into the fountain again. The club doesn't HAVE a fountain. Nobody understands how.`], fx: { path: 9, dig: -3, romeo: 2 } },
  },
  other: [
    { t: 'Relax in a hot bath', d: 'Get your Pride back.', bg: 'bath', l: [`Hot water up to your chin. You think about all your mistakes, and slowly they float away.`, `You sit next to Boss Daigo in the big bath. The water goes up by thirty centimetres. Nobody talks. It's perfect.`, `After your bath, you drink cold coffee milk, with one hand on your hip, like all the old men here. You feel a hundred years old. You feel great.`], fx: { dig: 13 } },
    { t: "Romeo's love lesson", d: 'Costs a little Pride. Gives you coins.', bg: 'club', who: 'romeo', l: [`romeo.smirk|Tonight's lesson: how to wink. One eye only! No, not both! That's a BLINK! You're just BLINKING!`, `romeo.neutral|Lesson four. When she talks, don't think about what to say next. Just look at her, and listen. ...Hey, that's quite good. Write it down!`, `romeo.love|Lesson nine! Always bring an extra sock! No questions!`], fx: { dig: -5, romeo: 8, coins: 3 } },
    { t: 'Help the neighbours', d: 'The street will like you more.', bg: 'streetn', who: 'daigo', l: [`daigo.smile|...You carried forty boxes. ...Good boy. ...Eat.`, `You help the lady at the flower shop to close up. She gives you flowers "for your girlfriend". You don't have one. You give the flowers to the cat.`, `You and Tetsu fix the old light outside the cinema. It turns on! You both just stand there and look at it for a while.`], fx: { street: 9, dig: 3, daigo: 3, tetsu: 2 } },
  ],
};

return { STORY, LOVES, CHAPTERS, PARTS, PATHS, TEASE, ENDINGS, END_LABEL, TEXTS, EVENINGS };
})() };
