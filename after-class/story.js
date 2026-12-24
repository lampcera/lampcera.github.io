// ===== STORY =====
// "who.expr|text" = speech, plain string = narration, "you|text" = you speak.
// {bg}, {on:[...]}, {ch:{...}}, {when}, {fx}, {set}, {title}, {evening}, {go}, {ending}, {era}, {sfx}
// Part One (chapters 1-3) is school: friendships and rivalries only. Romance lives in Part Two (adults).
const STORY = {};
const CHAPTERS = ['ch1', 'ch2', 'ch2b', 'ch2c', 'ch3', 'ch3b', 'uni1', 'uni2', 'uni2b', 'uni3', 'uni3b', 'uni4', 'uni4b', 'uni5', 'ch4', 'ch5', 'ch5b', 'ch5c', 'ch6', 'ch7', 'ch7b', 'ch7c', 'ch7d', 'ch8', 'ch8b', 'ch9', 'ch9b', 'ch9c', 'ch10', 'ch10b', 'ch11', 'life1', 'life2', 'life3'];
const W = (cond, then, els) => ({ when: cond, then, else: els || [] });
const UNI_LI = ['hana', 'ryan', 'marcus', 'nurin'];
const ALL_LI = ['aisyah', 'meiling', 'arjun', 'daniel', 'rachel', 'vivian', 'hana', 'ryan', 'marcus', 'nurin'];
// people who actually work in the Northlight office (the rest only meet you outside it)
const OFFICE_LI = ['aisyah', 'meiling', 'arjun', 'daniel', 'vivian'];
const isOutsider = id => !OFFICE_LI.includes(id);
function pickUniLove(s) {
  const c = UNI_LI.filter(id => s.met[id]).sort((a, b) => ((s.flags['ufl_' + b] ? 100 : 0) + s.stats[b]) - ((s.flags['ufl_' + a] ? 100 : 0) + s.stats[a]));
  return c[0] || 'hana';
}
const lifeLove = s => s.flags.life_love || (ALL_LI.includes(s.romance) ? s.romance : null);
const close = (s, id) => s.stats[id] >= 25;

// ================= PART ONE: SCHOOL =================
STORY.ch1 = [
  { title: 'Chapter', sub: 'Form 5', era: 'school', bg: 'classroom' },
  'January 2016. SMK Seri Pantai, Penang. Your last year of secondary school.',
  'Form 5 Sains 1. Three hundred days until SPM. Somebody has already written that on the blackboard, which feels rude.',
  { on: ['daniel'] },
  'daniel.laugh|{bro}! Same class again! Five years in a row. At this point the school is doing it on purpose.',
  'Daniel has been your best friend since Form 1, when he fell off his chair on the first day and you were the only one who didn\'t laugh. Okay, you laughed. But you helped him up first.',
  { on: ['daniel', 'vincent'] },
  'vincent.smirk|Excuse me. Where is your name tag?',
  'Vincent Ong. Prefect. Top three in the form every year. Carries a little notebook where he writes people\'s names.',
  { ch: { q: 'Your name tag is in your bag. Vincent has his pen ready.', opts: [
    { t: 'Sorry, here. Putting it on now.', fx: { vin: -3, stress: 2 }, then: ['vincent.smile|Good. Rules are rules.', 'He writes something in his notebook anyway.'] },
    { t: 'Relax, Vincent. It\'s the first day.', fx: { vin: 8, daniel: 4 }, set: 'school_vin_rival', then: ['vincent.angry|"Relax." Noted.', 'daniel.laugh|Hahaha. He\'s going to remember that until he dies.'] },
    { t: 'Vincent, your own tag is upside down.', fx: { vin: 12, daniel: 8, rep: 2 }, set: 'school_vin_rival', then: ['vincent.shock|...', 'It is. The whole back row sees him fix it. He doesn\'t look at you for the rest of the morning.'] },
  ] } },
  { on: [] },
  { on: ['puanlim'] },
  'puanlim.smile|Partners for the year-long project! Choose wisely. It\'s 20% of your coursework mark.',
  'Four people look like they\'d say yes if you asked.',
  { ch: { q: 'Who do you partner with?', opts: [
    { t: 'Siti, the class monitor who never gets less than an A.', go: 'ch1_p_siti' },
    { t: 'Priya, the quiet girl who draws in the margins of everything.', go: 'ch1_p_priya' },
    { t: 'Kevin, basketball captain, class clown, somehow still smart.', go: 'ch1_p_kevin' },
    { t: 'Daniel. Obviously.', go: 'ch1_p_daniel' },
  ] } },
  { go: 'ch1_recess' },
];
STORY.ch1_p_siti = [
  { on: ['siti'], set: 'partner_siti' },
  'siti.neutral|Okay. Rules. We start this week, not the week before it\'s due. I make a timetable. You follow the timetable.',
  { ch: { q: 'Siti is already drawing a timetable.', opts: [
    { t: 'Deal. I actually like timetables.', fx: { siti: 12, rep: 2 }, then: ['siti.smile|...Finally. A normal person.'] },
    { t: 'Can the timetable have a lunch break?', fx: { siti: 6, stress: -2 }, then: ['siti.smirk|Fine. Fifteen minutes.'] },
  ] } },
];
STORY.ch1_p_priya = [
  { on: ['priya'], set: 'partner_priya' },
  'priya.shock|Me? Oh. Um. Okay. I\'m not very good at talking in front of the class.',
  'priya.neutral|But I can do all the diagrams. I like diagrams.',
  { ch: { q: 'She shows you her notebook. Every cell she\'s drawn is a tiny work of art.', opts: [
    { t: 'These are amazing. You do the drawings, I\'ll do the talking.', fx: { priya: 12 }, then: ['priya.smile|...Deal. That\'s a good deal.'] },
    { t: 'We\'ll take turns presenting. You\'ll be fine, I promise.', fx: { priya: 8, rep: 1 }, then: ['priya.sad|Okay... if you\'re there.'] },
  ] } },
];
STORY.ch1_p_kevin = [
  { on: ['kevin'], set: 'partner_kevin' },
  'kevin.laugh|Excellent choice. You get my brains AND my good looks for one low price.',
  'kevin.smirk|Seriously though, I have training every evening. Can we do the work at lunch?',
  { ch: { q: 'Kevin is grinning at you.', opts: [
    { t: 'Only if you buy the Milo ais.', fx: { kevin: 10 }, then: ['kevin.laugh|Done! You drive a hard bargain.'] },
    { t: 'Fine, but you actually have to do half.', fx: { kevin: 6, rep: 1 }, then: ['kevin.neutral|Half. Okay. Fair. I\'m good at science, you know. I just hide it.'] },
  ] } },
];
STORY.ch1_p_daniel = [
  { on: ['daniel'], set: 'partner_daniel' },
  'daniel.laugh|YES. The dream team. Five years undefeated.',
  'daniel.sad|...We\'ve never actually won anything, though.',
  { ch: { q: 'Daniel holds out a fist.', opts: [
    { t: 'Fist bump. "This is our year."', fx: { daniel: 12 }, then: ['daniel.laugh|THIS IS OUR YEAR.', 'Puan Lim tells you both to sit down.'] },
    { t: '"This year we actually study, okay?"', fx: { daniel: 6, rep: 2 }, then: ['daniel.neutral|Okay, okay. Mother.'] },
  ] } },
];
STORY.ch1_recess = [
  { on: [], bg: 'canteen' },
  '10:20 a.m. Recess. The canteen is a war zone. The nasi lemak queue is eight people deep.',
  { on: ['seng'] },
  'seng.smile|Ah, Form 5 already! Last year with Uncle! Nasi lemak, extra sambal, right? I remember everybody\'s order.',
  'seng.smirk|And everybody\'s business. Hehe.',
  { ch: { q: 'Uncle Ah Seng, canteen legend.', opts: [
    { t: 'Uncle, you\'re the real principal of this school.', fx: { seng: 10 }, then: ['seng.laugh|Correct! Here, extra egg. Free. Don\'t tell anyone.'] },
    { t: 'Just nasi lemak, thanks!', fx: { seng: 3 }, then: ['seng.smile|Okay, okay. Study hard, ya.'] },
    { t: 'Can you hurry? The queue is so long.', fx: { seng: -6 }, then: ['seng.angry|Aiyo, so rude. Next!'] },
  ] } },
  { on: [] },
  'You sit down. At the next table, Kevin is doing an impression of Puan Lim. Siti is pretending not to laugh. Priya is sketching the whole scene.',
  'For a moment, it feels like this year will last forever.',
  { on: [], bg: 'classroom' },
  'After recess. Vincent is walking the rows, collecting phones for the "no phones in class" rule. He stops at Daniel.',
  { on: ['vincent', 'daniel'] },
  'vincent.smirk|Phone. Now. You can collect it from the discipline office. With your parents.',
  'daniel.sad|{bro}... my mum will kill me. It\'s a new phone. She saved three months for it.',
  { ch: { q: 'Daniel\'s phone was in his pocket, switched off. Vincent knows that.', opts: [
    { t: 'Stand up. "It was off, Vincent. The rule says phones in use."', fx: { vin: 8, daniel: 10, rep: 2 }, set: 'school_vin_rival', then: ['vincent.angry|...You read the rule book now?', 'Half the class is watching. Vincent hands the phone back. Then he writes your name in his notebook. Slowly. So you can see.', { sfx: 'sting' }] },
    { t: 'Quietly offer to carry it to the office yourself so it doesn\'t get "lost".', fx: { daniel: 6, stress: 2 }, then: ['vincent.smirk|How kind.', 'The phone gets home safe. Daniel\'s mum never finds out.'] },
    { t: 'Stay out of it.', fx: { daniel: -6 }, then: ['daniel.sad|...', 'Daniel spends the evening at the discipline office with his mother. He doesn\'t text you that night.'] },
  ] } },
  { on: [] },
  { evening: true },
  { go: 'ch2' },
];

STORY.ch2 = [
  { title: 'Chapter', sub: 'The Election', era: 'school', bg: 'classroom' },
  'March. Head Prefect elections. Two candidates: Vincent, who has wanted this since Form 1, and Siti, who was nominated by the whole class without being asked.',
  { on: ['siti'] },
  'siti.neutral|{name}. I need a campaign manager. Someone who can talk to people. I\'m... not good at that part.',
  { ch: { q: 'Siti is holding a stack of hand-drawn posters.', opts: [
    { t: 'I\'m in. Let\'s win this.', fx: { siti: 10, stress: 4 }, set: 'campaign', then: ['siti.smile|Okay. Okay! Thank you. Priya drew the posters. We put them up tonight.'] },
    { t: 'I\'ll vote for you. But campaigning\'s not my thing.', fx: { siti: 2 }, then: ['siti.neutral|Fair. Thank you anyway.'] },
  ] } },
  W(s => s.flags.campaign, [
    { bg: 'corridor', on: [] },
    '7:30 p.m. The school is empty. You and Siti tape forty posters along the corridors.',
    { sfx: 'door' },
    'At the far end of the corridor, a door bangs. Footsteps. Then nothing.',
    'The next morning, every single poster is torn down. Except one, by the staff room. Someone has drawn devil horns on Siti\'s face.',
    { bg: 'classroom', on: ['siti'] },
    'siti.sad|Forty posters. Priya stayed up two nights for those.',
    { ch: { q: 'Siti looks like she wants to quit.', opts: [
      { t: 'We print new ones. Twice as many. And we put them where the CCTV is.', fx: { siti: 10, stress: 6, rep: 2 }, then: ['siti.smile|...Twice as many. Okay. Okay, yes.'] },
      { t: 'Turn the horns into a joke: "Vote Siti. Even the devil does."', fx: { siti: 8, priya: 4 }, then: ['siti.laugh|That\'s terrible. That\'s so terrible. Do it.', 'It becomes the most talked-about poster in school history.'] },
    ] } },
  ]),
  { bg: 'classroom', on: [] },
  'Election day. The whole form is packed into the classroom for the final speeches.',
  { on: ['siti'] },
  'Siti goes first. She walks to the front, unfolds her speech... and freezes. Ten seconds. Twenty. Someone at the back laughs.',
  'siti.shock|I... um...',
  { ch: { q: 'Siti is frozen in front of the whole form.', timer: 10, timeout: 2, opts: [
    { t: 'Start clapping, slowly, until the whole class joins in.', fx: { siti: 10, rep: 2 }, then: ['One clap. Then Daniel. Then Priya. Then everyone.', 'siti.smile|...Thank you. Okay. My name is Siti, and I think this school deserves better than rules that only some people follow.', 'She looks straight at Vincent when she says it.'] },
    { t: 'Mouth her first line from the front row. You helped her practise it.', fx: { siti: 8 }, then: ['siti.neutral|...Right. My name is Siti, and I think this school deserves better.', 'Her voice shakes for the first minute. Then it doesn\'t.'] },
    { t: 'Look away. You can\'t watch.', fx: { siti: -4 }, then: ['siti.sad|...Sorry. I\'m... sorry.', 'She reads the rest straight off the paper, very fast, and sits down without looking up.'] },
  ] } },
  { on: [] },
  'Then Vincent takes the stage. He doesn\'t use notes. He doesn\'t need them.',
  { on: ['vincent'] },
  'vincent.smile|Vote wisely, everyone. A Head Prefect needs to be honest. Not someone who... copies homework.',
  'Everyone turns to Siti. The rumour has been going around all week: that she copied her Add Maths homework from a tuition answer book.',
  { on: ['vincent', 'siti'] },
  'siti.shock|That\'s a lie. I did every question myself.',
  'vincent.smirk|Then why were your answers exactly the same as the answer book? Hmm?',
  'You sat beside her in the library. You watched her do those questions for two hours.',
  { ch: { q: 'The whole class is watching.', timer: 10, timeout: 1, opts: [
    { t: 'I watched her do them in the library. Two hours. Stop lying, Vincent.', fx: { siti: 14, vin: 10, rep: 4 }, set: 'school_defended_siti', then: ['vincent.angry|...You\'re her friend. Of course you\'d say that.', 'But the class has already turned. Siti looks at you like you just handed her a sword.'] },
    { t: 'Say nothing. It\'s not your fight.', fx: { siti: -6, stress: 4 }, then: ['siti.sad|...', 'The rumour keeps going. Siti eats lunch alone that week.'] },
    { t: 'Laugh along. "Wah, answer book ah?"', fx: { siti: -14, vin: -6 }, then: ['siti.angry|Wow. I thought you were better than that.', 'vincent.smile|See? Even they think so.'] },
  ] } },
  W(s => s.flags.school_defended_siti, [
    'Siti wins Head Prefect by forty votes. On her first day, she makes Vincent her assistant. Vincent smiles through his teeth.',
    'siti.smile|Thank you. I won\'t forget that. Ever.',
    { on: ['vincent'] },
    'Vincent walks past your desk. He doesn\'t look at you. He just says it, quietly.',
    'vincent.angry|You\'ll regret that. I don\'t forget. Ever.',
    { shake: true, sfx: 'sting' },
  ], [
    'Vincent wins Head Prefect by six votes. He celebrates by giving out three detentions on his first day.',
  ]),
  { go: 'ch2b' },
];
STORY.ch2b = [
  { title: 'Chapter', sub: 'The Final', era: 'school', bg: 'schoolcourt' },
  { on: [], bg: 'schoolcourt' },
  'April. Inter-school basketball final. Kevin twisted his ankle in the semi-final. He\'s strapping it himself behind the bleachers.',
  { on: ['kevin'] },
  'kevin.sad|Don\'t tell Coach. Please. It\'s the final. My dad is coming. He\'s never come before.',
  { ch: { q: 'His ankle is swollen.', opts: [
    { t: 'Tell Coach. You could make it worse, Kevin.', fx: { kevin: -4, rep: 3 }, then: ['kevin.angry|...Seriously?', 'Coach benches him. Your school loses by two points. Later, the doctor says one more game could have torn a ligament.', 'kevin.sad|...Okay. You were right. I still hate it, but you were right.'] },
    { t: 'Help him strap it properly, and sit in the front row screaming his name.', fx: { kevin: 12, stress: 4 }, then: ['He plays. He limps. He scores the winning basket and nearly falls over doing it.', 'Afterwards, his dad hugs him in front of everyone. Kevin looks over his dad\'s shoulder at you and mouths: thank you.'] },
    { t: 'Make a deal: play the first half only, then sub out.', fx: { kevin: 8, rep: 2 }, then: ['kevin.smile|...First half. Okay. Deal.', 'He keeps the deal. Your school wins anyway. His dad shakes your hand for some reason.'] },
  ] } },
  { bg: 'mamak', on: ['kevin', 'daniel'] },
  'That night, half of 5 Sains 1 squeezes around three plastic tables at the mamak near school.',
  'kevin.laugh|Teh ais for everyone! Win or lose, my dad CAME. He actually came!',
  'daniel.laugh|To Kevin! And to {name}, who screamed so loud the referee asked if they were okay!',
  'For a few hours, nobody talks about exams. Nobody talks about Vincent. It\'s perfect.',
  { bg: 'canteen', on: ['priya'] },
  'A week later, at recess, Priya slides her sketchbook across the table to you. Fish, waves, the whole Penang Bridge, drawn across two pages.',
  'priya.neutral|If someone painted this on the wall behind the canteen... would people hate it?',
  { ch: { q: 'Priya is watching your face very carefully.', opts: [
    { t: 'People would stop and stare. In a good way.', fx: { priya: 10 }, then: ['priya.smile|...Okay. Hypothetically. Okay.'] },
    { t: 'It\'s amazing. But ask the school first.', fx: { priya: 4, rep: 1 }, then: ['priya.sad|They\'d say no. They always say no.'] },
  ] } },
  { on: [], bg: 'canteen' },
  'May. Somebody painted a huge mural on the wall behind the canteen overnight. Fish, waves, and the whole of Penang Bridge. It\'s beautiful.',
  'It\'s also against the rules. And the discipline teacher wants a name.',
  { on: ['priya'] },
  'priya.sad|...It was me. I just wanted the wall to stop being so ugly. If they find out, my parents will kill me. Literally. Spiritually.',
  { ch: { q: 'Priya is terrified.', opts: [
    { t: 'Ask Uncle Ah Seng to say he asked for it to brighten up his canteen.', req: s => s.stats.seng >= 8, fx: { priya: 14, seng: 4 }, set: 'saved_mural', then: [{ on: ['seng', 'priya'] }, 'seng.smirk|Of course I asked for it. My canteen, my wall. Nobody touch!', 'The mural stays. Priya bursts into tears in the storeroom, the good kind.'] },
    { t: 'Go with her to the discipline teacher and help her explain.', fx: { priya: 10, stress: 6, rep: 2 }, set: 'saved_mural', then: ['You explain together. The teacher is quiet for a long time.', '"Next time, ask first. ...The bridge is very good."', 'priya.smile|...I can\'t believe that worked.'] },
    { t: 'Tell her to keep quiet and hope nobody finds out.', fx: { priya: 2, stress: -2 }, then: ['priya.neutral|...Okay.', 'Nobody finds out. The school paints over it a week later. She doesn\'t draw for a while after that.'] },
  ] } },
  { on: [] },
  { evening: true },
  { go: 'ch2c' },
];

STORY.ch3 = [
  { title: 'Chapter', sub: 'Trial Exams', era: 'school', bg: 'classroom' },
  'August. Trial exams. The whole of Form 5 smells like Tiger Balm and panic.',
  { on: ['daniel'] },
  'daniel.sad|{bro}. I\'m going to fail Add Maths. Really fail. My mum said if I fail, no university. She\'s already crying and I haven\'t even failed yet.',
  'daniel.neutral|But... a guy from another school has the trial paper. Leaked. He\'s selling it for RM50. Want to split it?',
  { ch: { q: 'Daniel is desperate.', timer: 12, timeout: 1, opts: [
    { t: 'No. And you\'re not buying it either. We study together, every night, until the exam.', fx: { daniel: 10, stress: 10, rep: 4 }, set: 'school_honest_daniel', then: ['daniel.sad|Every night? ...Okay. Okay. If you\'re there.', 'Three weeks of Add Maths at your kitchen table. Your mum feeds him like he\'s her son.', 'He gets a C. He cries. Your mum cries. You might also cry.'] },
    { t: 'Don\'t buy it, Daniel. But it\'s your choice.', fx: { daniel: -2, stress: 2 }, then: ['daniel.neutral|...Yeah. Okay.', 'He doesn\'t buy it. He fails. He spends a month avoiding everyone.'] },
    { t: 'Report the seller to the teachers.', fx: { daniel: -10, rep: 6 }, set: 'school_reported', then: ['The school calls the police over the leak. Daniel\'s name comes up as someone who asked about it.', 'daniel.angry|You didn\'t even warn me. Five years, {bro}.'] },
  ] } },
  { bg: 'corridor', on: [], tension: true },
  'The next day, on your way to the toilet, you hear voices behind the stairwell. Vincent. And the boy from the other school who sells the paper.',
  '"...just one copy. And keep your mouth shut about who bought it."',
  'Money changes hands. Vincent folds a paper into his pocket.',
  { ch: { q: 'They haven\'t seen you.', timer: 9, timeout: 0, opts: [
    { t: 'Walk away fast before they see you.', fx: { stress: 4 }, set: 'saw_vin_buy', then: ['You don\'t understand why Vincent would buy a paper he doesn\'t need. Not yet.'] },
    { t: 'Step out. "Buying answers, Mr. Prefect?"', fx: { vin: 15, stress: 8 }, set: 'saw_vin_buy', then: [{ on: ['vincent'] }, 'vincent.smirk|Buying? I\'m confiscating evidence. I\'ll hand it to Encik Rahim. Obviously.', 'He smiles. He doesn\'t hand it to anyone.', { sfx: 'sting' }] },
  ] } },
  { tension: false },
  { go: 'ch3_frame' },
  { go: 'ch3b' },
];
STORY.ch3b = [
  { title: 'Chapter', sub: 'Graduation Night', era: 'school', bg: 'hall' },
  { on: [], bg: 'hall' },
  'November. Graduation Night. The school hall has been decorated with balloons that are already starting to sag.',
  'The DJ is a teacher. The music is from 2009. Everyone is having the best night of their lives anyway.',
  { on: ['vincent'] },
  W(s => s.flags.school_cleared, [
    'vincent.angry|Enjoy tonight. Out there in the real world, there\'s no Uncle Ah Seng and no Head Prefect to save you.',
    'vincent.smirk|See you there. I\'ll be waiting.',
    { sfx: 'sting' },
  ], [W(s => s.flags.school_suspended, [
    'vincent.smirk|Hey. No hard feelings about the suspension, right? These things happen.',
    'vincent.smile|Some people are just unlucky. See you in the real world.',
  ], [
    'vincent.smile|Hey. Good luck out there. You\'re alright, you know.',
  ])]),
  { on: [] },
  'Halfway through the night, you find Daniel and Vincent behind the hall. Daniel\'s fists are clenched.',
  { on: ['daniel', 'vincent'], tension: true },
  'daniel.angry|Say it again. Say it again, Vincent.',
  'vincent.smirk|I said your best friend is a cheat, and you\'re a clown. Which part was confusing?',
  { ch: { q: 'Daniel is about to throw the first punch. A teacher is fifty metres away.', timer: 8, timeout: 1, opts: [
    { t: 'Grab Daniel\'s arm. "He wants you to hit him. Don\'t give him that."', fx: { daniel: 8, vin: 4 }, then: ['daniel.angry|...', 'daniel.sad|...Fine. Fine.', 'vincent.smirk|Good dog.', 'You walk Daniel away before he changes his mind.'] },
    { t: 'Freeze.', fx: { daniel: -2, stress: 6 }, then: ['Daniel swings. Vincent steps back, and Daniel hits the wall instead. His knuckles bleed onto his graduation shirt.', { shake: true }, 'vincent.smile|Careful. That was almost assault.'] },
    { t: 'Step between them and snatch Vincent\'s notebook out of his pocket.', fx: { vin: 12, daniel: 10, stress: 4 }, set: 'notebook', then: [{ sfx: 'sting' }, 'The little notebook. Five years of names. And next to some of them, things nobody should know. Who failed. Whose parents are divorcing. Who cried in the toilet.', 'vincent.angry|Give. That. Back.', 'You drop it in the fish pond. Vincent stares at you like you just burned down his house.'] },
  ] } },
  { tension: false, on: [] },
  'Your friends are scattered around the hall. Your autograph book is still half empty.',
  { ch: { q: 'Who do you spend the last hour of Graduation Night with?', opts: [
    { t: 'Siti, organising everything as usual.', fx: { siti: 10 }, then: [{ on: ['siti'] }, 'siti.smile|Here. I wrote a whole page in your book. Don\'t read it now. Read it when you\'re old.', 'You read it on the bus home. It says: "Thank you for being brave when I needed someone. I\'ll pay it back one day."'] },
    { t: 'Priya, hiding near the stage with her sketchbook.', fx: { priya: 10 }, then: [{ on: ['priya'] }, 'priya.smile|I drew everyone tonight. Look. That\'s you. You\'re laughing.', 'She tears out the page and gives it to you. You keep it in your wallet for years.'] },
    { t: 'Kevin, starting a dance circle nobody asked for.', fx: { kevin: 10 }, then: [{ on: ['kevin'] }, 'kevin.laugh|Come on! Last chance to embarrass ourselves as children!', 'You dance terribly. He dances worse. Everyone joins in.'] },
    { t: 'Daniel, eating his fourth plate of curry puffs.', fx: { daniel: 10 }, then: [{ on: ['daniel'] }, 'daniel.sad|{bro}. Promise we stay friends. Even when we\'re old and boring.', 'daniel.laugh|Pinky promise. No take backs.'] },
  ] } },
  { on: [] },
  'At midnight, the teachers turn the lights on. Everybody groans. Everybody hugs.',
  'You walk out of the school gate for the last time.',
  { bg: 'hall', on: [] },
  'March 2017. SPM results day. The whole form is back in the hall one last time, holding envelopes.',
  W(s => s.stats.rep >= 40, ['You open yours. Straight As, except one B in Add Maths. Your mum screams so loud the principal looks over.'], ['You open yours. Good enough. Not great. Good enough to get out of Penang for university.']),
  W(s => s.flags.school_honest_daniel, [{ on: ['daniel'] }, 'daniel.laugh|{bro}. {bro}. I PASSED ADD MATHS. A C! A REAL C!', 'He lifts you off the ground in front of the whole hall.']),
  W(s => s.flags.school_suspended, ['Across the hall, Vincent opens his envelope, nods, and walks out without speaking to anyone. Straight As. Of course.'], ['Across the hall, Vincent opens his envelope. For once, he isn\'t smiling. Whatever is in there, it isn\'t what he planned.']),
  { on: [] },
  'That night, everyone scatters. University. Work. Different cities. The 5 Sains 1 group chat gets quieter every year.',
  { go: 'uni1' },
];

STORY.ch3_frame = [
  { on: [], bg: 'classroom', tension: true },
  'Two days later. Surprise bag check. The discipline teacher, Encik Rahim, walks down the rows with a prefect beside him.',
  'The prefect is Vincent.',
  { on: ['rahim', 'vincent'] },
  'Encik Rahim unzips your bag. Pulls out a folded paper. Holds it up so the whole class can see.',
  { sfx: 'sting', shake: true, flash: 'red' },
  'It\'s the leaked Add Maths trial paper.',
  { on: ['vincent'] },
  'vincent.shock|Wah. I can\'t believe it. Cheating. In 5 Sains 1.',
  'His face looks shocked. His eyes don\'t.',
  { on: [] },
  'The principal\'s office. Your parents are on their way. Somebody has said the word "expelled" out loud.',
  { on: ['rahim'] },
  'rahim.angry|Five years in this school. And now this. Do you know what this means for SPM? For your whole future?',
  { ch: { q: 'Encik Rahim: "Explain. Now."', timer: 10, timeout: 2, opts: [
    { t: 'It\'s not mine. Someone put it in my bag. And I think I know who.', fx: { stress: 8, vin: 6 }, then: ['"Accusing a prefect is very serious. You\'d better have proof."'] },
    { t: 'Stay calm. "Please check who was near my bag at recess."', fx: { stress: 4, rep: 2 }, then: ['"...Hm. Fair. Who was near the bag?"'] },
    { t: 'Panic. "I don\'t know! I don\'t know how it got there!"', fx: { stress: 14 }, then: ['"Everybody says that."'] },
  ] } },
  { fn: s => { s.tmp.def = 0; } },
  W(s => s.stats.seng >= 8, [{ on: ['seng'] }, 'The door bangs open. It\'s Uncle Ah Seng, still in his apron.', 'seng.angry|Cikgu! Uncle saw that prefect boy at the bags during recess. Opening, closing, opening, closing. I thought he was checking name tags!', { fn: s => s.tmp.def++, sfx: 'gasp' }]),
  W(s => s.flags.school_defended_siti, [{ on: ['siti'] }, 'siti.angry|Cikgu, I\'m Head Prefect. I keep the duty roster. Vincent wasn\'t on bag check today. He asked to swap in this morning. Only for this class.', { fn: s => s.tmp.def++ }]),
  W(s => s.flags.school_honest_daniel || s.stats.daniel >= 40, [{ on: ['daniel'] }, 'daniel.angry|Cikgu, they spent three weeks teaching me Add Maths at their kitchen table so I WOULDN\'T need that paper. Why would they buy it?!', { fn: s => s.tmp.def++ }]),
  W(s => s.flags.saw_vin_buy, [{ on: ['rahim', 'vincent'] }, 'you|Cikgu, on Tuesday I saw Vincent buy a copy behind the stairwell. Ask him where it is now.', 'vincent.shock|...', { fn: s => s.tmp.def++, sfx: 'gasp' }]),
  W(s => s.stats.kevin < 18, [
    { on: ['rahim', 'kevin'] },
    'Then Encik Rahim calls in one more witness. Kevin. Vincent walks him to the door with a hand on his shoulder.',
    'kevin.sad|Cikgu... I saw {name} talking to the guy from the other school. Last week. Behind the canteen.',
    { shake: true, sfx: 'gasp' },
    'It\'s true. You told the guy to get lost. Kevin doesn\'t say that part. He doesn\'t look at you either.',
    { fn: s => s.tmp.def-- },
  ], [W(s => s.stats.kevin >= 25, [
    { on: ['rahim', 'kevin'] },
    'Then Encik Rahim calls in one more witness. Kevin. He walks straight past Vincent without looking at him.',
    'kevin.angry|Cikgu, before you ask. Vincent came to me yesterday. He said if I tell you I saw {name} buying the paper, he\'ll get me into the prefect leadership camp.',
    'kevin.angry|I said no. {name} would never.',
    { sfx: 'sting', shake: true },
    { fn: s => s.tmp.def += 2 },
  ])]),
  W(s => s.tmp.def >= 2 || (s.tmp.def >= 1 && s.stats.rep >= 38), [
    { on: ['vincent'] },
    'Encik Rahim turns, very slowly, to look at Vincent.',
    'vincent.shock|...Cikgu, I... I was only...',
    'rahim.angry|Vincent. My office. Now. Your parents also.',
    { sfx: 'door', tension: false },
    'Vincent loses his prefect badge that afternoon. Your name is cleared in front of the whole school.',
    { fx: { rep: 6, vin: 15, stress: -10 }, set: 'school_cleared' },
    'On his way out, he stops at your desk.',
    'vincent.angry|You think this is over? It\'s not. It\'s never over.',
    { shake: true },
  ], [
    'Nobody can prove anything. Encik Rahim sighs.',
    '"One week suspension. And it goes in your record."',
    { sfx: 'sadEnd', tension: false },
    { fx: { rep: -8, stress: 20, vin: -5 }, set: 'school_suspended' },
    'A week at home, staring at the ceiling. When you come back, Vincent smiles at you in the corridor. A small smile. Like he won something.',
  ]),
];

// ================= PART TWO: UNIVERSITY =================
STORY.uni1 = [
  { title: 'Chapter', sub: 'Orientation Week', era: 'uni', bg: 'unihouse' },
  'September 2017. Kuala Lumpur. Taman Ilmu University. Your first week away from home.',
  'You\'re renting a room in an old terrace house near campus, with two strangers.',
  { on: ['hana'] },
  'hana.laugh|Hi! Hana. Film. From Kota Kinabalu. I already ate your Maggi, sorry, I\'ll buy you more.',
  { on: ['hana', 'marcus'] },
  'marcus.neutral|...Marcus. Engineering. I fixed the wifi. Please don\'t touch the router.',
  { ch: { q: 'Your new housemates.', opts: [
    { t: 'Laugh. "You owe me two packets, Hana."', fx: { hana: 8 }, then: ['hana.laugh|Deal! I like you already.'] },
    { t: 'Ask Marcus to teach you the secrets of the router.', fx: { marcus: 8 }, then: ['marcus.smile|...Nobody has ever asked me that. Okay. Sit down. This will take an hour.'] },
    { t: 'Nod and go straight to your room.', fx: { hana: -2, marcus: -2 }, then: ['Through the wall, you hear Hana say, "Mysterious one." Marcus says, "Or tired."'] },
  ] } },
  { on: [], bg: 'campus', tension: true },
  'Orientation night. 11 p.m. The seniors march all the first-years onto the dark field behind the hostels.',
  { on: ['vincent'] },
  'And holding the megaphone, in a crisp orientation-committee T-shirt, is someone you know.',
  W(s => s.flags.school_cleared || s.flags.notebook, ['vincent.angry|...You. Of all the universities in Malaysia.'], ['vincent.smirk|Well, well. 5 Sains 1 sends its best. Welcome to university.']),
  'Same scholarship. Same city. Same campus. Same smile.',
  'vincent.neutral|Tradition, first-years. Everyone crawls across the field. Last one across sings the university anthem. Alone. On stage.',
  { on: ['vincent', 'marcus'] },
  'Marcus is shaking. He has asthma, and the field is a swamp.',
  'marcus.sad|I... I can\'t crawl through that. My inhaler is at the house.',
  'vincent.smirk|Then you can sing. Twice.',
  { ch: { q: 'Two hundred first-years are watching.', timer: 10, timeout: 2, opts: [
    { t: 'Step forward. "He has asthma. He\'s not crawling, and he\'s not singing."', fx: { vin: 12, marcus: 12, rep: 3 }, set: 'uni_stood', then: [{ on: ['hana', 'vincent'] }, 'Before Vincent can answer, Hana steps up beside you.', 'hana.angry|Same. Film us if you want, seniors. I\'m a film student. I\'ll film you back.', 'One senior lowers his phone. Then another. The "tradition" falls apart in two minutes.', 'vincent.angry|You just made a lot of enemies tonight.', { shake: true, sfx: 'sting' }] },
    { t: 'Crawl next to Marcus and keep him calm. Get him across together.', fx: { marcus: 10, stress: 8 }, then: ['Mud in your ears, your mouth, your shoes. Marcus wheezes the whole way. You make it across last, together.', 'You sing the anthem together, terribly. Two hundred people cheer anyway.'] },
    { t: 'Do what you\'re told. It\'s one night.', fx: { marcus: -6, stress: 6 }, set: 'marcus_hurt', then: ['You crawl. Behind you, Marcus collapses halfway, gasping.', { shake: true, sfx: 'alarm' }, 'Someone calls an ambulance. Orientation ends early. Nobody says Vincent\'s name.'] },
  ] } },
  { tension: false, bg: 'unihouse', on: ['hana', 'marcus'] },
  'Back at the house, 2 a.m. Three mugs of Milo. Three people who were strangers this morning.',
  W(s => s.flags.uni_stood, ['marcus.smile|Nobody has ever done that for me. Ever.'], [W(s => s.flags.marcus_hurt, ['marcus.sad|...It\'s fine. I\'m fine. Can we not talk about it.'], ['marcus.smile|We made it. Muddy. But we made it.'])]),
  'hana.smile|Okay. Rule one of this house. Nobody fights alone.',
  { on: [] },
  'Everyone goes to bed. Except you. You end up on the front porch, too wired to sleep. You\'re not the only one.',
  { ch: { q: 'Who is out on the porch with you?', opts: [
    { t: 'Hana, wrapped in a batik sarong, filming the street lamps.', then: [{ on: ['hana'] }, 'hana.smile|Can\'t sleep? Me neither. You were brave tonight. ...Stupid. But brave.', { ch: { q: 'She shifts over to make room on the step.', opts: [
      { t: 'Sit close enough that your shoulders touch.', fx: { hana: 8 }, set: 'ufl_hana', then: ['hana.blush|...Okay. This is a nice shot. Don\'t move.', 'She films the street lamps for ten more minutes. Her camera is pointed at the road. Her eyes aren\'t.'] },
      { t: '"Brave and stupid. My two best qualities."', fx: { hana: 4 }, then: ['hana.laugh|Three. You also have very good Maggi.'] },
    ] } }] },
    { t: 'Marcus, fixing a fan that isn\'t broken.', then: [{ on: ['marcus'] }, 'marcus.neutral|I fix things when I can\'t stop thinking. ...Thank you. For tonight. I don\'t know how to say it better.', { ch: { q: 'He doesn\'t look up from the fan.', opts: [
      { t: 'Hold the torch for him. Stay until the fan is "fixed".', fx: { marcus: 8 }, set: 'ufl_marcus', then: ['It takes him forty minutes to fix nothing. Neither of you minds.', 'marcus.blush|...It works now. It always worked. Goodnight.'] },
      { t: '"You don\'t have to say anything. Housemates."', fx: { marcus: 4 }, then: ['marcus.smile|Housemates.'] },
    ] } }] },
    { t: 'Nobody. Just you and the frogs.', fx: { stress: -3 }, then: ['The frogs are very loud. You decide KL is going to be all right.'] },
  ] } },
  { on: [] },
  { evening: true },
  { go: 'uni2' },
];

STORY.uni2 = [
  { title: 'Chapter', sub: 'The Flood', era: 'uni', bg: 'lab' },
  'March 2018. Midnight. Marcus has spent four months building a flood-warning sensor for his project. It\'s due at 9 a.m.',
  'You and Hana are keeping him company in the basement lab with banana leaf rice in plastic bags.',
  { on: ['marcus'] },
  'marcus.smile|If this works, it texts every phone in a neighbourhood when the river rises. My grandma\'s village floods every year. Nobody ever warns them.',
  { sfx: 'thunder', shake: true },
  'Outside, it has been raining for six hours straight.',
  'Then Marcus\'s sensor beeps. Once. Twice. Then it won\'t stop.',
  'marcus.shock|...That\'s not a test. That\'s us. The water\'s rising. Here.',
  { bg: 'labflood', dark: true, sfx: 'alarm', tension: true },
  'The power cuts out. Water is pouring down the stairwell. It\'s already at your ankles. It\'s cold, and it\'s rising fast.',
  { ch: { q: 'The basement is flooding.', timer: 8, timeout: 2, opts: [
    { t: 'Grab Hana and Marcus and get to the stairs. Now.', fx: { stress: 6 }, then: ['marcus.sad|My project! Four months!', 'You don\'t let go of his arm.'] },
    { t: 'Save the sensor first. Thirty seconds.', fx: { marcus: 12, stress: 12 }, set: 'saved_sensor', then: ['You rip the sensor off the bench and stuff it inside your shirt. The water is at your knees.'] },
    { t: 'Freeze.', fx: { stress: 14 }, then: ['Hana grabs your arm and drags you. You don\'t remember moving.'] },
  ] } },
  'At the top of the stairs, the water is at your waist. The door won\'t open. Something heavy has fallen against it on the other side.',
  { on: ['hana'] },
  'hana.shock|It\'s stuck! It\'s STUCK!',
  { ch: { q: 'The water keeps rising.', timer: 8, timeout: 1, opts: [
    { t: 'Throw your shoulder against the door with everything you have.', fx: { stress: 8 }, then: [{ shake: true, sfx: 'crash' }, 'Once. Twice. On the third try, it gives. You fall out into the corridor, coughing.'] },
    { t: 'Call 999 and keep everyone calm until help comes.', fx: { rep: 4, hana: 4 }, then: ['You call. You talk. You make Marcus count backwards from a hundred. At forty-one, the fire brigade breaks the door open.'] },
    { t: 'Smash the window above the door with the fire extinguisher.', fx: { hana: 6, marcus: 6 }, then: [{ sfx: 'crash', shake: true }, 'Glass everywhere. You push Hana through first, then Marcus, then climb out last, cutting your palm.'] },
  ] } },
  { dark: false, tension: false, bg: 'unihouse', on: ['hana', 'marcus'] },
  '3 a.m. Back at the house, wrapped in fire brigade blankets. Hana is shaking. Marcus hasn\'t said a word.',
  W(s => s.flags.saved_sensor, ['Marcus finally speaks, holding the muddy sensor like a baby.', 'marcus.sad|It worked. It warned us. It actually... worked.'], ['marcus.sad|Four months. Gone. But we\'re alive. I keep telling myself that.']),
  { on: [], sfx: 'msgIn' },
  'Your phone buzzes. Daniel, from Penang.',
  'Daniel: "{bro} I SAW THE NEWS. KL FLOOD. ARE YOU OKAY?? ANSWER ME"',
  { ch: { q: 'Daniel is panicking 300 kilometres away.', opts: [
    { t: 'Video call him right now.', fx: { daniel: 8 }, then: [{ on: ['daniel'] }, 'daniel.sad|{bro}. Don\'t ever scare me like that again. Promise.', 'daniel.laugh|...Also, you look like a drowned cat.'] },
    { t: '"I\'m fine. Go to sleep."', fx: { daniel: 2 }, then: ['Daniel: "you are NOT fine. calling you at 8am. pick up."'] },
  ] } },
  { on: ['hana', 'marcus'] },
  '4 a.m. Nobody can sleep. Three people, one sofa, two fire brigade blankets.',
  { ch: { q: 'Two blankets. Three people.', opts: [
    { t: 'Share with Hana.', fx: { hana: 8 }, set: 'ufl_hana', then: ['Hana falls asleep on your shoulder in the middle of a sentence. You don\'t move for two hours. Your arm dies. Worth it.'] },
    { t: 'Share with Marcus.', fx: { marcus: 8 }, set: 'ufl_marcus', then: ['Marcus sits stiff as a plank for ten minutes. Then he whispers, "Your heart is beating very fast." ...So is his.'] },
    { t: 'Give them both the blankets. You\'re fine.', fx: { hana: 3, marcus: 3, stress: 3 }, then: ['You shiver until sunrise. They both pretend not to notice, and both secretly put a blanket over you when you fall asleep.'] },
  ] } },
  { on: [] },
  { evening: true },
  { go: 'uni2b' },
];

STORY.uni2b = [
  { title: 'Chapter', sub: 'The Debate', era: 'uni', bg: 'debate' },
  'Second year. The inter-varsity debate final is in the main hall. Four hundred people. A live stream. Trophies the size of a toddler.',
  { on: ['nurin'] },
  'nurin.neutral|You\'re {name}, right? The one from orientation night. I\'m Nurin. Law. Debate captain. My third speaker has food poisoning, and I need someone who isn\'t scared of Vincent.',
  'nurin.angry|He\'s captain of the other team. He\'s also my ex. Don\'t ask.',
  { ch: { q: 'She\'s holding out the speaker card.', opts: [
    { t: 'Take the card. "I\'m not scared of Vincent."', fx: { nurin: 8 }, then: ['nurin.smile|Good. You\'re hired.'] },
    { t: '"Your ex? This is going to be a bloodbath." Take it anyway.', fx: { nurin: 5, stress: 3 }, then: ['nurin.laugh|Oh, absolutely. That\'s why it\'s fun.'] },
  ] } },
  { on: ['vincent', 'nurin'], tension: true },
  'In the prep room, five minutes before the final, Vincent leans in the doorway.',
  'vincent.smirk|Nurin. Still collecting strays? Tell them how you choke in finals. Or should I?',
  'nurin.sad|...',
  'For the first time, you see her hands shake.',
  { ch: { q: 'Five minutes to the final.', timer: 10, timeout: 2, opts: [
    { t: 'Step between them. "Get out. We have prep."', fx: { vin: 8, nurin: 8 }, then: ['vincent.angry|Enjoy losing.', 'He leaves. Nurin breathes out like it\'s the first time in a year.'] },
    { t: 'Take her hands. "Look at me, not him."', fx: { nurin: 12 }, set: 'ufl_nurin', then: [{ on: ['nurin'] }, 'nurin.blush|...Okay. Okay. You\'re very calm for someone who has never debated.', 'You\'re not calm. You\'re just holding very still.'] },
    { t: 'Say nothing.', fx: { nurin: -4, stress: 6 }, then: ['Vincent smiles and leaves. Nurin stares at the wall until they call your names.'] },
  ] } },
  { tension: false, on: ['nurin'] },
  'The motion: "This House believes ambition matters more than kindness." Your side argues kindness. Vincent, of course, argues ambition.',
  { ch: { q: 'Your closing speech. Four hundred people. One minute.', timer: 15, timeout: 2, opts: [
    { t: 'Tell the story of orientation night. Marcus. The field. Nobody fights alone.', fx: { rep: 6, nurin: 6 }, set: 'debate_won', then: ['The hall goes silent. Then it explodes. The judges vote 3 to 0.', { sfx: 'applause' }] },
    { t: 'Take Vincent\'s argument apart, point by point.', fx: { rep: 4, nurin: 4, vin: 4 }, set: 'debate_won', then: ['It\'s surgical. From her seat, Nurin mouths "marry me" as a joke. Probably a joke. The judges vote 2 to 1.', { sfx: 'applause' }] },
    { t: 'Freeze.', fx: { stress: 8 }, then: ['Your mind goes blank. Nurin stands up and finishes for you, brilliantly. You lose 2 to 1. She hugs you anyway.'] },
  ] } },
  { bg: 'campus', on: ['nurin'] },
  'Afterwards, Nurin finds you on the steps outside the hall.',
  'nurin.neutral|He kept a notebook of my mistakes. Did you know that? Two years. Every time I was late, every time I was wrong. I thought that was what love looked like.',
  { ch: { q: 'She\'s looking at the car park lights, not at you.', opts: [
    { t: '"That isn\'t love. Someone who loves you keeps track of what you get right."', fx: { nurin: 10 }, set: 'ufl_nurin', then: ['nurin.blush|...Okay. Where were you two years ago?', 'She leans her head on your shoulder. Neither of you moves until the hall lights go off.', { sfx: 'heart' }] },
    { t: '"He did that to me too. In Form 5."', fx: { nurin: 6, vin: 2 }, then: ['nurin.shock|...The notebook? The SAME notebook?', 'You both laugh until security asks you to leave the steps.'] },
    { t: 'Walk her to the bus stop. Some things need time.', fx: { nurin: 4 }, then: ['At the bus stop she says, "Thank you for not saying anything clever." It\'s the nicest thing anyone has said to you all week.'] },
  ] } },
  { on: [] },
  { evening: true },
  { go: 'uni3' },
];

STORY.uni3 = [
  { title: 'Chapter', sub: 'The Startup', era: 'uni', bg: 'cowork' },
  'Second year. Ryan Lee is the most famous student on campus. Business major. Startup founder. Has given a TED-style talk. Twice.',
  { on: ['ryan'] },
  'ryan.smile|You\'re {name}, right? The one who stood up at orientation. And survived the flood. I need people like you.',
  'ryan.smirk|My app helps hawkers take orders online. Investors are coming next month. I need a product manager. Equity. Glory. Free kopi.',
  { ch: { q: 'Ryan is very, very persuasive.', opts: [
    { t: 'I\'m in.', fx: { ryan: 10 }, set: 'startup', then: ['ryan.laugh|Knew it. We\'re going to change Malaysia. Or at least Jalan Alor.'] },
    { t: 'Only if Hana shoots the pitch video and Marcus builds it properly.', fx: { ryan: 6, hana: 6, marcus: 6 }, set: 'startup', then: ['ryan.smile|A team. Even better.'] },
    { t: 'Not interested.', fx: { ryan: -4 }, then: ['ryan.neutral|Your loss. The door\'s open if you change your mind.'] },
  ] } },
  W(s => s.flags.startup, [
    { on: [] },
    'Three months of 2 a.m. coding, terrible pizza, Hana\'s camera and Marcus\'s server. The app works. Barely. Forty-three hawkers use it.',
    { on: ['ryan'] },
    'The night before the investor pitch, Ryan closes the laptop and looks at you.',
    'ryan.neutral|Forty-three users is nothing. Investors want growth. I\'m putting "4,300" on the slide. A typo. Everyone does it.',
    { ch: { q: 'Ryan wants to fake the numbers.', timer: 12, timeout: 1, opts: [
      { t: 'No. We show the real numbers, and we show why they\'ll grow.', fx: { ryan: -2, rep: 6 }, then: ['ryan.angry|Then we lose. Thanks a lot.', 'ryan.sad|...No. You\'re right. I hate that you\'re right.'] },
      { t: 'It\'s one slide. Fine.', fx: { ryan: 6 }, set: 'faked', then: ['ryan.smile|That\'s why I like you.'] },
    ] } },
    { bg: 'meeting', on: ['vincent'], tension: true },
    'Pitch day. The investor walks in with an intern carrying his laptop. The intern is Vincent.',
    'vincent.smirk|Small world. I did a little homework on your app last night.',
    W(s => s.flags.faked, [
      'vincent.smile|4,300 users? Funny. I counted forty-three. I have screenshots.',
      { shake: true, sfx: 'sadEnd' },
      'The investor closes his folder. The meeting lasts four minutes.',
      'A week later, the startup is dead, and Ryan\'s name is a joke in every business class.',
      { set: 'startup_dead', fx: { stress: 12 } },
    ], [
      'vincent.neutral|Forty-three users. Honest. How... quaint.',
      'The investor leans forward. "Forty-three hawkers, and they use it every day? Tell me more."',
      'He doesn\'t invest. But he gives Ryan his card: "Come back in a year." Ryan hugs you so hard in the lift that the doors close twice.',
      { set: 'startup_alive', fx: { ryan: 10, rep: 4 } },
    ]),
    { tension: false },
  ], [
    { on: [], bg: 'campus' },
    'You hear about it later. Ryan\'s pitch. Vincent, interning for the investor. Ryan\'s startup, dead in four minutes.',
    'Somehow, it always comes back to Vincent.',
  ]),
  W(s => s.flags.startup, [
    { on: ['ryan'], bg: 'cowork' },
    'A week later. 2 a.m. The coworking space is empty except for you and Ryan.',
    W(s => s.flags.startup_dead, ['ryan.sad|Everyone\'s gone. The investors, the hawkers, my "friends". Why are you still here?'], ['ryan.laugh|...We actually did it. Sort of. Come up to the roof. I want to show you something.']),
    { ch: { q: 'KL is glittering below you.', opts: [
      { t: '"Because I like you. Not the founder. You."', fx: { ryan: 12 }, set: 'ufl_ryan', then: ['ryan.blush|...Nobody has ever said "not the founder" before.', 'He laughs, then stops laughing. He leans in slowly, giving you every chance to step back. You don\'t.', { sfx: 'heart' }, 'It\'s your first kiss in KL. It tastes like terrible kopi. It\'s perfect.'] },
      { t: '"Because we\'re a team."', fx: { ryan: 5 }, then: ['ryan.smile|A team. Yeah. ...Okay. I can work with that.'] },
      { t: '"Because I left my charger here."', fx: { ryan: 1 }, then: ['ryan.laugh|Wow. Romantic. Your charger is under the pizza box.'] },
    ] } },
  ]),
  { on: ['hana'], bg: 'unihouse' },
  'Hana needs an actor for her short film. The lead quit. The scene is a love confession in the rain. The rain is a garden hose held by Marcus.',
  'hana.blush|It\'s acting. It\'s just acting. Look at me and say the line. ...Why are my ears hot.',
  { ch: { q: 'Marcus turns on the hose. Action.', opts: [
    { t: 'Say the line like you mean it. Maybe you do.', fx: { hana: 10 }, set: 'ufl_hana', then: ['You say it. She forgets to say "cut". Marcus runs out of water pressure. Nobody moves.', 'hana.blush|...That was take one. We\'re keeping take one.'] },
    { t: 'Laugh through every single take.', fx: { hana: 3 }, then: ['Fourteen takes. You laugh in all of them. She uses take nine and calls it "a bold choice".'] },
  ] } },
  { on: [] },
  { evening: true },
  { go: 'uni3b' },
];

STORY.uni3b = [
  { title: 'Chapter', sub: 'Valentine\'s Week', era: 'uni', bg: 'campus' },
  'February 2020. Every Valentine\'s Day, the Student Union sells roses for RM5. You can send one with a note. No name needed.',
  'Half the campus pretends not to care. The other half has already bought ten.',
  { ch: { q: 'You have RM5 and one rose.', opts: [
    { t: 'Send it to Hana.', req: s => s.met.hana, fx: { hana: 8 }, set: 'ufl_hana', fn: s => { s.flags.rose_to = 'hana'; } },
    { t: 'Send it to Ryan.', req: s => s.met.ryan, fx: { ryan: 8 }, set: 'ufl_ryan', fn: s => { s.flags.rose_to = 'ryan'; } },
    { t: 'Send it to Marcus.', req: s => s.met.marcus, fx: { marcus: 8 }, set: 'ufl_marcus', fn: s => { s.flags.rose_to = 'marcus'; } },
    { t: 'Send it to Nurin.', req: s => s.met.nurin, fx: { nurin: 8 }, set: 'ufl_nurin', fn: s => { s.flags.rose_to = 'nurin'; } },
    { t: 'Nobody. Roses are a scam. Buy roti canai instead.', fx: { stress: -2 } },
  ] } },
  { fn: s => { s.tmp.admirer = pickUniLove(s); } },
  'That afternoon, a rose lands on YOUR desk. No name. Just a note: "Since orientation night."',
  { on: ['vincent'], tension: true },
  'At 5 p.m., the campus radio crackles to life. Guess who runs it this year.',
  'vincent.smirk|Good evening, Taman Ilmu! Special Valentine\'s segment. I\'ll be reading some anonymous notes. And maybe... revealing a few names.',
  'vincent.smile|This one is for {name}. "Since orientation night." How sweet. The Student Union keeps receipts, you know. And the sender is...',
  { sfx: 'heartbeat' },
  { ch: { q: 'The whole campus is listening.', timer: 8, timeout: 1, opts: [
    { t: 'Run to the radio room and grab the mic.', fx: { vin: 8, rep: 4 }, set: 'grabbed_mic', then: [{ sfx: 'crash', shake: true }, 'You burst in. You grab the mic. "Whoever sent it, you get to say it yourself. Not him."', 'vincent.angry|You can\'t just—', 'The campus radio plays nothing but static for ten seconds. Then a hundred students start clapping in the corridor.'] },
    { t: 'Let him say it.', fn: s => { s.stats[s.tmp.admirer] -= 4; }, then: [{ sayFn: s => ['vincent', 'smirk', s.tmp.admirer === 'hana' ? '...Hana from Film! Awww.' : s.tmp.admirer === 'ryan' ? '...Ryan Lee! The famous founder himself!' : s.tmp.admirer === 'nurin' ? '...Nurin from Law! My ex! Well, well. Moving on, are we?' : '...Marcus from Engineering! Who knew he had feelings!'] }, 'Somewhere across campus, someone wants to disappear into the floor.'] },
    { t: 'Turn the radio off and walk away.', fx: { stress: 4 }, then: ['You never hear the name. But by dinner, the whole campus has.'] },
  ] } },
  { tension: false, bg: 'campus' },
  { onFn: s => [s.tmp.admirer] },
  { sayFn: s => [s.tmp.admirer, 'blush', s.tmp.admirer === 'hana' ? 'So. Yeah. It was me. I was going to tell you in a cool way. With a drone shot.' : s.tmp.admirer === 'ryan' ? 'Okay, yes, it was me. I pitch to investors every week and I couldn\'t sign a two-word note.' : s.tmp.admirer === 'nurin' ? 'Fine. Me. I wrote a closing argument for a three-word note. It was very persuasive in my head.' : 'It was me. I wrote forty drafts. The note was two words. Please say something.'] },
  { ch: { q: 'They\'re waiting for an answer under the field lights.', opts: [
    { t: 'Take their hand. "Since orientation night for me too."', fxFn: s => ({ [s.tmp.admirer]: 12 }), fn: s => { s.flags['ufl_' + s.tmp.admirer] = true; }, then: [{ sfx: 'heart' }, 'Somebody\'s speaker is playing a slow song. You end up dancing on the field, badly, in your slippers.'] },
    { t: '"Can we take it slow?"', fxFn: s => ({ [s.tmp.admirer]: 5 }), then: [{ sayFn: s => [s.tmp.admirer, 'smile', 'Slow is good. Slow I can do.'] }] },
    { t: '"I think I like someone else."', req: s => s.flags.rose_to && s.flags.rose_to !== s.tmp.admirer, fxFn: s => ({ [s.tmp.admirer]: -8, [s.flags.rose_to]: 6 }), then: [{ sayFn: s => [s.tmp.admirer, 'sad', 'Oh. ...Yeah. I kind of knew. I just wanted to say it once.'] }, 'It hurts to watch them walk away. It\'s still the honest thing.'] },
  ] } },
  W(s => UNI_LI.filter(id => s.flags['ufl_' + id]).length >= 2, [
    { fn: s => { s.tmp.jealous = UNI_LI.filter(id => s.flags['ufl_' + id] && id !== s.tmp.admirer)[0] || UNI_LI.filter(id => s.flags['ufl_' + id])[1]; } },
    { onFn: s => [s.tmp.jealous] },
    'Across the field, someone has been watching the whole time.',
    { sayFn: s => [s.tmp.jealous, 'sad', 'Wow. Okay. I guess the blanket, the porch, all of it... I guess I read it wrong.'] },
    { ch: { q: 'You can\'t keep everyone.', opts: [
      { t: 'Run after them and explain.', fx: { stress: 8 }, fn: s => { s.stats[s.tmp.jealous] += 4; s.stats[s.tmp.admirer] -= 6; }, then: ['You catch them at the gate. You explain badly. They listen anyway. Behind you, the field lights switch off.'] },
      { t: 'Let them go. You made your choice tonight.', fn: s => { s.stats[s.tmp.jealous] -= 8; delete s.flags['ufl_' + s.tmp.jealous]; }, then: ['The house is very quiet at breakfast for a week. Then, slowly, it isn\'t.'] },
    ] } },
  ]),
  { on: [] },
  { evening: true },
  { go: 'uni4' },
];

STORY.uni4 = [
  { title: 'Chapter', sub: 'Breaking Point', era: 'uni', bg: 'unihouse' },
  'Third year. Exam season. The house is quiet in the bad way.',
  'Marcus hasn\'t been to class for two weeks.',
  { on: ['marcus'] },
  'marcus.sad|My dad lost his job. The family needs money. I\'m quitting. I\'ll work at my uncle\'s workshop in Ipoh. It\'s fine.',
  'It is not fine. He has the best grades in his course.',
  { ch: { q: 'Marcus is already packing.', opts: [
    { t: 'Help him apply for the emergency scholarship tonight. All night if you have to.', fx: { marcus: 12, stress: 10 }, set: 'marcus_stays', then: ['You write. He fixes your grammar. Hana makes coffee. At 6 a.m., you hit submit.', 'Three weeks later: approved. Full fees. Marcus reads the email four times and then cries into the sofa.'] },
    { t: 'Start a crowdfund. Hana films his story.', fx: { marcus: 8, hana: 6 }, set: 'marcus_stays', then: ['Hana\'s video gets 200,000 views in a weekend. Strangers pay his fees in four days. Marcus is mortified. And staying.'] },
    { t: 'Respect his choice. Help him pack.', fx: { marcus: 2 }, then: ['You drive him to the bus station. He waves until the bus turns the corner. The house feels bigger after that.'] },
  ] } },
  { on: ['hana'], bg: 'lab', tension: true },
  'Two days before final-year submissions, Hana runs into the house white as paper.',
  'hana.shock|My film. It\'s gone. The whole folder on the faculty drive. Deleted. Eighteen months of footage.',
  'The drive log shows one login at 3:12 a.m. A student-council admin account. There are only three of those. One belongs to Vincent.',
  { ch: { q: 'Submissions close in 48 hours.', timer: 10, timeout: 2, opts: [
    { t: 'Stay up both nights helping her rebuild it from her phone backups.', fx: { hana: 12, stress: 14 }, set: 'saved_film', then: ['Phone clips, old drafts, a hard disk from her cupboard. You both sleep four hours in two days.', 'hana.sad|It\'s not the same film. ...It might be a better one.'] },
    { t: 'Storm into the student-council office and confront Vincent.', fx: { vin: 10, hana: 6, stress: 8 }, then: [{ on: ['vincent'] }, 'vincent.smile|An admin account? Anyone could have used it. Prove it was me. Go on.', 'You can\'t. Not yet. He knows it.', { on: ['hana'] }, 'hana.angry|Leave it. I\'ll shoot it again. Faster. Angrier.'] },
    { t: 'Report it to the faculty with the drive log.', fx: { rep: 4, hana: 4 }, then: ['The faculty "investigates". The account is "shared". Nobody is punished. But Hana gets a two-week extension.'] },
  ] } },
  { tension: false },
  { on: [], bg: 'campus' },
  'The night before your last paper, you can\'t sleep. You walk to the empty field where orientation happened two years ago.',
  { fn: s => { s.tmp.uniLove = pickUniLove(s); } },
  { onFn: s => [s.tmp.uniLove] },
  W(s => s.tmp.uniLove === 'ryan', [
    'Ryan is already there, lying on the grass, looking at the sky.',
    'ryan.neutral|Couldn\'t sleep either?',
    W(s => s.flags.startup_dead, ['ryan.sad|Everyone thinks I\'m a fraud now. Maybe I am. But you never said "I told you so". Not once.'], [W(s => s.flags.startup, ['ryan.smile|One year. The investor said come back in one year. We\'re going back. You and me.'], ['ryan.smile|You know you\'re the only person on this campus who never asked me for anything?'])]),
  ]),
  W(s => s.tmp.uniLove === 'hana', [
    'Hana is already there, filming the moon with her old camera.',
    'hana.neutral|Couldn\'t sleep either? Come. Be in my shot.',
  ]),
  W(s => s.tmp.uniLove === 'nurin', [
    'Nurin is already there, sitting on the bleachers with her debate trophy, using it as a cup holder.',
    'nurin.neutral|Couldn\'t sleep either? Sit. I\'ll let you hold the trophy.',
  ]),
  W(s => s.tmp.uniLove === 'marcus', [
    'Marcus is already there, sitting on the bleachers with two cans of 100 Plus.',
    'marcus.neutral|I brought two. I had a feeling you\'d come. ...That sounds weird. I just had a feeling.',
  ]),
  { ch: { q: 'The field is very quiet.', opts: [
    { t: 'Lie down next to them. Say what you\'ve been feeling for months.', fxFn: st => ({ [st.tmp.uniLove]: 14 }), fn: st => { st.flags['uni_fl_' + st.tmp.uniLove] = true; st.flags.uni_fl = true; st.flags.uni_love_id = st.tmp.uniLove; }, then: [{ sayFn: st => [st.tmp.uniLove, 'blush', st.tmp.uniLove === 'ryan' ? '...I was hoping you\'d say that. Since the flood, actually.' : st.tmp.uniLove === 'nurin' ? '...I had a rebuttal ready for every argument except this one.' : st.tmp.uniLove === 'marcus' ? '...I calculated the odds of you saying that. They were very low. I am very bad at maths tonight.' : '...Oh. Okay. I\'ve rehearsed this in my head so many times, and none of them were this good.'] }, { sfx: 'heart' }, 'The sky is huge. Neither of you says anything for a long time. Then you kiss, and it feels like the end of being a teenager.'] },
    { t: 'Just sit together. Some things don\'t need saying.', fxFn: st => ({ [st.tmp.uniLove]: 6 }), then: ['You sit until the sky goes grey. It\'s the best night of the year, and nothing happens at all.'] },
    { t: 'Go back. You have an exam.', fx: { rep: 2 }, then: ['You get an A. You don\'t remember a single question.'] },
  ] } },
  { on: [] },
  { evening: true },
  { go: 'uni4b' },
];

STORY.uni5 = [
  { title: 'Chapter', sub: 'Convocation', era: 'uni', bg: 'convo' },
  'August 2021. Convocation. Your parents are here. Your mum has already cried twice, and the ceremony hasn\'t started.',
  { on: ['mum'] },
  'mum.laugh|Stand straight! No, don\'t smile like that. Smile PROPERLY!',
  { on: ['vincent'] },
  'Vincent walks past in his robe and gold sash. First Class Honours. Vice-Chancellor\'s list. Of course.',
  'vincent.smirk|Congratulations, {name}. School. University. You know what I\'ve learned? People like you peak early. I\'m patient.',
  'vincent.neutral|See you in the real world. Again.',
  { sfx: 'sting' },
  { ch: { q: 'Vincent is waiting for a reaction.', opts: [
    { t: '"I\'ll be ready."', fx: { vin: 6 }, then: ['vincent.smile|No. You won\'t.'] },
    { t: 'Ignore him. Hug your mum.', fx: { stress: -6 }, then: ['He hates that more than anything you could have said.'] },
  ] } },
  { on: ['hana', 'marcus'] },
  W(s => s.flags.marcus_stays, ['Marcus walks across the stage. Engineering. First Class. He points at you and Hana from the stage, and the whole hall turns around.', 'marcus.laugh|NOBODY FIGHTS ALONE!'], ['Marcus isn\'t on stage. He sends a photo from the workshop in Ipoh: a thumbs-up, covered in grease. "Proud of you. Both of you."']),
  'hana.smile|London. Film school. I leave in two weeks. Don\'t you dare cry. ...Okay. You can cry a bit.',
  W(s => s.flags.uni_fl, [
    { fn: s => { s.tmp.uniLove = s.flags.uni_love_id; } },
    { on: [], bg: 'campus' },
    'That night, the field again. One last time.',
    { onFn: s => [s.tmp.uniLove] },
    { sayFn: s => s.tmp.uniLove === 'ryan' ? ['ryan', 'sad', 'Singapore. A real job. It starts Monday. I keep thinking about asking you to come. And I keep thinking you shouldn\'t.'] : s.tmp.uniLove === 'nurin' ? ['nurin', 'sad', 'I got my pupillage in KL. You\'re going home to Penang. Four hours. I\'ve argued harder cases. I just don\'t know if I can win this one.'] : s.tmp.uniLove === 'marcus' ? ['marcus', 'sad', s.flags.marcus_stays ? 'Munich. A master\'s scholarship. Three years. I said yes before I remembered you. Then I remembered you.' : 'Ipoh is only two hours away. But my life there is grease and night shifts, and yours is just starting. I don\'t want to be the thing that holds you back.'] : ['hana', 'sad', 'London is very far. And we\'re very young. I keep doing the maths, and it never works out.'] },
    { ch: { q: 'This is the last night before everything changes.', opts: [
      { t: 'Let them go. Kiss them goodbye like the end of a movie.', set: 'uni_love', then: [{ sfx: 'heart' }, 'You don\'t promise anything. That\'s what makes it hurt.', { sfx: 'sadEnd' }] },
      { t: 'Promise to try long distance.', set: 'uni_love', then: ['It lasts eight months. Then the calls get shorter. Then they stop. Nobody does anything wrong. It just ends.'] },
      { t: 'Make a deal: "If we\'re both still single in ten years, we find each other."', set: 'uni_love', fn: s => { s.flags.uni_promise = true; }, then: [{ sayFn: s => [s.tmp.uniLove, 'blush', '...Deal. Ten years. If we\'re both still idiots.'] }, 'You shake on it like a business deal. Then you both laugh. Then you kiss anyway.', { sfx: 'heart' }] },
    ] } },
  ]),
  { on: [], bg: 'unihouse' },
  'The house is empty for the first time. Four years. Three strangers. One flood. You turn off the lights.',
  { go: 'ch4' },
];

const TEXTS_UNI = {
  nurin: [
    { msgs: ['Debate prep at 7 a.m.', 'Bring coffee.', 'And your best arguments. Mostly coffee.'], opts: [
      { t: 'Two coffees, one argument. Deal.', fx: { nurin: 6 }, reply: 'Correct priorities. See you.' },
      { t: '7 a.m. is a war crime.', fx: { nurin: 3 }, reply: 'Objection noted. Overruled.' },
    ] },
    { msgs: ['Vincent texted me again.', 'Long paragraphs. Apologies and threats. At the same time.'], opts: [
      { t: 'Block him. You don\'t owe him anything.', fx: { nurin: 8 }, reply: 'Done. ...That felt amazing.' },
      { t: 'Want me to come over?', fx: { nurin: 7 }, reply: '...Yes. Bring Maggi. Hana says you\'re good at Maggi.' },
    ] },
  ],
  hana: [
    { msgs: ['are you awake', 'i just watched my own short film for the 40th time', 'it\'s bad. it\'s so bad.'], opts: [
      { t: 'Send it to me. I bet it\'s good.', fx: { hana: 7 }, reply: '...okay. sending. don\'t laugh at the part with the cat.' },
      { t: 'Go to sleep, Spielberg.', fx: { hana: 4, stress: -2 }, reply: 'goodnight. you\'re the worst. (the best.)' },
    ] },
    { msgs: ['Do you ever think about what we\'ll be like in ten years'], opts: [
      { t: 'You\'ll be famous. I\'ll be bragging that I knew you.', fx: { hana: 7 }, reply: 'You\'ll be in my first movie. As yourself.' },
      { t: 'Tired. With a mortgage.', fx: { hana: 3 }, reply: 'romantic. truly.' },
    ] },
  ],
  marcus: [
    { msgs: ['The router is fixed again.', 'Please stop downloading 40GB games during my lab hours.'], opts: [
      { t: 'Sorry, Marcus. Supper on me?', fx: { marcus: 6 }, reply: 'Apology accepted. Roti telur. Two.' },
      { t: 'No promises.', fx: { marcus: 2 }, reply: 'I will change the password.' },
    ] },
    { msgs: ['Can I tell you something', 'You\'re the first person who never made me feel weird for being quiet.'], opts: [
      { t: 'Quiet is underrated. You\'re my favourite housemate.', fx: { marcus: 8 }, reply: 'Don\'t tell Hana. She\'ll fight me.' },
      { t: 'You\'re not weird, Marcus.', fx: { marcus: 5 }, reply: 'Thank you. I\'m a little weird.' },
    ] },
  ],
  ryan: [
    { msgs: ['Big idea at 2am:', 'nasi lemak subscription box', 'thoughts'], opts: [
      { t: 'Genius. Insane. Sleep first.', fx: { ryan: 6 }, reply: 'Sleep is for people without vision. Okay fine. Goodnight.' },
      { t: 'Ryan. Please. It\'s 2 a.m.', fx: { ryan: 3 }, reply: 'You\'re right. Pitching it to you at breakfast.' },
    ] },
    { msgs: ['Honest question. Do people only like me because I\'m loud?'], opts: [
      { t: 'I like you when you\'re quiet too. Like right now.', fx: { ryan: 8 }, reply: '...okay. that hit somewhere.' },
      { t: 'You are VERY loud.', fx: { ryan: 3 }, reply: 'Fair. Painfully fair.' },
    ] },
  ],
  daniel: [
    { msgs: ['{bro}', 'poly life update: I set the lab on fire', 'small fire', 'very small'], opts: [
      { t: 'DANIEL.', fx: { daniel: 6, stress: -3 }, reply: 'Everyone is FINE. The fire extinguisher and I are now friends.' },
      { t: 'Classic Daniel.', fx: { daniel: 4 }, reply: 'I will take that as a compliment.' },
    ] },
    { msgs: ['Do you have new best friends now', 'in KL', 'be honest'], opts: [
      { t: 'Never. You\'re irreplaceable, idiot.', fx: { daniel: 8 }, reply: 'GOOD. Screenshotting this for the future.' },
      { t: 'Hana and Marcus are great. You\'d love them.', fx: { daniel: 3 }, reply: '...cool cool cool. I\'m fine. I love them already. I\'m FINE.' },
    ] },
  ],
};

// ================= PART THREE: OFFICE =================
STORY.ch4 = [
  { title: 'Chapter', sub: 'New Job', era: 'office', bg: 'lobby' },
  'Ten years later.',
  'January 2026. Northlight, a tech company in Bayan Lepas, Penang.',
  'You\'re 27. You\'ve got a degree, two old jobs, and a new lanyard that still smells like plastic. Today is day one as a Project Executive.',
  'You\'re only here because of Daniel. Your best friend from school works in IT here. He sent you the job link at 2 a.m. with eleven exclamation marks.',
  { on: ['ros'] },
  'ros.smile|Ah, you must be the new one! {name}, right? I\'m Kak Ros. Reception, admin, and everything else nobody wants to do.',
  'ros.smirk|Tip number one, adik. In this office, walls got ears. And the ears all come to me.',
  { ch: { q: 'How do you greet Kak Ros?', opts: [
    { t: 'Ooh, so you\'re the person to know here.', fx: { ros: 10 }, then: ['ros.laugh|Smart one! Come, I tell you who is who during lunch.'] },
    { t: 'Nice to meet you. I\'m more of a keep-my-head-down type.', fx: { ros: 3, stress: -2 }, then: ['ros.smile|Good, good. Quiet ones always see the most.'] },
    { t: 'I\'m not really into gossip, sorry.', fx: { ros: -6 }, then: ['ros.sad|Aiyo, so serious. Okay lah. Your loss.'] },
  ] } },
  { on: ['kenneth'] },
  'kenneth.neutral|Welcome to Northlight. Kenneth Tan, Head of Client Projects. I care about two things: deadlines and happy clients.',
  'kenneth.smile|Also, news. Our team needs a new Team Lead. I will announce who gets it at the Annual Dinner in December. Anyone can be considered. Even new staff.',
  { on: ['kenneth', 'vincent'] },
  'You know that voice before you see the face.',
  'vincent.smile|Boss, I\'ll show the new hire around. ...Well, well. Look who it is.',
  'Vincent Ong. Senior Project Executive. Same glasses. Same notebook, probably.',
  { on: ['vincent'], bg: 'office' },
  W(s => s.flags.school_vin_rival || s.flags.school_defended_siti || s.flags.school_cleared, [
    'vincent.smirk|School. University. And now this. Small world. I remember you. I remember everything, actually.',
    W(s => s.flags.notebook, ['vincent.smirk|You still owe me a notebook, by the way. I haven\'t forgotten.']),
  ], [
    'vincent.smile|Small world! Good to see a familiar face.',
  ]),
  'vincent.smile|Since you\'re new, you can do my weekly client report this week. Good practice. Very good for you.',
  { ch: { q: 'Vincent is dumping his work on you. Again.', opts: [
    { t: 'Sure, no problem.', fx: { stress: 10, rep: 2, vin: -5 }, set: 'pushover', then: ['vincent.smile|See? Team player.', 'Some things never change.'] },
    { t: 'Happy to help, once Mr. Kenneth assigns it to me.', fx: { boss: 4, rep: 3, vin: 5 }, then: ['vincent.smirk|Very proper. Okay, okay.'] },
    { t: '(loudly) That\'s your report though, right, Vincent?', fx: { rep: 5, vin: 12, stress: 4 }, set: 'calledout_vin', then: ['vincent.angry|...', 'Two people at the next desk stop typing. Vincent laughs too loudly.', 'vincent.smirk|Joking only. Still so sensitive.'] },
  ] } },
  { go: 'ch4_reunions' },
];
STORY.ch4_reunions = [
  { on: [] },
  'A crash behind you. A box of cables explodes across the carpet.',
  { sfx: 'crash' },
  { on: ['daniel'] },
  'daniel.shock|Sorry sorry sorry, that\'s mine, I\'m IT, I\'m allowed to... wait.',
  W(s => close(s, 'daniel'), [
    'daniel.laugh|{bro}! You MADE it! I told you I\'d get you in! The dream team is BACK!',
    'He hugs you so hard your lanyard gets tangled in his headset.',
    { fx: { daniel: 6 } },
  ], [
    'daniel.smile|...{name}. You actually came. I wasn\'t sure you would, after... everything.',
    'It\'s a little awkward. He sent you the link. You almost didn\'t reply.',
  ]),
  { ch: { q: 'Daniel is scrambling for cables.', opts: [
    { t: 'Help him. "Some things never change, huh?"', fx: { daniel: 8 }, then: ['daniel.laugh|Some things should never change. Like me. Perfect as I am.'] },
    { t: 'Step over the cables and keep walking.', fx: { daniel: -6 }, then: ['daniel.sad|...Okay. Nice to see you too.'] },
  ] } },
  { on: [], bg: 'pantry' },
  '12:40 p.m. The office pantry. Two new faces at two different tables.',
  'At one, a woman in a maroon tudung is typing fast on her laptop, eating with her other hand. At the other, a woman with round glasses is sketching on a tablet.',
  'Daniel leans over. "Aisyah, project manager, scary but fair. Mei Ling, designer, nicest person in the building. Choose wisely, {bro}."',
  { ch: { q: 'Where do you sit?', opts: [
    { t: 'With Aisyah.', go: 'ch4_aisyah' },
    { t: 'With Mei Ling.', go: 'ch4_meiling' },
  ] } },
  { go: 'ch4_after' },
];
STORY.ch4_aisyah = [
  { on: ['aisyah'] },
    'aisyah.neutral|Oh. {name}. Hi. I\'m Project Manager here now. If you sit, you can\'t talk about the weather.',
  { ch: { q: 'Aisyah is reviewing a project plan with sixty tabs open.', opts: [
    { t: 'Show me the plan. I\'m good at spotting what\'s going to go wrong.', fx: { aisyah: 10, rep: 2 }, then: ['aisyah.smile|Oh? Finally. Someone useful.', 'You find two problems. She finds three in yours. It\'s the most fun you\'ve had all week.'] },
    { t: 'I\'ll eat quietly. You\'re clearly in the zone.', fx: { aisyah: 2, stress: -3 }, then: ['aisyah.neutral|Appreciated.'] },
    { t: 'You know you\'re allowed to take lunch breaks, right?', fx: { aisyah: -3 }, then: ['aisyah.angry|And who will do the work? You?', 'aisyah.neutral|...Sorry. Long week. Ask me again in December.'] },
  ] } },
];
STORY.ch4_meiling = [
  { on: ['meiling'] },
    'meiling.shock|Oh! {name}? Hi. Um. I\'m a UX designer here. I make the apps look less ugly.',
  'On her tablet is the bank app the company is building. But she\'s doodled tiny fish swimming across the login screen.',
  { ch: { q: 'Mei Ling hides the tablet.', opts: [
    { t: 'The fish are great. Still painting walls you\'re not supposed to?', fx: { meiling: 10 }, then: ['meiling.laugh|Only digital walls now. Less detention.'] },
    { t: 'Ask what she\'s working on.', fx: { meiling: 4 }, then: ['meiling.smile|The bank app. It\'s boring. But I make the buttons nice.'] },
    { t: 'Haha, doodling at work? Kenneth won\'t like that.', fx: { meiling: -6 }, then: ['meiling.sad|...It\'s my lunch break.'] },
  ] } },
];
STORY.ch4_after = [
  { on: [], bg: 'office' },
  '3:15 p.m. Your phone buzzes.',
  { sfx: 'buzz' },
  { on: ['arjun'] },
  'And there, in a sharp blue shirt with his tie pulled loose, is Arjun. Head of Sales. Somehow still the most confident person in any room.',
    'arjun.smile|Hey. You must be the new Project Executive. Arjun, Head of Sales. Daniel says you\'re a genius. No pressure.',
  'arjun.neutral|Okay, quick, emergency. The proposal for Seri Mutiara Bank has to go out in ten minutes. Can you send it? It\'s in the shared folder.',
  'You open the folder. The file is called "Proposal_FINAL_v7". The pricing sheet inside has another client\'s name on it. Their secret prices.',
  { ch: { q: 'Ten minutes. Something is wrong with the file.', timer: 9, timeout: 2, opts: [
    { t: 'Send it. He said it\'s final.', fx: { rep: -8, stress: 8, arjun: -4, boss: -3 }, set: 'id_error', then: [{ sfx: 'msgOut' }, 'Twenty minutes later, the bank replies: "We seem to have received another client\'s pricing?"', 'arjun.sad|Oh no. Oh no no no.', 'You\'re writing an incident report on your first day.'] },
    { t: 'Stop. Check every page before it goes out.', fx: { rep: 8, arjun: 10, boss: 4 }, set: 'id_saved', then: ['You find it. Wrong pricing sheet. Someone saved over v7.', 'You swap in the correct one. It goes out with two minutes to spare.', 'arjun.shock|Whoa. Do you know how bad that would\'ve been?', 'arjun.smile|Remind me to steal you for every deal from now on.'] },
    { t: 'Freeze, and go find Vincent to decide.', fx: { rep: -2, vin: -3, stress: 5 }, then: ['By the time you find Vincent, Arjun has spotted the mistake himself.', 'vincent.smirk|You see? This is why new people need supervision.'] },
  ] } },
  { on: [] },
  'By 7 p.m. your head is spinning. Ten years, and everyone ended up in the same building. Penang really is small.',
  { sfx: 'msgIn' },
  'Your phone lights up. Unknown number.',
  '"Welcome back. I remember everything."',
  { sfx: 'sting', shake: true },
  'No name. No profile picture. Just that.',
  { evening: true },
  { go: 'ch5' },
];

STORY.ch5 = [
  { title: 'Chapter', sub: 'Office Politics', era: 'office', bg: 'lobby' },
  { on: ['ros'] },
  'ros.smirk|Psst. Come here. New news. Somebody saw Arjun at Gurney Drive on Saturday. With somebody from this office. Two coffees!',
  { ch: { q: 'Kak Ros is very excited.', opts: [
    { t: 'Who?! Tell me everything.', fx: { ros: 8, aisyah: -2, meiling: -2 }, set: 'gossiper', then: ['ros.laugh|I don\'t know yet! But I will.', 'Behind you, Aisyah walks past without looking at either of you.'] },
    { t: 'Two coffees doesn\'t mean anything, Kak Ros.', fx: { ros: 2, arjun: 3 }, then: ['ros.smile|Hmm, you defend him. Interesting. Very interesting.', 'Oh no. You may have just become the gossip.'] },
    { t: 'I\'d rather not know, honestly.', fx: { ros: -3, stress: -2 }, then: ['ros.sad|So serious! Okay lah.'] },
  ] } },
  { on: [], bg: 'meeting' },
  { sfx: 'door' },
  '9:00 a.m. Monday meeting. Mr. Kenneth has a graph. The graph is red.',
  { on: ['kenneth', 'vincent'] },
  'kenneth.angry|The bank is unhappy. Their app update was three days late. Their CEO emailed our CEO. With my name.',
  'vincent.neutral|Boss, honestly, the delay was the design side. Aisyah kept changing the timeline.',
  { on: ['kenneth', 'vincent', 'aisyah'] },
  'aisyah.shock|What? The delay was because the client approval never came. I have the emails.',
  'vincent.smirk|Hmm. Excuses, excuses.',
  W(s => s.flags.school_defended_siti, ['It\'s the Head Prefect election all over again. Same Vincent. Same lie. Different victim.']),
  'kenneth.neutral|{name}, you were copied on those emails. What happened?',
  'You saw it. The client went silent for three days. Vincent was supposed to chase them. He didn\'t.',
  { ch: { q: 'What do you say?', timer: 10, timeout: 1, opts: [
    { t: 'The client approval was late. Vincent was meant to chase it. It wasn\'t Aisyah.', fx: { aisyah: 14, vin: 10, boss: 3, rep: 4 }, set: 'defended_aisyah', then: ['kenneth.neutral|Hm. Send me the email trail.', 'vincent.angry|...', 'Under the table, Aisyah taps your shoe twice. Thank you.'] },
    { t: 'I... didn\'t really follow it. Sorry.', fx: { aisyah: -6, stress: 6 }, then: ['kenneth.neutral|Fine. Aisyah, tighten your timeline.', 'aisyah.angry|Yes, boss.'] },
    { t: 'Maybe the timeline did keep changing, boss.', fx: { aisyah: -14, vin: -8, boss: 2 }, set: 'sided_vin', then: ['vincent.smile|See, boss? Even the new staff noticed.', 'aisyah.angry|Wow. Again?'] },
  ] } },
  { on: ['kenneth'] },
  'kenneth.neutral|Next item. The bank is auditing our delivery next month. I need someone to build a project tracker for every workstream.',
  { ch: { q: 'Nobody volunteers.', opts: [
    { t: 'I\'ll do it.', fx: { boss: 8, rep: 4, stress: 8 }, set: 'qa_sheet', then: ['kenneth.smile|Good. Finally someone with initiative.'] },
    { t: 'Stay quiet. You have enough to do.', fx: { stress: -2 }, then: ['kenneth.neutral|Vincent, you do it then.', 'vincent.smile|Of course, boss.', 'Vincent gives it to Daniel within the hour.'] },
  ] } },
  W(s => s.flags.qa_sheet, [
    { ch: { q: 'Where do you build the tracker?', opts: [
      { t: 'On the company shared drive, under my own login.', set: 'own_file', fx: { rep: 1 }, then: ['Every edit gets stamped with your name. Boring, but safe.'] },
      { t: 'On my laptop. I\'ll email it in when it\'s done.', fx: { stress: -2 }, then: ['Faster. Nobody else can see it until it\'s finished.'] },
    ] } },
  ]),
  { bg: 'meeting', on: ['kenneth'] },
  'Kenneth calls you into his office for your first check-in. He has your file open. It\'s thicker than you expected.',
  'kenneth.neutral|Three months. Good work, mostly. One question. Vincent says you\'re "difficult to manage". Are you?',
  { ch: { q: 'Kenneth is watching you closely.', opts: [
    { t: 'I\'m easy to manage. I\'m hard to push around. There\'s a difference.', fx: { boss: 6, vin: 5 }, then: ['kenneth.smile|...Hm. There is.'] },
    { t: 'I\'ll work on it, boss.', fx: { boss: 2, stress: 4 }, then: ['kenneth.neutral|Good. Keep your head down.'] },
    { t: 'Ask what Vincent said exactly.', fx: { boss: -2 }, then: ['kenneth.neutral|That\'s between me and Vincent. But I\'ll remember you asked.'] },
  ] } },
  { bg: 'meeting', on: ['arjun'] },
  '4:00 p.m. Arjun drags you into a pitch with a new client, a hotel group from Langkawi. Their CFO has not smiled once.',
  'arjun.smirk|Watch me work. And if I start drowning, throw me a rope.',
  'Twenty minutes in, the CFO asks a question Arjun can\'t answer: what happens to their guests\' data if Northlight gets hacked.',
  { ch: { q: 'Arjun glances at you. He\'s drowning.', timer: 10, timeout: 2, opts: [
    { t: 'Answer it. Calmly. Backups, encryption, who gets called at 3 a.m.', fx: { arjun: 10, rep: 6, boss: 2 }, then: ['The CFO nods. Then smiles. Then signs.', 'arjun.laugh|Okay. You\'re coming to every pitch now. That\'s not a request.'] },
    { t: 'Make a joke to buy him time.', fx: { arjun: 4 }, then: ['The CFO doesn\'t laugh. But it gives Arjun ten seconds, and he uses them well. They\'ll "think about it."'] },
    { t: 'Stay quiet. It\'s his pitch.', fx: { arjun: -4 }, then: ['The CFO thanks you for your time. Outside, Arjun loosens his tie and says nothing.'] },
  ] } },
  { on: [] },
  { go: 'ch5b' },
];
STORY.ch5b = [
  { title: 'Chapter', sub: 'The Storm', era: 'office', bg: 'lift' },
  { go: 'ch5_lift' },
  { on: [], bg: 'office' },
  '9:40 p.m. The power is back. You go up for your charger and see one light still on in the design corner.',
  { on: ['meiling'] },
  'Mei Ling, with her head in her hands. The client rejected her designs for the fourth time. Due at 9 a.m.',
  'meiling.sad|They said it looks "too fun". It\'s a bank app. People are scared of their bank. I wanted it to feel kind.',
  { ch: { q: 'Your Grab is arriving in three minutes.', opts: [
    { t: 'Cancel the Grab. Pull up a chair. Let\'s fix it together.', fx: { meiling: 14, stress: 8, rep: 3 }, set: 'helped_ml', then: ['You talk through what the client really wants. She redraws. You order McDonald\'s at midnight.', 'At 2 a.m., it\'s done. Still kind. Just a little less fish.', 'meiling.smile|...Thank you. Really. I owe you a coffee. Or something.'] },
    { t: 'Send her a list of ideas, then head home.', fx: { meiling: 4 }, then: ['meiling.smile|Thanks. That helps.'] },
    { t: 'Go home. Not your project.', fx: { meiling: -5, stress: -4 }, then: ['meiling.neutral|...Okay. Good night.'] },
  ] } },
  { bg: 'lobby', on: ['ros'] },
  'Next morning. Kak Ros is waiting for you at reception with a face like Christmas.',
  'ros.smirk|Adik. The lift camera. Twenty minutes. Very dark. Very... interesting.',
  { ch: { q: 'Kak Ros has seen the lift footage.', opts: [
    { t: 'Kak Ros, please delete that.', fx: { ros: 2, stress: 4 }, then: ['ros.laugh|Delete? I can\'t delete! I\'m only admin! ...But I can forget. For one nasi lemak.'] },
    { t: 'Nothing happened. We were just stuck.', fx: { ros: 4 }, then: ['ros.smirk|Of course. Just stuck. Very stuck. Okay lah.'] },
  ] } },
  { on: [] },
  { evening: true },
  { go: 'ch5c' },
];

STORY.ch5_lift = [
  { on: [], bg: 'lift' },
  '7:10 p.m. A storm hits Bayan Lepas like a wall. You step into the lift on the 14th floor. Someone slips in just as the doors close.',
  { fn: s => { s.tmp.lift = GAME.topLI(s); } },
  { onFn: s => [s.tmp.lift] },
  { sayFn: s => [s.tmp.lift, 'smile', LIFT[s.tmp.lift].a] },
  { sfx: 'thunder', shake: true, dark: true },
  'Thunder. The lift jolts, drops, and stops dead between floors. The lights die. Only the red emergency light is left.',
  { sayFn: s => [s.tmp.lift, 'shock', LIFT[s.tmp.lift].b] },
  'The intercom crackles: twenty minutes. In the dark, you can hear each other breathing. You are very, very close.',
  { chFn: s => ({ q: 'The emergency light flickers.', timer: 12, timeout: 2, opts: [
    { t: 'Lean in close. "Scared?"', fxFn: st => ({ [st.tmp.lift]: 12 }), fn: st => { st.flags['fl_' + st.tmp.lift] = true; }, then: [{ sayFn: st => [st.tmp.lift, 'blush', LIFT[st.tmp.lift].yes] }, 'Your faces are inches apart. Neither of you moves away.', { sfx: 'heartbeat' }, 'Then the lights slam back on and the lift lurches upward. You both jump apart like you got caught stealing.'] },
    { t: 'Find their hand in the dark.', fxFn: st => ({ [st.tmp.lift]: 8 }), then: [{ sayFn: st => [st.tmp.lift, 'blush', LIFT[st.tmp.lift].hand] }, 'Neither of you lets go until the doors open.'] },
    { t: 'Crack a joke to break the tension.', fxFn: st => ({ [st.tmp.lift]: 3, stress: -6 }), then: [{ sayFn: st => [st.tmp.lift, 'laugh', LIFT[st.tmp.lift].joke] }] },
  ] }) },
  { dark: false, rain: false },
];
const LIFT = {
  aisyah: { a: 'Long day. Don\'t talk to me about timelines.', b: 'Okay. I\'m not scared. I just don\'t like small dark spaces. At all.', yes: '...No. Not anymore.', hand: '...Just until the lights come on. Tell anyone and I\'ll end you.', joke: 'Twenty minutes in a box with you. Ya Allah, this is my punishment.' },
  meiling: { a: 'Hi. I was just going to get bubble tea. In this weather. I\'m an idiot.', b: 'Oh no. Oh no. I hate this. I really, really hate this.', yes: '...A little. But not of the dark.', hand: '...Your hand is warm. Sorry. That was a weird thing to say.', joke: 'Haha... okay. That helped. A bit.' },
  arjun: { a: 'Well, look who it is. My favourite person to share a lift with.', b: 'Okay. This is fine. Totally fine. I\'m a calm person.', yes: 'Of the lift? No. Of what I want to do right now? A bit.', hand: '...You know I\'ve wanted to do that for a while, right?', joke: 'Hah! Okay. Funniest person ever trapped in a lift.' },
  daniel: { a: '{bro}! Going down? Me too. What a coincidence. Not planned. At all.', b: 'THIS IS HOW IT ENDS. IN A LIFT. IN BAYAN LEPAS.', yes: '...Not scared. My heart\'s just beating really fast for, um, other reasons.', hand: '...Okay. Okay. This is nice. This is very nice.', joke: 'Hahaha! Okay. Breathing. I\'m fine.' },
};

STORY.ch6 = [
  { title: 'Chapter', sub: 'Server Down', era: 'office', bg: 'server' },
  '2:14 a.m. Your phone screams. The bank\'s app is down. Thousands of people can\'t log in. You\'re on call this week.',
  { sfx: 'pager' },
  { on: ['daniel'] },
  'Daniel is already in the server room, in a hoodie over his pyjamas.',
  'daniel.shock|{bro}. I pushed an update at midnight. I think I broke it. I think I broke the whole bank.',
  'daniel.sad|I\'m on probation. If they find out it was me, I\'m done. Can we just... roll it back quietly and say it was the server?',
  { ch: { q: 'Daniel is begging. Hiding it is against company policy.', timer: 12, timeout: 1, opts: [
    { t: 'Cover for him. Roll it back, blame the server, say nothing.', fx: { daniel: 14, rep: -2, stress: 8 }, set: 'covered_daniel', then: [{ sfx: 'heartbeat' }, 'daniel.smile|I owe you. Forever. Like, my firstborn.', 'You fix it. Your hands are shaking. Your login is on the rollback.'] },
    { t: 'Call it in now. Mistakes get reported, Daniel.', fx: { daniel: -12, rep: 8, boss: 5 }, set: 'reported_daniel', then: ['daniel.sad|...Right. Of course.', 'The on-call manager fixes it, thanks you, and asks Daniel to come in early. He doesn\'t talk to you for a week.'] },
    { t: 'Fix it together, then help him write the incident report honestly.', fx: { daniel: 6, rep: 6, stress: 10, boss: 3 }, set: 'honest_daniel', then: ['daniel.sad|Okay. If you\'re there, okay.', W(s => s.flags.school_honest_daniel, ['daniel.smile|...Just like Add Maths. You never let me take the shortcut.']), 'You sit with him until 5 a.m. It\'s an honest mistake, caught fast and fixed fast.', 'daniel.smile|Thanks for not letting me do something stupid.'] },
  ] } },
  { on: [] },
  { ch: { q: 'Before you leave, the server logs are still open on the screen.', opts: [
    { t: 'Check who else logged in around midnight.', set: 'vin_log', fx: { stress: 4 }, then: ['00:02. Daniel\'s update. 00:04. Another login. Full admin access.', { sfx: 'sting', flash: 'red' }, 'From Vincent\'s account.', 'Vincent wasn\'t on call. Why was he inside the bank\'s server at midnight?', 'You screenshot it. Your hands are cold.'] },
    { t: 'Close it. You\'re exhausted.', fx: { stress: -3 } },
  ] } },
  { bg: 'mamak', on: [] },
  '5:40 a.m. The 24-hour mamak in Bayan Baru. Taxi drivers, night-shift nurses and two very tired tech people.',
  { on: ['daniel', 'arjun'] },
  'arjun.smile|Heard you two saved the bank. Roti canai is on me. Sales always wakes up early to take the credit.',
  'daniel.laugh|Arjun belanja! Today is a good day after all.',
  'arjun.smirk|So, {name}. 5 a.m. suits you. Most people look like zombies right now. You look... really good, actually.',
  { ch: { q: 'Arjun is definitely flirting. Daniel definitely noticed.', opts: [
    { t: 'Flirt back. "Only really good? I was going for unforgettable."', fx: { arjun: 12, daniel: -4 }, set: 'fl_arjun', then: ['arjun.laugh|Okay, okay. Noted. Unforgettable.', 'daniel.neutral|...I\'ll go order more teh tarik.'] },
    { t: 'Laugh it off and include Daniel. "You should see Daniel at 5 a.m."', fx: { daniel: 8, arjun: 2 }, then: ['daniel.laugh|Very handsome, right? Like a K-drama hero.', 'arjun.laugh|Like a K-drama extra, maybe.'] },
    { t: 'Turn to Daniel. "Daniel\'s the one who kept me sane tonight."', fx: { daniel: 12, arjun: -2 }, set: 'fl_daniel', then: ['daniel.blush|W-what? No lah. You did everything.', 'He looks very hard at his roti canai, ears bright red.', 'arjun.smirk|I see, I see.'] },
  ] } },
  { on: [] },
  { bg: 'office', on: ['vincent'] },
  'Monday. Vincent is waiting at your desk with two coffees. He never brings coffee.',
  'vincent.smile|Heard about the outage. Terrible. So who was on call that night? Just you? Or... Daniel too?',
  { ch: { q: 'Vincent is fishing.', opts: [
    { t: 'Just me. Daniel was asleep.', fx: { daniel: 6, stress: 4 }, then: ['vincent.smirk|Hm. Interesting. The logs say otherwise. But okay.', 'He leaves both coffees on your desk. You don\'t drink either.'] },
    { t: 'Why do you care, Vincent?', fx: { vin: 8 }, then: ['vincent.neutral|I care about this company. Someone has to.'] },
    { t: 'Daniel was there. He fixed it.', fx: { daniel: -4 }, then: ['vincent.smile|Thank you. That\'s all I needed.', 'He walks away writing something in a brand-new notebook.'] },
  ] } },
  { on: [] },
  { sfx: 'msgIn' },
  W(s => s.flags.vin_log, ['Your phone buzzes. Unknown number again.', '"Server logs don\'t lie. Careful what you go looking for."', { sfx: 'sting', shake: true }],
    ['Your phone buzzes. Unknown number again.', '"Long night? Hope nobody made any mistakes."', { sfx: 'sting' }]),
  { evening: true, label: 'You sleep until 3 p.m. The evening is yours.' },
  { go: 'ch7' },
];

STORY.ch7 = [
  { title: 'Chapter', sub: 'The Audit', era: 'office', bg: 'meeting' },
  'Audit week. Mr. Kenneth has had four coffees by 9 a.m. The bank\'s auditors are in the building.',
  W(s => s.flags.qa_sheet, [
    { on: ['kenneth', 'vincent'] },
    'kenneth.smile|The auditors loved our project tracker. Best they\'ve seen all year.',
    'vincent.smile|Thank you, boss. I put a lot of late nights into it.',
    'You stare. That is your tracker. Your colour coding. Your little notes. He changed the name on the first tab.',
    W(s => s.flags.school_vin_rival, ['Just like Form 5. Different notebook, same Vincent.']),
    { ch: { q: 'Vincent just took credit for your work, in front of the boss.', timer: 12, timeout: 2, opts: [
      { t: 'Call it out right now, in the meeting.', go: 'ch7_public' },
      { t: 'Talk to Vincent privately after.', go: 'ch7_private' },
      { t: 'Let it go. Not worth the war.', fx: { stress: 10, rep: -3, vin: -4 }, set: 'let_go', then: ['You swallow it. It sits in your stomach all day like a bad nasi lemak.'] },
    ] } },
  ], [
    { on: ['kenneth', 'vincent'] },
    'kenneth.neutral|Vincent\'s team did the project tracker. It\'s... fine. The auditors had questions.',
    'vincent.smile|Minor issues, boss. My junior will fix.',
    'His junior, it turns out, is Daniel. Daniel looks like he hasn\'t slept in three days.',
    { on: ['daniel'] },
    { ch: { q: 'Daniel is drowning in Vincent\'s tracker.', opts: [
      { t: 'Help Daniel fix it tonight.', fx: { daniel: 10, stress: 8, rep: 4, boss: 3 }, then: ['daniel.laugh|You\'re a legend. A LEGEND.'] },
      { t: 'Tell Kenneth that Daniel did all the work, not Vincent.', fx: { daniel: 6, vin: 8, boss: 2 }, then: ['kenneth.neutral|Is that so. I will keep it in mind.'] },
      { t: 'Wish him luck.', fx: { stress: -2, daniel: -2 }, then: ['daniel.sad|Thanks... I guess.'] },
    ] } },
  ]),
  { go: 'ch7_b' },
];
STORY.ch7_public = [
  W(s => s.flags.own_file || s.flags.evidence, [
    'you|Actually, boss, I built that tracker. The shared drive history shows every edit under my name.',
    'kenneth.shock|...Vincent?',
    'vincent.angry|I... supervised. I reviewed it. Team effort.',
    'kenneth.neutral|The history will tell me. {name}, good work.',
    { fx: { boss: 10, rep: 10, vin: 20, aisyah: 6 }, set: 'evidence' },
    'Vincent looks at you across the table like he\'s writing your name in his notebook.',
  ], [
    'you|Actually, boss, I built that tracker.',
    'vincent.smirk|Wah. New staff, very confident. Boss, I can show you my drafts.',
    'kenneth.neutral|Let\'s not do this in front of the auditors. Next item.',
    'You have no proof. You built it on your laptop and emailed it to him.',
    { fx: { rep: -4, vin: 18, stress: 10, boss: -3 } },
  ]),
];
STORY.ch7_private = [
  { bg: 'corridor', on: ['vincent'] },
  'vincent.smirk|Ah, {name}. You look upset.',
  'you|That was my tracker.',
  'vincent.neutral|Our tracker. Company tracker. You\'re new. Nobody remembers new people\'s work. I\'m helping you, actually.',
  'vincent.smile|Stay on my good side, and when I\'m Team Lead, I\'ll remember who helped.',
  { fx: { stress: 6, vin: 6 } },
  W(s => s.stats.ros >= 15, [
    { on: ['ros'] },
    'Later, Kak Ros catches you by the lift.',
    'ros.smirk|I heard. Walls got ears, remember? The shared drive saves everything. Who opened what, when. My son in IT can pull the history.',
    { set: 'evidence', fx: { ros: 4 } },
    'You now have proof. What you do with it is another question.',
  ]),
  W(s => s.stats.aisyah >= 35 && !s.flags.evidence, [
    { on: ['aisyah'] },
    'aisyah.angry|He did this to me last year. Here. I forwarded myself every email he ever sent me. Timestamps. Keep them.',
    { set: 'evidence', fx: { aisyah: 6 } },
  ]),
];
STORY.ch7_b = [
  { bg: 'meeting', on: [] },
  'Afternoon. The lead auditor, a tired woman with a red pen, asks to speak to "whoever actually understands the tracker".',
  'Everyone looks at you. Vincent looks at the ceiling.',
  '"Line 214. This milestone was marked complete two days before the work was done. Explain."',
  { ch: { q: 'You know exactly who marked it complete. It wasn\'t you.', timer: 12, timeout: 1, opts: [
    { t: 'Tell the truth: it was changed after you built it. Show her the edit history.', fx: { rep: 8, vin: 12, boss: 4 }, then: ['She circles something in red. She writes a name next to it. Not yours.', { sfx: 'sting' }] },
    { t: 'Cover it: "A data entry mistake. I\'ll fix it today."', fx: { rep: -2, stress: 6 }, then: ['She nods slowly. "Make sure it doesn\'t happen again." Vincent breathes out.'] },
  ] } },
  { bg: 'office', on: ['arjun'] },
  'Late afternoon. Arjun leans on your desk like he owns it.',
  'arjun.smile|So. There\'s a tech industry dinner at a hotel in Gurney on Friday. Free food, boring speeches, great dessert.',
  'arjun.smirk|I have a spare seat. Come with me? Strictly networking. Mostly networking.',
  { ch: { q: 'Is this a date?', opts: [
    { t: 'Strictly networking. I\'m in.', fx: { arjun: 12, rep: 3 }, set: 'fl_arjun', then: ['arjun.laugh|Perfect. Wear something nice. For networking.', 'Friday is a good night. The speeches are boring. The dessert is great.', 'In the car park, he stops. Turns. Steps in close enough that you can smell his cologne.', { sfx: 'heartbeat' }, 'arjun.blush|Can I...?', 'His phone rings. Kenneth. He swears under his breath.', 'arjun.laugh|To be continued. Definitely to be continued.'] },
    { t: 'Can Daniel and Mei Ling come too?', fx: { arjun: -2, daniel: 4, meiling: 4 }, then: ['arjun.neutral|...Sure. Team outing. Very networking.', 'It\'s a loud, fun night. Arjun mostly talks to you anyway.'] },
    { t: 'I don\'t date people I work with.', fx: { arjun: -5, rep: 2, stress: -2 }, then: ['arjun.sad|Ouch. Fair. Professional. I respect it.', 'arjun.smirk|I\'ll ask again if one of us quits.'] },
  ] } },
  W(s => s.stats.aisyah >= 30, [
    { on: ['aisyah'] },
    'On your way out, Aisyah stops you by the lift.',
    'aisyah.neutral|Arjun asked you to that Friday dinner, didn\'t he. He asks everyone.',
    'aisyah.angry|I\'m just saying. Some of us don\'t need free dessert to have an opinion of you.',
    'She walks off before you can answer. Her ears are red.',
  ]),
  { go: 'ch7b' },
];
STORY.ch7b = [
  { title: 'Chapter', sub: 'The Offer', era: 'office', bg: 'pantry' },
  { on: ['aisyah'] },
  'aisyah.neutral|Heads up. Kestrel Tech has been calling our clients all month. Undercutting our prices by exactly ten percent. Every time.',
  'aisyah.angry|Exactly ten percent. Like they know our numbers before the client does.',
  'aisyah.neutral|If anyone from Kestrel ever approaches you, tell me. Okay?',
  { go: 'ch7_melissa' },
  { bg: 'street', on: [] },
  'Two days later. Lunch hour. Through the window of a cafe in Bayan Baru, you see two people you know at a corner table.',
  'Vincent. And Melissa Tan. Laughing. She slides an envelope across the table.',
  { tension: true },
  { ch: { q: 'Your phone is in your hand.', timer: 8, timeout: 2, opts: [
    { t: 'Take a photo. Zoom in on the envelope.', set: 'photo', fx: { stress: 6 }, then: [{ sfx: 'msgOut' }, 'Click. Click. Click. Vincent turns his head toward the window. You duck behind a pillar, heart slamming.', 'He doesn\'t see you. You think.'] },
    { t: 'Walk in and confront them.', fx: { vin: 15, stress: 12 }, then: [{ on: ['vincent', 'melissa'] }, 'vincent.smile|{name}! What a coincidence. Melissa is an old friend from university. Join us?', 'melissa.smirk|We were just talking about you.', 'You leave without proof. They leave without worry.'] },
    { t: 'Walk away. Pretend you saw nothing.', fx: { stress: 4 } },
  ] } },
  { tension: false },
  { on: [], bg: 'room' },
  { sfx: 'msgIn' },
  'Unknown number.',
  '"Nice tracker. Be a shame if HR saw the rest of your file."',
  { sfx: 'sting', shake: true },
  { evening: true },
  { go: 'ch7c' },
];

STORY.ch7_melissa = [
  { on: [], bg: 'lobby', tension: true },
  '7:45 p.m. The lobby is empty. A woman in a black blazer is sitting on the sofa by the door, like she\'s been waiting for you.',
  { on: ['melissa'] },
  'melissa.smile|{name}, right? Melissa Tan. Kestrel Tech. Don\'t look so worried. I only want to buy you a coffee.',
  'Kestrel Tech. Northlight\'s biggest rival.',
  'melissa.smirk|I hear you built the tracker everyone\'s talking about. And I hear someone else took the credit. That must hurt.',
  'melissa.neutral|Kestrel pays people what they\'re worth. All I need is a little help. The client list for Seri Mutiara Bank. Just... a list.',
  'melissa.smile|Eighty thousand ringgit. Cash. Tonight, if you like.',
  { sfx: 'heartbeat' },
  { ch: { q: 'Eighty thousand ringgit. She\'s holding out a business card.', timer: 14, timeout: 0, opts: [
    { t: 'No. And stay away from my clients.', fx: { rep: 3, stress: 4 }, then: ['melissa.smirk|Pity. Your colleague was much more... flexible.', 'Your colleague. She walks out before you can ask which one.', { sfx: 'sting' }] },
    { t: 'Play along, and record everything on your phone.', set: 'melissa_rec', fx: { stress: 10 }, then: ['You ask questions. She answers them. All of them.', 'melissa.smile|Don\'t worry. Your colleague Vincent has been very happy with our arrangement. You will be too.', { sfx: 'sting', shake: true }, 'Vincent. She said his name. On your phone.', 'melissa.neutral|Think about it. You have my number.'] },
    { t: 'Take the card. Eighty thousand is a lot of money.', set: 'sold_out', fx: { stress: -10, rep: -4 }, then: ['melissa.smile|Smart. Send me the list by Friday. Then we\'ll talk about the money.', 'That night you send the file. The money arrives on Saturday. You can\'t stop looking at your bank balance. You can\'t sleep either.', { sfx: 'sadEnd' }] },
  ] } },
  { tension: false },
];

STORY.ch8 = [
  { title: 'Chapter', sub: 'Saturday', era: 'office', bg: 'room' },
  'Saturday. Your first free weekend in a month. Your phone has been buzzing all morning.',
  'The "5 Sains 1 Forever" group chat is planning nothing as usual. But a few private messages are sitting there.',
  { ch: { q: 'Who do you spend Saturday with?', opts: [
    { t: 'Aisyah: "Hiking Penang Hill. 6 a.m. Don\'t be late."', go: 'date_aisyah' },
    { t: 'Mei Ling: "I\'m playing a small set at a cafe on Armenian Street tonight... if you want."', go: 'date_meiling' },
    { t: 'Arjun: "Dinner at Gurney Drive. My treat. Not networking."', go: 'date_arjun' },
    { t: 'Daniel: "Badminton then char kway teow?? I will lose on purpose."', go: 'date_daniel' },
    { t: 'Rachel: "Jazz at the E&O tonight. Off the record. Not a client meeting."', req: s => s.met.rachel && s.stats.rachel >= 25, go: 'date_rachel' },
    { t: 'Vivian: "I have never had a normal Saturday. Please show me one."', req: s => s.met.vivian, go: 'date_vivian' },
    { t: 'Nobody. Sleep. Netflix. Peace.', fx: { stress: -25 }, then: ['You sleep for eleven hours and watch an entire season of something. It\'s glorious.'] },
  ] } },
  { bg: 'room', on: [] },
  'Sunday night. The 5 Sains 1 group chat wakes up for the first time in months.',
  { sfx: 'msgIn' },
  'Siti: "Guess who just made partner at her law firm."',
  'Kevin: "Coaching the national under-18 team now. My dad comes to EVERY game."',
  'Priya: "My first solo exhibition opens next month in KL. Everyone come. Please. I\'m scared."',
  'Daniel: "{name} and I work at the same company now. The dream team never died."',
  W(s => s.flags.school_vin_rival || s.flags.school_cleared || s.flags.notebook, ['Siti: "Wait. Isn\'t Vincent at your company too? Be careful. Seriously."', { sfx: 'sting' }]),
  'You fall asleep smiling at your phone.',
  { go: 'ch8b' },
];

STORY.ch8b = [
  { title: 'Chapter', sub: 'The Kenduri', era: 'office', bg: 'wedding' },
  'Kak Ros\'s daughter Nurul is getting married. The whole office is invited. Kak Ros has told everyone, twice, that there will be "nasi minyak until you cannot walk".',
  'The card says "and partner". You have three days to decide.',
  { ch: { q: 'Who do you bring to the kenduri?', opts: [
    { t: 'Ask Aisyah.', req: s => s.met.aisyah && s.stats.aisyah >= 25, fx: { aisyah: 8 }, set: 'fl_aisyah', fn: s => { s.flags.plus = 'aisyah'; } },
    { t: 'Ask Mei Ling.', req: s => s.met.meiling && s.stats.meiling >= 25, fx: { meiling: 8 }, set: 'fl_meiling', fn: s => { s.flags.plus = 'meiling'; } },
    { t: 'Ask Arjun.', req: s => s.met.arjun && s.stats.arjun >= 25, fx: { arjun: 8 }, set: 'fl_arjun', fn: s => { s.flags.plus = 'arjun'; } },
    { t: 'Ask Daniel.', req: s => s.stats.daniel >= 25, fx: { daniel: 8 }, set: 'fl_daniel', fn: s => { s.flags.plus = 'daniel'; } },
    { t: 'Ask Rachel.', req: s => s.met.rachel && s.stats.rachel >= 25, fx: { rachel: 8 }, set: 'fl_rachel', fn: s => { s.flags.plus = 'rachel'; } },
    { t: 'Ask Vivian.', req: s => s.met.vivian && s.stats.vivian >= 25, fx: { vivian: 8 }, set: 'fl_vivian', fn: s => { s.flags.plus = 'vivian'; } },
    { t: 'Go alone. More rendang for you.', fx: { stress: -3 } },
  ] } },
  { on: ['ros'] },
  W(s => s.flags.plus, [
    { onFn: s => ['ros', s.flags.plus] },
    'ros.laugh|Aiyo, you came together! Hehehe. I knew it. I KNEW it. Come, come, sit in front, so everybody can see.',
    { sayFn: s => [s.flags.plus, 'blush', 'She\'s going to tell the whole office by Monday, isn\'t she.'] },
  ], [
    'ros.smile|Alone? Never mind. Weddings are where people meet people, adik. Eat first. Love later.',
  ]),
  'Within ten minutes, three aunties ask when YOU are getting married. One of them already has a nephew in mind. He is an engineer. He has "very good skin".',
  { ch: { q: 'An auntie is holding your wrist. She will not let go.', opts: [
    { t: 'Point at your date. "Soon, auntie. Maybe."', req: s => s.flags.plus, fn: s => { s.stats[s.flags.plus] += 10; }, then: [{ sayFn: s => [s.flags.plus, 'blush', '...Maybe?! You can\'t just say maybe in front of aunties!'] }, 'The aunties scream. One of them starts planning your wedding colours.'] },
    { t: '"I\'m married to my career, auntie."', fx: { ros: 2, stress: -2 }, then: ['She laughs so hard her brooch falls off. Then she gives you the nephew\'s number anyway.'] },
    { t: 'Ask to see the nephew\'s photo.', fx: { stress: -4 }, then: ['It\'s a passport photo. From 2009. The aunties are delighted you asked.'] },
  ] } },
  W(s => s.flags.uni_love, [
    { sfx: 'gasp' },
    'Then the groom\'s side walks in, and your fork stops halfway to your mouth.',
    { onFn: s => [s.flags.uni_love_id] },
    W(s => s.flags.uni_love_id === 'hana', ['Hana is the wedding videographer. She\'s back from London with an award, a new tattoo and the same orange headband.', 'hana.shock|...{name}? Oh no. I\'m supposed to be filming the bride, and I\'m filming you.']),
    W(s => s.flags.uni_love_id === 'ryan', ['Ryan is the groom\'s best man. His second startup made it. He looks older, calmer, and he is looking right at you.', 'ryan.smile|Ten years, and you still make that face when you\'re surprised. I missed that face.']),
    W(s => s.flags.uni_love_id === 'nurin', ['Nurin is the bride\'s best friend from law school. She\'s a lawyer now, and she still walks into a room like she\'s about to win an argument.', 'nurin.smile|{name}. You still owe me a rematch. And an explanation for never calling.']),
    W(s => s.flags.uni_love_id === 'marcus', ['Marcus is the groom\'s cousin. He moved to Penang last month for a job at the new chip plant in Batu Kawan. New glasses. Same nervous smile.', 'marcus.blush|Hi. I rehearsed what to say if I ever saw you. I\'ve forgotten all of it.']),
    W(s => s.flags.uni_promise, [{ sayFn: s => [s.flags.uni_love_id, 'smile', 'Ten years. That was the deal, right? ...Are you still an idiot?'] }]),
    { ch: { q: 'Your heart remembers before your head does.', opts: [
      { t: '"It\'s really good to see you. Really good."', fn: s => { const id = s.flags.uni_love_id; s.stats[id] = Math.max(s.stats[id], 45) + 12; s.flags['fl_' + id] = true; }, then: ['They hold your gaze a second too long. Then two seconds. Then the kompang starts and you both jump.', { sfx: 'heart' }] },
      { t: 'Introduce them to your date.', req: s => s.flags.plus, fn: s => { s.stats[s.flags.plus] += 6; s.stats[s.flags.uni_love_id] -= 4; }, then: ['They smile politely and shake hands. Something closes behind their eyes. It\'s the right thing. It still stings.'] },
      { t: 'Keep it short and friendly. That chapter is closed.', fn: s => { s.stats[s.flags.uni_love_id] += 2; }, then: ['You talk about the weather in London and the traffic on the bridge. You don\'t talk about the field.'] },
    ] } },
    W(s => s.flags.plus && s.flags['fl_' + s.flags.uni_love_id], [
      { onFn: s => [s.flags.plus] },
      { sayFn: s => [s.flags.plus, 'angry', 'Who was that? You looked at them like... like you never look at me.'] },
      { fn: s => { s.stats[s.flags.plus] -= 8; } },
      { sfx: 'sting' },
    ]),
  ]),
  { on: [] },
  'Then the DJ plays the joget, and the whole hall gets up, whether they can dance or not.',
  { ch: { q: 'Everyone is pulling someone onto the floor.', opts: [
    { t: 'Dance with your date.', req: s => s.flags.plus, fn: s => { s.stats[s.flags.plus] += 8; }, then: [{ onFn: s => [s.flags.plus] }, 'You are terrible. They are worse. Halfway through, the song turns slow, and neither of you lets go.', { sfx: 'heart' }] },
    { t: 'Dance with your old flame.', req: s => s.flags.uni_love, fn: s => { s.stats[s.flags.uni_love_id] += 8; s.flags['fl_' + s.flags.uni_love_id] = true; if (s.flags.plus) s.stats[s.flags.plus] -= 6; }, then: [{ onFn: s => [s.flags.uni_love_id] }, 'Ten years disappear in one song. Their hand still fits in yours. That\'s the problem.', { sfx: 'heart' }] },
    { t: 'Drag Kak Ros onto the floor.', fx: { ros: 6, stress: -6 }, then: [{ on: ['ros'] }, 'ros.laugh|Aiyo! My hip! ...Okay, one more song.'] },
  ] } },
  'At 11 p.m., Kak Ros packs you a bag of nasi minyak "for tomorrow" and whispers, "Next wedding is yours. I already know the caterer."',
  { evening: true },
  { go: 'ch9' },
];

STORY.ch7c = [
  { title: 'Chapter', sub: 'The Client', era: 'office', bg: 'meeting' },
  'The bank sends a new Head of Digital for the app launch. Rachel Tan. Thirty-four. Three degrees. A reputation for making vendors cry.',
  { on: ['rachel', 'vincent'] },
  'rachel.neutral|I read your proposal. Page four is wrong, page nine is lazy, and page twelve is the only good idea in this building. Who wrote page twelve?',
  'vincent.smile|That would be me.',
  'You wrote page twelve. At 1 a.m. On a Sunday.',
  { ch: { q: 'Rachel is waiting.', timer: 10, timeout: 1, opts: [
    { t: 'Say it calmly. "I did."', fx: { rachel: 8, vin: 6 }, then: ['rachel.smirk|Interesting. Two people wrote page twelve. Only one of them looks nervous.', 'Vincent stops smiling.'] },
    { t: 'Let Vincent have it. Not worth the fight.', fx: { rachel: -2, stress: 4 }, then: ['rachel.neutral|Hm.', 'She looks at you for one second too long. She knows.'] },
    { t: 'Turn your laptop around. Show her the draft history.', fx: { rachel: 10, rep: 4, vin: 8 }, then: ['Every edit. Your name. Timestamped 1:04 a.m.', 'rachel.smile|Thank you. I like people who bring receipts.'] },
  ] } },
  { on: [], bg: 'office' },
  'Three weeks later. 11 p.m. The bank\'s war room on the 30th floor. Just you, Rachel, and a launch plan that keeps breaking.',
  { on: ['rachel'] },
  'rachel.sad|Can I say something unprofessional? I haven\'t had dinner with anyone who isn\'t a client in two years.',
  { ch: { q: 'The city is dark outside. Her laptop is still open.', opts: [
    { t: 'Order two plates of char kway teow. "Now you have."', fx: { rachel: 10 }, set: 'fl_rachel', then: ['rachel.laugh|...You realise I\'m technically still your client.', 'She eats the whole plate. Then half of yours.'] },
    { t: 'Ask what happened two years ago.', fx: { rachel: 8 }, then: ['rachel.neutral|I married a man who thought my job was a phase. It wasn\'t. He was.', 'She laughs at her own joke. Then she doesn\'t.'] },
    { t: 'Keep working. Boundaries.', fx: { rachel: 3, boss: 3 }, then: ['rachel.smile|Good answer. Annoying, but good.'] },
  ] } },
  { on: ['kenneth'], bg: 'office' },
  'kenneth.neutral|A word. Rachel Tan is our biggest client. Whatever is or isn\'t happening, be very careful. If this goes wrong, it\'s not just you. It\'s the account.',
  { ch: { q: 'Kenneth is not smiling.', opts: [
    { t: '"Nothing is happening, boss."', fx: { stress: 3 } },
    { t: '"I know. I\'ll be careful. And honest."', fx: { boss: 4 }, set: 'told_kenneth', then: ['kenneth.smile|Honest. Good. That\'s all I need.'] },
    { t: '"With respect, my personal life is mine."', fx: { boss: -4 }, then: ['kenneth.neutral|It is. Until it lands on my desk.'] },
  ] } },
  W(s => s.flags.fl_rachel, [
    { on: ['rachel'], bg: 'street' },
    'Midnight. The bank car park. Rachel stops by her car and doesn\'t get in.',
    'rachel.blush|When this launch is over, I\'m not your client anymore. I just want you to remember that.',
    { ch: { q: 'The car park lights are humming.', opts: [
      { t: '"I\'m counting the days."', fx: { rachel: 10 }, then: [{ sfx: 'heart' }, 'She kisses you on the cheek, very quickly, like she\'s signing something she\'s not supposed to.'] },
      { t: '"Let\'s not rush. The launch first."', fx: { rachel: 4, boss: 2 }, then: ['rachel.smile|Sensible. I hate that I like sensible.'] },
    ] } },
    { on: ['vincent'] },
    'Across the car park, a phone camera flashes. Vincent lowers his phone and smiles.',
    { set: 'client_affair', sfx: 'sting', shake: true },
  ]),
  { on: [] },
  { evening: true },
  { go: 'ch7d' },
];

STORY.date_rachel = [
  { bg: 'ballroom', on: ['rachel'], set: 'dated_rachel' },
  'The jazz bar at the old E&O Hotel. Rachel is already there, in a black dress, not checking her phone for once.',
  'rachel.smile|You came. I had a backup plan in case you didn\'t. It was mostly crying into a martini.',
  'Halfway through the night, the pianist takes a break. Rachel walks up to the piano like she owns it, and plays.',
  { ch: { q: 'She plays something slow and sad and very, very good.', opts: [
    { t: 'Sit next to her on the piano bench.', fx: { rachel: 10 }, then: ['rachel.blush|...My dad taught me. I haven\'t played for anyone since my divorce.', 'She doesn\'t stop playing. She just moves over.'] },
    { t: 'Request something cheerful.', fx: { rachel: 5, stress: -5 }, then: ['She plays a jazz version of the Northlight hold music. The whole bar laughs.'] },
  ] } },
  { ch: { q: 'Outside, the sea is loud. She walks you to the taxi.', opts: [
    { t: 'Kiss her.', fx: { rachel: 14 }, set: 'fl_rachel', then: [{ sfx: 'heart' }, 'rachel.blush|...That was extremely unprofessional. Do it again.'] },
    { t: '"Thank you for tonight. Really."', fx: { rachel: 4 }, then: ['rachel.smile|Thank YOU. Next time, I\'m paying. Conflict of interest.'] },
  ] } },
];

STORY.date_aisyah = [
  { bg: 'hill', on: ['aisyah'], set: 'dated_aisyah' },
  '6:05 a.m. The Heritage Trail. Aisyah is already stretching, in a sports tudung and running shoes that have seen things.',
  'aisyah.smirk|Five minutes late. I\'ll allow it. Once.',
  'Two hours of stairs later, you reach the top. Penang spreads out below you, all hazy blue and gold.',
  'aisyah.neutral|I come here when work makes me want to scream. Up here, Vincent is the size of an ant.',
  'aisyah.sad|Everyone thinks I\'m cold. I\'m not. I\'m the first in my family with a degree. If I slow down, it feels like I\'m wasting it.',
  { ch: { q: 'Aisyah has never said this much about herself.', opts: [
    { t: 'You\'re not wasting anything. You\'re the best project manager in that building.', fx: { aisyah: 12 }, then: ['aisyah.blush|...Don\'t say things like that so easily. I\'ll start believing it.'] },
    { t: 'Maybe slowing down sometimes isn\'t wasting it. It\'s surviving it.', fx: { aisyah: 8, stress: -6 }, then: ['aisyah.smile|Hm. That\'s annoyingly wise.'] },
    { t: 'You should apply for Team Lead. You\'d crush Vincent.', fx: { aisyah: 5, rep: 2 }, set: 'aisyah_tl', then: ['aisyah.laugh|Me? Team Lead? ...Maybe I will.'] },
  ] } },
  'At the bottom, she buys you a cold drink without asking what you want. She gets it exactly right.',
  { ch: { q: 'As you part ways:', opts: [
    { t: 'Kiss her on the cheek.', fx: { aisyah: 14 }, set: 'fl_aisyah', then: [{ sfx: 'heart' }, 'aisyah.shock|...You. You can\'t just...', 'aisyah.blush|...Same time next Saturday. 5:55. Don\'t be late.'] },
    { t: 'Same time next Saturday?', fx: { aisyah: 8 }, set: 'fl_aisyah', then: ['aisyah.blush|...5:55 a.m. Not 6:05.'] },
    { t: 'Thanks, that was really nice. See you Monday.', fx: { aisyah: 3 }, then: ['aisyah.smile|See you Monday.'] },
  ] } },
];
STORY.date_meiling = [
  { bg: 'street', on: ['meiling'], set: 'dated_meiling' },
  { sfx: 'bell' },
  'Armenian Street at night. Old shophouses, fairy lights, tourists taking photos with the murals.',
  'The cafe is tiny. Mei Ling sits on a stool with a guitar, looking like she wants to disappear into it.',
  'meiling.shock|You came. Oh no. I mean, oh good. Oh no.',
  'She plays four songs. Quiet ones, in English and Cantonese. The room goes still. She doesn\'t look up once.',
  { ch: { q: 'After the set, she comes over, red to the ears.', opts: [
    { t: 'The second song. I felt that one.', fx: { meiling: 12 }, then: ['meiling.blush|...I wrote that one. About my grandmother. Nobody ever notices that one.'] },
    { t: 'You were amazing! You should play bigger places!', fx: { meiling: 5 }, then: ['meiling.smile|Haha, no. Small is good. Small is safe.'] },
    { t: 'Is there a song about the bank app?', fx: { meiling: 8 }, then: ['meiling.laugh|There IS! It\'s called "Too Fun". I\'ll play it for you. Only you.'] },
  ] } },
  'You walk along the street afterwards. She shows you a mural she painted when she was twenty, hidden behind a bicycle shop. Fish and waves and a bridge.',
  'meiling.sad|My parents wanted me to be a doctor. Design was the compromise. I like it. But sometimes I wonder.',
  { ch: { q: 'Under the fairy lights:', opts: [
    { t: 'Kiss her under the fairy lights.', fx: { meiling: 14 }, set: 'fl_meiling', then: [{ sfx: 'heart' }, 'For a second, the whole of Armenian Street goes quiet.', 'meiling.blush|...I\'ve wanted that for so long. You have no idea.'] },
    { t: 'Take her hand.', fx: { meiling: 10 }, set: 'fl_meiling', then: ['She freezes. Then her fingers curl around yours.', 'meiling.blush|...Okay. This is okay.'] },
    { t: 'Tell her the world is lucky she kept drawing.', fx: { meiling: 6 }, then: ['meiling.smile|...You always say the right thing. It\'s unfair.'] },
  ] } },
];
STORY.date_arjun = [
  { bg: 'gurney', on: ['arjun'], set: 'dated_arjun' },
  'Gurney Drive. The sea breeze, the hawker smoke, the sound of a hundred woks.',
  'arjun.smile|Rules. No work talk. If you say the word "deadline", you pay.',
  'He\'s funny, and fast, and orders for both of you without being annoying about it. Then the conversation turns serious.',
  'arjun.neutral|Can I tell you something? I got an offer. A big company in KL. Regional Sales Director. It\'s everything I wanted.',
  'arjun.sad|Everyone thinks I\'m the guy who doesn\'t take anything seriously. I take this seriously. I just don\'t know if I want to leave right now.',
  { ch: { q: 'He\'s looking at you, not the sea.', opts: [
    { t: 'You should take it. You\'d regret not going.', fx: { arjun: 8, rep: 1 }, set: 'arjun_go', then: ['arjun.smile|...You\'re right. I just wanted someone to say it.'] },
    { t: 'Why don\'t you want to leave right now?', fx: { arjun: 12 }, set: 'fl_arjun', then: ['arjun.blush|You really want me to say it? Okay. Because the new Project Executive is very distracting.', 'arjun.laugh|There. Said it. Now you pay. You looked at me like a deadline.'] },
    { t: 'Penang needs good people too.', fx: { arjun: 4 }, then: ['arjun.smirk|Penang, or you?', 'arjun.laugh|Joking. Mostly.'] },
  ] } },
  'He drives you home. Outside your building, he cuts the engine. Neither of you gets out.',
  { ch: { q: 'The car is very quiet.', opts: [
    { t: 'Finish what the car park started. Kiss him.', fx: { arjun: 14 }, set: 'fl_arjun', then: [{ sfx: 'heart' }, 'arjun.blush|...Okay. That was worth the wait.', 'arjun.laugh|My phone was off this time. I checked.'] },
    { t: 'Say good night.', fx: { arjun: 2 }, then: ['arjun.smile|Good night. You\'re trouble, you know that?'] },
  ] } },
];
STORY.date_daniel = [
  { bg: 'court', on: ['daniel'], set: 'dated_daniel' },
  'The community hall badminton court. Daniel has two rackets, a towel, and a headband he is very proud of.',
  'daniel.laugh|Okay, I said I\'d lose on purpose. That was a lie. I\'m going to destroy you.',
  { sfx: 'thwack' },
  'He does not destroy you. He trips over his shoelace twice. You\'re both crying laughing by the third game.',
  'Later, over char kway teow at a coffee shop:',
  'daniel.neutral|Can I be serious for one minute? Only one. Then I go back to being funny.',
  'daniel.sad|Everyone treats me like the clown. Since Form 1. But I\'m scared all the time I\'m not good enough. You\'re the only one who never makes me feel stupid.',
  { ch: { q: 'He is fiddling with his chopsticks.', opts: [
    { t: 'You\'re not stupid. You\'re the person everyone actually likes being around.', fx: { daniel: 12 }, then: ['daniel.blush|...Okay, that\'s more than one minute of serious. My heart cannot.'] },
    { t: 'Then let\'s do a cert course together. Twice a week. Like Add Maths.', fx: { daniel: 8, rep: 3 }, set: 'study_buddy', then: ['daniel.laugh|A study date?! I mean. A study session. A study.'] },
    { t: 'Steal his last prawn to break the tension.', fx: { daniel: 6, stress: -6 }, then: ['daniel.shock|BETRAYAL.', 'daniel.laugh|...Okay, I feel better. Give it back.'] },
  ] } },
  { ch: { q: 'He walks you to your car.', opts: [
    { t: 'Kiss him.', fx: { daniel: 14 }, set: 'fl_daniel', then: [{ sfx: 'heart' }, 'daniel.shock|...', 'daniel.blush|I think I just died. Good died. Can you do it again so I can be awake for it?'] },
    { t: 'Hug him goodbye. A long one.', fx: { daniel: 10 }, set: 'fl_daniel', then: ['He stiffens, then hugs back like you\'re a life jacket.', 'daniel.blush|...Okay. Good night. Drive safe. Text me. Not because I care. Okay I care.'] },
    { t: 'Fist bump. "Rematch next week."', fx: { daniel: 4 }, then: ['daniel.smile|You\'re ON.'] },
  ] } },
];

STORY.ch9 = [
  { title: 'Chapter', sub: 'Jealousy', era: 'office', bg: 'lobby' },
  { on: ['ros'] },
  W(s => s.flags.dated_aisyah || s.flags.dated_meiling || s.flags.dated_arjun || s.flags.dated_daniel || s.flags.dated_vivian, [
    'ros.smirk|Saturday. Somebody saw you. Don\'t worry, I only told... a few people.',
    'ros.laugh|Okay, everyone. I told everyone. Even the cleaners.',
    { fx: { stress: 6 } },
  ], [
    'ros.neutral|You look fresh! Rested! Suspicious. Nobody here is ever rested.',
  ]),
  { go: 'ch9_jealous' },
];
STORY.ch9_jealous = [
  W(s => GAME.flirtList(s).length >= 2, [
    { fn: s => { s.tmp.rivals = GAME.flirtList(s).slice(0, 2); } },
    W(s => s.tmp.rivals.every(id => !isOutsider(id)), [
      { on: [], bg: 'pantry' },
      'At lunch, the pantry goes quiet when you walk in. Two people look up at you at the same time.',
    ], [
      { on: [], bg: 'gurney' },
      'Friday night. A hawker table on Gurney Drive. You\'re halfway through your satay when someone stops dead beside your table.',
      'The person sitting across from you looks up. The person standing looks down. They\'ve both seen the same photos from the kenduri.',
    ]),
    { onFn: s => s.tmp.rivals },
    { sayFn: s => [s.tmp.rivals[0], 'angry', 'So. Were you going to tell me? Or was I supposed to hear it from Kak Ros?'] },
    { sayFn: s => [s.tmp.rivals[1], 'sad', 'I thought... I guess I thought it meant something. To you also.'] },
    { chFn: s => ({ q: 'They both want an answer. Now.', timer: 12, timeout: 2, opts: [
      { t: T('Be honest. Choose {who}.', { who: GAME.nm(s.tmp.rivals[0]) }), fn: st => GAME.chooseOne(st, st.tmp.rivals[0], st.tmp.rivals[1]), then: [{ sayFn: st => [st.tmp.rivals[1], 'sad', 'Okay. At least you said it to my face.'] }] },
      { t: T('Be honest. Choose {who}.', { who: GAME.nm(s.tmp.rivals[1]) }), fn: st => GAME.chooseOne(st, st.tmp.rivals[1], st.tmp.rivals[0]), then: [{ sayFn: st => [st.tmp.rivals[0], 'angry', 'Wow. Okay. Good to know.'] }] },
      { t: 'Deny everything. "We\'re all just old friends!"', fn: st => { st.flags.two_timer = true; st.stats.stress += 10; }, then: ['They both look at you. They both look at each other. Neither believes you.', 'But for now, nobody walks away. For now.'] },
    ] }) },
  ], [
    W(s => GAME.flirtList(s).length === 1, [
      { onFn: s => [GAME.flirtList(s)[0]] },
      { sayFn: s => [GAME.flirtList(s)[0], 'blush', isOutsider(GAME.flirtList(s)[0]) ? 'Your friends keep asking me about us. Apparently Kak Ros has a group chat. Is that... okay with you?' : 'Kak Ros is telling everyone about us. Is that... okay with you?'] },
      { ch: { q: 'People are talking.', opts: [
        { t: 'Let them talk. I\'m not hiding.', fn: s => { s.stats[GAME.flirtList(s)[0]] += 8; }, then: [{ sayFn: s => [GAME.flirtList(s)[0], 'smile', '...Good. Me neither.'] }] },
        { t: 'Can we keep it quiet for now?', fn: s => { s.stats[GAME.flirtList(s)[0]] += 2; s.stats.stress -= 4; }, then: [{ sayFn: s => [GAME.flirtList(s)[0], 'neutral', isOutsider(GAME.flirtList(s)[0]) ? 'Okay. Slowly, then.' : 'Okay. I get it. Office.'] }] },
      ] } },
    ]),
  ]),
  { bg: 'office', on: ['kenneth'] },
  'Monday afternoon. Kenneth pins a notice on the board: the Team Lead shortlist. Three names. Vincent Ong. Aisyah. And you.',
  { on: ['aisyah', 'vincent'] },
  'vincent.smile|Congratulations, both of you. May the best person win. We all know who that is.',
  'aisyah.angry|Funny. I was thinking the same thing.',
  { ch: { q: 'Aisyah and Vincent both turn to you.', opts: [
    { t: '"Whoever wins, we keep it clean. Agreed?" Hold out your hand.', fx: { aisyah: 6, rep: 3 }, then: ['aisyah.smile|Agreed.', 'Vincent shakes your hand too. His palm is ice cold.'] },
    { t: 'Tell Aisyah you\'ll back her if it comes down to her or Vincent.', fx: { aisyah: 10, vin: 6 }, then: ['aisyah.blush|...Even if it costs you?', 'You nod. Vincent hears every word.'] },
    { t: 'Say nothing and walk off. You want this.', fx: { aisyah: -4, stress: 4 }, then: ['aisyah.neutral|...Okay. Game on, then.'] },
  ] } },
  { bg: 'meeting', on: ['vincent', 'arjun'] },
  'Tuesday. Sales meeting. Vincent presents the Langkawi hotel deal as "a team win led by Project Management". Arjun\'s jaw tightens.',
  'arjun.angry|Led by Project Management? I was in that room. {name} was in that room. You were in Bangkok.',
  'vincent.smirk|Supervising remotely. It\'s called leadership, Arjun.',
  { ch: { q: 'The room goes very quiet.', opts: [
    { t: 'Back Arjun up. "Vincent wasn\'t there. Arjun closed it."', fx: { arjun: 8, vin: 8 }, then: ['arjun.smile|Thank you.', 'vincent.angry|...Noted.'] },
    { t: 'Change the subject before it explodes.', fx: { stress: -2, arjun: -2 }, then: ['Kenneth moves on. Arjun doesn\'t look at you for the rest of the meeting.'] },
  ] } },
  { bg: 'mamak', on: ['daniel'] },
  'Late night. Daniel texts: "Mamak. Now. Please." He\'s already there when you arrive, stirring a teh tarik he hasn\'t touched.',
  'daniel.sad|{bro}. Somebody\'s been logging in with my IT account. At night. When I\'m asleep. I checked.',
  'daniel.neutral|If something goes wrong in this company, it\'s going to have my name on it. I can feel it.',
  { ch: { q: 'Daniel looks scared.', opts: [
    { t: 'Change every password tonight. Screenshot the logs. We protect you first.', fx: { daniel: 10, stress: 4 }, set: 'daniel_logs', then: ['daniel.smile|...Okay. Okay. Just like Add Maths. Step by step.', 'By 1 a.m., you have screenshots of every strange login. Every one of them comes from Vincent\'s desk.', { sfx: 'sting' }] },
    { t: 'Tell Kenneth tomorrow.', fx: { daniel: 4, boss: 2 }, then: ['daniel.neutral|Kenneth won\'t believe the IT guy over Vincent. But okay. Okay.'] },
    { t: 'You\'re being paranoid, Daniel.', fx: { daniel: -10 }, then: ['daniel.sad|...Yeah. Maybe. Forget it.', 'He pays for both drinks and leaves first.'] },
  ] } },
  { on: [] },
  { go: 'ch9b' },
];
STORY.ch9b = [
  { title: 'Chapter', sub: 'The Rooftop', era: 'office', bg: 'room' },
  { on: [], bg: 'room' },
  { sfx: 'msgIn' },
  '8:31 p.m. Unknown number.',
  '"Office rooftop. 9 p.m. Come alone. Or HR gets everything."',
  { tension: true, shake: true },
  { bg: 'rooftop', rain: true, sfx: 'thunder' },
  '9:00 p.m. The rooftop. The rain is coming in sideways. A figure stands by the railing with an umbrella, back to you.',
  { on: ['vincent'] },
  'vincent.smirk|You came. Good. I always liked that about you. Predictable.',
  'vincent.neutral|Yes. The messages were me. Did you enjoy them?',
  { sayFn: s => ['vincent', 'smirk', GAME.leverage(s)] },
  'vincent.neutral|Here\'s how it works. At the Annual Dinner, Kenneth announces Team Lead. When he says my name, you stand up and say I deserve it. You back me. Completely.',
  'vincent.smile|Do that, and the folder disappears. Don\'t, and HR gets it on Monday. And the whole office. Everybody.',
  { sfx: 'thunder' },
  { ch: { q: 'Vincent is waiting. The rain is getting worse.', timer: 12, timeout: 0, opts: [
    { t: 'Fine. Deal. I\'ll back you.', set: 'allied_vin', fx: { vin: -20, stress: 8, aisyah: -6 }, then: ['vincent.smile|Smart. Very smart. See? We\'re not so different.', 'You walk back to the lift feeling like you swallowed something poisonous.'] },
    { t: 'Go to hell, Vincent.', set: 'going_for_tl', fx: { vin: 15, rep: 3, stress: 12 }, then: ['vincent.angry|Wrong answer.', { shake: true, sfx: 'thunder' }, 'vincent.smirk|See you at the dinner. Wear something nice for your funeral.'] },
    { t: 'Pretend to agree. Your phone is recording in your pocket.', set: 'spy', fx: { vin: -10, stress: 12 }, fn: s => { s.flags.recording = true; }, then: ['vincent.smile|Smart. Very smart.', 'Inside your jacket, the little red recording dot has been on since you stepped out of the lift.', 'Every word. In his own voice.', { sfx: 'sting' }] },
  ] } },
  { tension: false, rain: false },
  { on: [], bg: 'room' },
  '11:40 p.m. You\'re home, soaked and shaking. You need to talk to someone.',
  { chFn: s => ({ q: 'Who do you call?', opts: [
    ...LIS.filter(id => s.met[id]).map(id => ({ t: T('Call {n}', { n: GAME.nm(id) }), fxFn: () => ({ [id]: 6, stress: -8 }), then: [{ on: [id] }, `${id}.${CALL[id][0]}|${CALL[id][1]}`, CALL[id][2]] })),
    { t: 'Nobody. You sit in the dark until 3 a.m.', fx: { stress: 8 } },
  ] }) },
  { bg: 'lobby', on: ['ros'] },
  'Next morning. Kak Ros takes one look at you and pulls you behind the reception desk.',
  'ros.sad|Adik. You look like a ghost. What happened?',
  { ch: { q: 'Do you tell Kak Ros about the rooftop?', opts: [
    { t: 'Tell her everything.', fx: { ros: 10, stress: -6 }, then: ['ros.angry|That boy. Last month he asked me for everybody\'s leave records. Everybody\'s! I said no. Now I know why.', 'ros.neutral|Walls got ears, adik. From today, my ears are your ears.'] },
    { t: 'Just tired, Kak Ros.', fx: { stress: 2 }, then: ['ros.neutral|Hmm. Tired. Okay. But if "tired" needs help, you come to me.'] },
  ] } },
  { on: [] },
  { go: 'ch9c' },
];

const CALL = {
  aisyah: ['angry', 'He WHAT? ...Okay. Breathe. Tomorrow we make a plan. Tonight you sleep. That\'s an order.', 'She stays on the line until you actually fall asleep.'],
  meiling: ['sad', 'I\'m coming over. No, don\'t argue. I\'m bringing soup.', 'Twenty minutes later she\'s at your door with soup and a towel. She doesn\'t ask questions. She just stays.'],
  arjun: ['neutral', 'Listen to me. You\'re not alone in this. Whatever he has on you, we\'ll find more on him. I\'m picking you up for breakfast at 8.', 'For the first time all night, your hands stop shaking.'],
  daniel: ['angry', 'I\'ll kill him. Okay, I won\'t kill him. But I\'ll want to. {bro}, I\'m here. Always.', 'He talks nonsense until you laugh. Then he talks nonsense until you sleep.'],
};

STORY.ch10 = [
  { title: 'Chapter', sub: 'Launch Day', era: 'office', bg: 'office' },
  'Thursday, 1:00 p.m. Four hours to launch. The office smells like pizza and fear.',
  { on: ['meiling'] },
  'meiling.sad|I\'ve checked every screen forty times. If one button is the wrong shade of blue, the whole country will see it.',
  { ch: { q: 'Mei Ling is spiralling.', opts: [
    { t: 'Take her for a five-minute walk around the car park.', fx: { meiling: 8, stress: -4 }, then: ['meiling.smile|...Okay. Five minutes. The button is fine. The button is fine.'] },
    { t: 'Check the buttons with her one more time.', fx: { meiling: 5, stress: 4 }, then: ['The button is fine. It was always fine. She hugs you anyway.'] },
  ] } },
  { on: ['daniel'] },
  W(s => s.flags.daniel_logs, ['daniel.neutral|{bro}. I changed every password like you said. If anything weird happens today, it\'s not coming from my account. Remember that.'], ['daniel.neutral|{bro}. If anything weird happens today, it wasn\'t me. Just... remember that.']),
  { on: [] },
  'Thursday, 4:30 p.m. The new bank app goes live at 5. Aisyah is the project manager. Vincent is in charge of the final security check.',
  { on: ['aisyah', 'vincent'] },
  'aisyah.neutral|Vincent, you ran the security checklist? All of it?',
  'vincent.neutral|Yes yes, done. All green. Go, go, we\'re behind.',
  'You saw the checklist on his screen ten minutes ago. Half the boxes were empty. He was on his phone.',
  { ch: { q: 'Something is wrong.', timer: 7, timeout: 1, opts: [
    { t: '"Wait. Half the checklist is empty. Check it before we launch."', fx: { rep: 12, aisyah: 10, vin: 15, boss: 6 }, set: 'caught_form', go: 'ch10_saved' },
    { t: 'Say nothing. Vincent is senior. He said it\'s done.', go: 'ch10_crash' },
  ] } },
];
STORY.ch10_saved = [
  { tension: true },
  'Aisyah runs the checks herself. One of them fails. A test login was left switched on. Anyone could have used it to see customer accounts.',
  { ch: { q: 'The launch clock says 12 minutes.', timer: 10, timeout: 1, opts: [
    { t: 'Check who created that login, and where it\'s been used from.', set: 'kestrel', fx: { stress: 6, rep: 4 }, then: [{ on: ['aisyah', 'daniel'] }, 'Daniel pulls the records.', 'daniel.shock|Created two weeks ago. By Vincent\'s account. And it\'s already been used. Three times. From outside.', 'daniel.angry|The address belongs to... Kestrel Tech. Our biggest competitor.', { sfx: 'sting', shake: true, flash: 'red' }, 'Someone has been quietly selling Northlight\'s client data. And you know exactly who.'] },
    { t: 'Just switch it off and launch.', fx: { stress: -2 }, then: ['Daniel kills the login. The app goes live on time.'] },
  ] } },
  { tension: false },
  'aisyah.shock|Ya Allah. If that had gone live...',
  'The launch is pushed back one hour. It goes out clean. The bank never knows how close it came.',
  'vincent.angry|Small thing only. Nothing happened, right? No need to make it a big thing.',
  { set: 'vin_slip' },
  { go: 'ch10b' },
];
STORY.ch10_crash = [
  { bg: 'server' },
  'The app goes live at 5:00. At 5:07, alarms go off on every screen in the server room.',
  { sfx: 'alarm' },
  { tension: true, shake: true, flash: 'red' },
  'Somebody is using a test login that was left switched on. They\'re inside the system. Customer data is being copied out. Right now.',
  { on: ['aisyah', 'daniel'] },
  'aisyah.shock|Shut it down! Shut everything down!',
  'daniel.shock|I\'m on it! I\'m on it!',
  { ch: { q: 'Data is pouring out of the server. Every second counts.', timer: 6, timeout: 2, opts: [
    { t: 'Pull the network cable. NOW.', fx: { rep: 6, stress: 6 }, then: [{ sfx: 'crash', shake: true }, 'You yank it out of the wall. Every screen goes red, then dead quiet. The copy stops at 38%.'] },
    { t: 'Trace where the data is going before it\'s gone.', set: 'kestrel', fx: { stress: 10, rep: 2 }, then: ['daniel.shock|Got it! The address belongs to... Kestrel Tech. Our biggest competitor.', { sfx: 'sting', flash: 'red' }, 'The test login was created two weeks ago. By Vincent\'s account.', 'Daniel kills it at 71%.'] },
    { t: 'Freeze.', fx: { stress: 14, rep: -4 }, then: ['You just stand there. Daniel screams your name twice. By the time he kills the login, the copy is at 90%.', { shake: true }] },
  ] } },
  { tension: false },
  'Nobody\'s money was taken. But the bank is furious, and somebody is going to be blamed.',
  { fx: { stress: 18 } },
  { go: 'ch10b' },
];
STORY.ch10_review = [
  { bg: 'meeting', on: ['kenneth', 'vincent', 'daniel'] },
  { sfx: 'door' },
  'Friday. Incident review. Mr. Kenneth looks like he hasn\'t slept.',
  'kenneth.angry|Who left that test login switched on?',
  'vincent.neutral|Boss, IT manages the logins. That\'s Daniel\'s team. And he already crashed the bank\'s server once this year.',
  'daniel.shock|What?! I never made that login! I\'ve never even seen it before Thursday!',
  'vincent.smirk|That\'s what everyone says, Daniel.',
  { shake: true },
  W(s => s.flags.allied_vin && !s.flags.spy, [
    'vincent.smile|{name} was there. {name} knows I\'m right. Right?',
    'He looks at you. That snake smile. Your deal. Your best friend since Form 1 is sitting right next to him.',
  ], [
    'kenneth.neutral|{name}, you were in the room.',
  ]),
  { chFn: s => ({ q: 'Daniel is looking at you. So is everyone else.', timer: 14, timeout: 1, opts: [
    { t: 'Tell the truth. Vincent said it was done, and it wasn\'t.', go: 'ch10_truth' },
    { t: 'I didn\'t see who made the login.', fx: { stress: 12, daniel: -15 }, set: 'daniel_suspended', then: ['kenneth.neutral|Then it\'s on IT. Daniel, you\'re suspended until the investigation is done.', 'daniel.sad|...', 'That afternoon, Daniel packs his desk into a cardboard box. He doesn\'t look at you once.', { sfx: 'sadEnd' }] },
    ...(st => st.flags.allied_vin && !st.flags.spy ? [{ t: 'Back Vincent, like you promised.', fx: { daniel: -30, aisyah: -10, meiling: -6, rep: -6, vin: -10, stress: 10 }, set: 'betrayed_daniel', fn: x => { x.flags.daniel_suspended = true; }, then: ['vincent.smile|Thank you. Honesty is important.', 'kenneth.neutral|Daniel. You\'re suspended until the investigation is done.', 'daniel.sad|...Since Form 1, {bro}. Since Form 1.', { shake: true, sfx: 'sadEnd' }] }] : [])(s),
  ] }) },
  { bg: 'corridor', on: ['kenneth'] },
  'Later, Mr. Kenneth stops you in the corridor. He looks older than he did in January.',
  'kenneth.neutral|Off the record. I\'ve worked with Vincent for eight years. If you\'re right about him... then I missed it. For eight years.',
  'kenneth.sad|Bring me something I can\'t ignore. And {name}... be careful. People like Vincent don\'t go quietly.',
  { on: [] },
  { evening: true },
  { go: 'ch11' },
];
STORY.ch10b = [
  { title: 'Chapter', sub: 'The Review', era: 'office', bg: 'room' },
  { bg: 'room', on: [], tension: true },
  'Thursday night. You can\'t sleep. At 1:12 a.m., your phone lights up. Unknown number.',
  { sfx: 'msgIn' },
  '"Tomorrow, choose your words wisely. Remember the folder."',
  { sfx: 'sting' },
  'At 1:20 a.m., another message. Daniel.',
  '"{bro} i think they\'re going to blame me. i can feel it. tell me i\'m being paranoid."',
  { ch: { q: 'What do you text Daniel?', opts: [
    { t: '"Whatever happens tomorrow, I\'ve got you. Since Form 1."', fx: { daniel: 8 }, then: ['"ok. ok. since form 1." Then he goes quiet. You hope he\'s sleeping.'] },
    { t: '"You\'re being paranoid. Go to sleep."', fx: { daniel: -3 }, then: ['"ok." Just that.'] },
  ] } },
  { tension: false },
  { go: 'ch10_review' },
];
STORY.ch10_truth = [
  'you|Daniel didn\'t make that login. Vincent told Aisyah the checklist was done. It wasn\'t. And there\'s a lot more going on here than a checklist.',
  'vincent.smirk|More? Like what? Your imagination?',
  W(s => s.flags.evidence || s.flags.vin_log || s.flags.recording || s.flags.kestrel || s.flags.vin_slip || s.flags.melissa_rec || s.flags.viv_file || s.flags.kavi_log, [
    'kenneth.neutral|...I\'m listening. But not here, and not like this. The board will be at the Annual Dinner. Datin Sharifah herself. If you have proof, bring it. All of it.',
    'vincent.neutral|...',
    'For the first time in ten years, Vincent looks unsure.',
  ], [
    'kenneth.neutral|Without proof, it\'s your word against his. Daniel, you\'re suspended until the investigation is done. Meeting over.',
    'vincent.smirk|Your word against mine. Like old times.',
    { set: 'daniel_suspended', sfx: 'sadEnd' },
  ]),
  { fx: { daniel: 12, aisyah: 8, vin: 15, stress: 6 }, set: 'told_truth' },
  'daniel.sad|...You didn\'t have to do that. You never have to. You always do.',
];

STORY.ch11 = [
  { title: 'Chapter', sub: 'The Annual Dinner', era: 'office', bg: 'ballroom' },
  { sfx: 'clink' },
  'December. A hotel ballroom at Gurney. Theme: "Back to School". Daniel is wearing his actual Form 5 name tag. Kak Ros has brought nasi lemak as a joke. Nobody is laughing because it\'s delicious.',
  { on: ['ros'] },
  'ros.laugh|Aiyo, look at all of you! So handsome, so pretty! Tonight, I can feel it. Big news. Maybe big love also. Hehehe.',
  W(s => s.flags.daniel_suspended, [{ on: ['daniel'] }, 'Daniel isn\'t supposed to be here. He\'s suspended. He came anyway, in his old Form 5 name tag, and sat at the back.', 'daniel.sad|I\'m not missing this, {bro}. Whatever happens.']),
  W(s => s.flags.uni_love, [{ on: [], sfx: 'msgIn' }, 'Your phone buzzes. A name you haven\'t seen in years.', W(s => s.flags.uni_love_id === 'ryan', ['Ryan: "Heard tonight\'s the big night. Whatever happens, you were always the bravest person in any room. Go get them."'], [W(s => s.flags.uni_love_id === 'nurin', ['Nurin: "Heard tonight is the big night. Opening statement: you deserve it. Closing statement: go and take it."'], [W(s => s.flags.uni_love_id === 'marcus', ['Marcus: "Heard tonight is the big night. Statistically, you will be fine. Personally, I know you will. Nobody fights alone."'], ['Hana: "London says hi. Heard tonight\'s the big night. You were always the first to stand up. Stand up. x"'])])])]),
  { on: ['sharifah'] },
  'At the front table sits Datin Sharifah, chair of the board. Nobody has ever seen her laugh at a company dinner. Tonight, she decides who leads the team.',
  { on: ['kenneth'] },
  'After the food, the lucky draw, and one painful karaoke number, Mr. Kenneth takes the microphone.',
  { tension: true },
  'kenneth.smile|Everyone. The board has made its decision. Our new Client Projects Team Lead is...',
  { gen: s => GAME.climax(s) },
  { tension: false, duel: 'end' },
  { go: 'ch11_offer' },
];
STORY.ch11_offer = [
  { on: [] },
  { sfx: 'msgIn' },
  'Your phone buzzes. An email. A company in Singapore. You applied months ago on a whim and forgot.',
  '"We are pleased to offer you a position as Senior Project Manager, starting in March."',
  'Double the salary. A new country. A clean slate.',
  { ch: { q: 'Do you take it?', opts: [
    { t: 'Yes. Time for a fresh start.', set: 'fresh_start' },
    { t: 'No. My people are here.', fx: {} },
  ] } },
  { go: 'ch11_love' },
];
STORY.ch11_love = [
  { sfx: 'clink' },
  { bg: 'gurney' },
  'Later. The band is playing something slow. The balcony looks out over Gurney Drive. Fireworks are starting over the sea.',
  { sfx: 'firework' },
  W(s => s.flags.two_timer && GAME.flirtList(s).length >= 2, [
    { fn: s => { s.tmp.rivals = GAME.flirtList(s).slice(0, 2); } },
    { onFn: s => s.tmp.rivals },
    W(s => s.tmp.rivals.some(isOutsider), ['Someone who doesn\'t even work here came to surprise you tonight. They\'re standing at the ballroom doors with flowers.']),
    'And then two people walk towards you from opposite sides of the room. At the same time. They stop. They look at each other.',
    { sayFn: s => [s.tmp.rivals[0], 'angry', 'You told me it was just me.'] },
    { sayFn: s => [s.tmp.rivals[1], 'angry', 'Funny. You told me the same thing.'] },
    { sfx: 'gasp' },
    'Somewhere behind you, Kak Ros gasps so loudly the band stops.',
    { romance: 'caught' },
  ], [
    { romanceFn: true },
  ]),
  { go: 'life1' },
];

// ---------- the confession ----------
STORY.confess = {
  aisyah: {
    open: ['aisyah.neutral|Hey. Can we talk outside? The music is too loud and Kak Ros is watching.', 'Outside, the sea wind pulls at her tudung. She looks at you directly, like she always does.', 'aisyah.blush|I\'m bad at this. So I\'ll just say it. I like you. More than a colleague. More than an old friend. There. Your turn.'],
    right: 'I like you too. You\'re the bravest person I know.',
    wrong: 'Wow, I didn\'t expect you to be this soft!',
    yes: ['aisyah.laugh|...Bravest? Says the one who stood up to Vincent. Come here.', { sfx: 'heart' }, 'She pulls you in by the collar and kisses you, right there on the balcony, while the fireworks go off over Gurney.'],
    no: ['aisyah.sad|Soft. Right. Forget I said anything.'],
  },
  meiling: {
    open: ['meiling.blush|Um. Can I show you something? It\'s in my bag. Don\'t laugh.', 'It\'s a small painting. The office at 2 a.m., one lamp on, two people bent over a laptop, a McDonald\'s bag between them.', 'meiling.blush|I painted it after that night. I think... that was when I started liking you. A lot.'],
    right: 'Can I keep it? So I always remember the night I started liking you too.',
    wrong: 'This is so cute! You should sell these online!',
    yes: ['meiling.laugh|...You can keep it. And me. If you want. Oh no, that was so cheesy.', { sfx: 'heart' }, 'You kiss her before she can hide her face. Somewhere below, the fireworks start.'],
    no: ['meiling.sad|...Oh. Okay. Maybe one day.'],
  },
  arjun: {
    open: ['arjun.smile|Dance with me? I promise not to step on you. Much.', 'Halfway through the song, he stops joking.', 'arjun.neutral|I took the KL job. I leave in February. And I really, really don\'t want this to be the last time I dance with you.'],
    right: 'KL is one flight away. If you\'re serious, so am I.',
    wrong: 'Don\'t worry, you\'ll find someone new in KL easily.',
    yes: ['arjun.blush|...Okay. Wow. I\'m usually the one with the smooth lines.', { sfx: 'heart' }, 'He kisses you in the middle of the dance floor. Someone wolf-whistles. It\'s definitely Kak Ros.', 'arjun.laugh|One flight. I\'m holding you to that.'],
    no: ['arjun.sad|Haha. Yeah. Probably. Take care of yourself, okay?'],
  },
  daniel: {
    open: ['daniel.blush|{bro}. Okay. Okay. I practised this in the toilet for twenty minutes, so please just let me say it.', 'daniel.blush|You make every bad day less scary. You make me less scary to myself. I like you. Like, like-like you. Okay, I\'m done. I\'m going to faint now.'],
    right: 'Don\'t faint. I like you too, you idiot.',
    wrong: 'Haha, you\'re so funny. Good joke!',
    yes: ['daniel.laugh|YOU SAID— oh my god. Okay. I\'m calm. I\'m calm.', { sfx: 'heart' }, 'He is not calm. He kisses you, then panics, then kisses you again, properly this time.'],
    no: ['daniel.sad|...Right. Joke. Haha. Yeah. Good joke.'],
  },
};

// ================= PART FOUR: FIVE YEARS LATER =================
const LIFE = {
  aisyah: { yes: 'Yes. Obviously yes. I was going to ask you next week. I already bought the ring. Now we have two.', vow: 'Every Saturday, 5:55 a.m., for the rest of our lives. Don\'t be late.', second: 'I\'m at Penang Hill. 5:55 a.m. tomorrow. I have something to say, and I\'m done waiting for the right time.', end: 'You marry Aisyah under the trees at the top of Penang Hill. She makes the whole wedding party hike up. Your mum complains the entire way, then cries the entire ceremony.' },
  meiling: { yes: 'Yes. ...I painted this moment already. Years ago. I just didn\'t know your face would look this happy.', vow: 'I\'m going to paint you every year. When we\'re old, we\'ll have a whole wall.', second: 'My exhibition opens tonight. The last painting is of you. I need you to see it before anyone else does.', end: 'You marry Mei Ling in a gallery in George Town. Every guest gets a tiny painting. Yours is the office at 2 a.m., one lamp on, and two people who didn\'t know yet.' },
  arjun: { yes: 'Yes! YES! Somebody get me a microphone, I want to announce it to the entire hill!', vow: 'One flight away was too far. So I\'m staying. Forever. You\'re stuck with me.', second: 'I moved back to Penang. I told myself it was for the job. It wasn\'t. Dinner? Not networking. Never networking.', end: 'You marry Arjun at a beach hotel in Batu Ferringhi. He gives a forty-minute speech. Nobody minds. Your mum dances with his mum until 2 a.m.' },
  daniel: { yes: 'YES. Yes. Wait, did I say yes? I said yes. Okay. I need to sit down. On you. I mean next to you.', vow: 'Since Form 1, you helped me up first. Now it\'s my turn. Every day.', second: 'I\'m outside your door. With roti canai. I have something to say, and I\'ve been not saying it since Form 1.', end: 'You marry Daniel in the school hall at SMK Seri Pantai. Uncle Ah Seng caters. Siti officiates the speeches with a stopwatch. Kevin cries the most.' },
  hana: { yes: 'Yes. Cut. No, don\'t cut. Keep rolling. Keep rolling forever.', vow: 'Take one. We\'re keeping take one.', second: 'I\'m back in Malaysia for good. I made a film about us. I need to know how it ends.', end: 'You marry Hana in a terrace house garden in KL, with a garden hose for rain and Marcus holding it. Her wedding video wins a small award. She never lets you watch the blooper reel.' },
  ryan: { yes: 'Yes. No slides, no pitch, no numbers. Just yes.', vow: 'I faked one number once. I\'ll never fake anything with you. Ever.', second: 'I sold the company. First thing I did with the money? Bought a ticket home. To you. If you\'ll have me.', end: 'You marry Ryan at a hawker centre, because "that\'s where it all started". Forty-three hawkers cater it. He gives each one a thank-you card.' },
  nurin: { yes: 'Yes. Objection overruled. By me. Yes.', vow: 'I\'ll argue with you every day, and choose you every night.', second: 'I\'ve just been posted to the courts in Penang. I don\'t know anyone here. Except you. Dinner?', end: 'You marry Nurin in a garden in Kuala Kangsar, where her family is from. She gives her own wedding speech, unopposed, and wins the room.' },
  rachel: { yes: 'Yes. I\'ve signed a hundred contracts. This is the only one I\'m keeping forever.', vow: 'No more working dinners. Only dinners.', second: 'I left the bank. I\'m starting my own firm. My first decision as my own boss: dinner with you. Not a client meeting.', end: 'You marry Rachel at the E&O Hotel. She plays one song on the piano with the jazz trio. Kenneth gives a toast that is mostly about compliance. Everyone cries anyway.' },
  marcus: { yes: '...Yes. I had a list of reasons to say yes. It\'s very long. I\'ll read it to you later.', vow: 'Nobody fights alone. I promise you\'ll never fight alone again.', second: 'I\'m in Penang now. I fixed the fan at my new place. It wasn\'t broken. I was thinking about you.', end: 'You marry Marcus by the sea in Tanjung Bungah. The sound system fails, and he fixes it in his wedding clothes. Hana films everything.' },
};
const LIFE_SINGLE = { t: 'Your Own Story', d: 'You never got married. You got a life instead: friends at every table, godchildren who call you their favourite, and a mamak that still knows your order. Love was always there. It just looked like this.' };

STORY.life1 = [
  { title: 'Chapter', sub: 'Five Years Later', era: 'life', bg: 'home' },
  '2031. You\'re thirty-two. Your mum calls every Sunday to ask the same question.',
  { on: ['mum'] },
  'mum.smile|So? When?',
  W(s => lifeLove(s), [
    { fn: s => { s.flags.life_love = lifeLove(s); } },
    { onFn: s => [s.flags.life_love] },
    'Five years together. One shared apartment, one cat called Teh Tarik, and a fridge covered in photos.',
    'Then one Sunday, {love} comes home with an envelope and a face you\'ve never seen before.',
    { sayFn: s => [s.flags.life_love, 'sad', 'I got the offer. The one I applied for as a joke. It\'s overseas. Three years. They want an answer by Friday.'] },
    { tension: true },
    { ch: { q: 'Five years of your life is standing in the kitchen.', timer: 12, timeout: 2, opts: [
      { t: 'Go with them. You can start again anywhere.', fn: s => { s.stats[s.flags.life_love] += 10; s.stats.stress += 6; }, then: [{ sayFn: s => [s.flags.life_love, 'blush', '...You\'d do that? For me?'] }, 'you|You\'d do it for me. That\'s how I know.'] },
      { t: 'Ask them to stay. Your whole life is here.', set: 'life_fight', fn: s => { s.stats[s.flags.life_love] -= 6; }, then: [{ sayFn: s => [s.flags.life_love, 'angry', 'So my dream is the one that waits. Again.'] }, 'The door closes. Not slammed. Worse. Closed quietly.', { shake: true, sfx: 'sting' }] },
      { t: 'Say nothing.', set: 'life_fight', fn: s => { s.stats[s.flags.life_love] -= 10; s.stats.stress += 10; }, then: ['The silence goes on until it becomes an answer. They take the envelope into the bedroom and close the door.', { sfx: 'sadEnd' }] },
    ] } },
    { tension: false },
    W(s => s.flags.life_fight, [
      { on: [], rain: true },
      'Three days without a single text. In five years, you\'ve never gone three hours.',
      W(s => s.flags.life_love === 'daniel', [{ on: ['ros'] }, 'ros.angry|Adik. I have seen many, many couples. The ones who last are not the ones who never fight. They are the ones who go back first. Go.'], [{ on: ['daniel'] }, 'daniel.angry|{bro}. Listen to me. I\'ve watched you be brave for everybody since Form 1. Be brave for yourself for once. Go.']),
      { ch: { q: 'It\'s pouring. Where do you look for them?', timer: 10, timeout: 2, opts: [
        { t: 'The place you first fell for each other.', fn: s => { s.stats[s.flags.life_love] += 12; }, then: [{ onFn: s => [s.flags.life_love] }, 'They\'re there. Soaked. Like they\'ve been waiting for days.', { sayFn: s => [s.flags.life_love, 'sad', 'I didn\'t want to choose between you and the dream. I wanted you to be the dream with me.'] }, 'you|Then let\'s go. Together. I\'m done choosing safe.', { sfx: 'heart' }] },
        { t: 'Their parents\' house.', fn: s => { s.stats[s.flags.life_love] += 8; }, then: [{ onFn: s => [s.flags.life_love] }, 'Their mum opens the door before you knock. "Finally," she says, and pushes you into the living room.', { sayFn: s => [s.flags.life_love, 'sad', '...You came.'] }, 'you|I\'ll always come. That\'s the whole point.'] },
        { t: 'Wait for them to come home.', fn: s => { s.stats[s.flags.life_love] += 2; }, then: ['A week later, the key turns in the door. They come back. But it takes a long time before the apartment feels warm again.'] },
      ] } },
      { rain: false },
    ]),
    { on: [] },
    'Two months later, you decide. No more waiting for the right moment. You make one.',
    { ch: { q: 'Where do you ask the question?', opts: [
      { t: 'Penang Hill at sunrise.', then: [{ bg: 'hill' }, 'The sun comes up over the bridge. Your hands are shaking so much the ring box rattles.'] },
      { t: 'Gurney Drive, under the fireworks.', then: [{ bg: 'gurney' }, 'The fireworks start right on time. You paid a man named Ah Keong RM300 to make sure.', { sfx: 'firework' }] },
      { t: 'The mamak where you always end up at 2 a.m.', then: [{ bg: 'mamak' }, 'The whole mamak goes quiet when you kneel. The roti man drops his dough.'] },
    ] } },
    { onFn: s => [s.flags.life_love] },
    { ch: { q: 'This is it. What do you say?', timer: 15, timeout: 1, opts: [
      { t: 'The speech you practised in the mirror for a month.', then: ['You get three lines in. Then you forget all of it and just say their name.'] },
      { t: 'Just two words. "Marry me."', then: ['Two words. Your voice cracks on the second one.'] },
      { t: 'Open the box and let them see your face.', then: ['You don\'t say anything at all. You don\'t have to.'] },
    ] } },
    { sayFn: s => [s.flags.life_love, 'blush', LIFE[s.flags.life_love].yes] },
    { sfx: 'heart' },
    { sfx: 'applause' },
    'Somewhere behind you, strangers are clapping. You don\'t hear any of it.',
  ], [
    'Five years single. Kak Ros has set you up on eleven blind dates. You have a spreadsheet to prove it.',
    { on: ['ros'] },
    'ros.laugh|Number twelve, adik! Dentist! Very clean teeth!',
    { ch: { q: 'Blind date number twelve is in an hour.', opts: [
      { t: 'Go. Twelve is a lucky number.', fx: { ros: 3 }, then: ['The dentist talks about gum disease for ninety minutes. You laugh so hard on the drive home that you have to pull over.'] },
      { t: 'Cancel. You\'re tired of pretending.', fx: { stress: -4 }, then: ['ros.sad|Okay, okay. No more dentist. ...I have an accountant.'] },
    ] } },
    { on: [], bg: 'home' },
    { fn: s => { s.tmp.second = s.flags.uni_love ? s.flags.uni_love_id : (['daniel', 'aisyah', 'meiling', 'arjun', 'rachel', 'vivian'].filter(id => s.met[id]).sort((a, b) => s.stats[b] - s.stats[a])[0] || 'daniel'); } },
    { sfx: 'msgIn' },
    'That night, your phone buzzes. A name that makes your heart do something stupid.',
    { onFn: s => [s.tmp.second] },
    { sayFn: s => [s.tmp.second, 'neutral', LIFE[s.tmp.second].second] },
    { ch: { q: 'Your heart is pounding. Again.', opts: [
      { t: 'Go to them. Right now. In your slippers.', fn: s => { s.flags.life_love = s.tmp.second; s.flags.late_love = true; }, then: [{ sayFn: s => [s.tmp.second, 'blush', 'You came. In slippers. ...That\'s the most romantic thing anyone has ever done for me.'] }, { sfx: 'heart' }, 'Fourteen months later, there\'s a ring. You don\'t need a spreadsheet for this one.'] },
      { t: 'Tell them gently that you\'re happy as you are.', set: 'life_single', then: [{ sayFn: s => [s.tmp.second, 'sad', 'Okay. ...Okay. I\'m glad I said it anyway.'] }, 'You mean it. Your life is full. Not every story needs a wedding.'] },
    ] } },
  ]),
  { on: [] },
  { go: 'life2' },
];

STORY.life2 = [
  { title: 'Chapter', sub: 'The Wedding', era: 'life', bg: 'wedding' },
  W(s => s.flags.life_love, [{ look: 'gown' }]),
  W(s => s.flags.life_love, [
    'Six hundred guests. Three caterers. Two families who have argued about the menu for nine months. Your mum has cried four times, and it\'s 10 a.m.',
    'Everyone is here. Old friends from school, from uni, from the office. Uncle Ah Seng is in a batik shirt. Kak Ros is running the whole event with a walkie-talkie.',
    { tension: true, on: ['daniel'] },
    W(s => s.flags.life_love === 'daniel', [{ on: ['ros'] }, 'ros.shock|Adik. Problem. Daniel is missing. Twenty minutes to the ceremony. His phone is off.'], ['daniel.shock|{bro}. Don\'t panic. But {love} is missing. Twenty minutes to the ceremony. Their phone is off.']),
    { ch: { q: 'Twenty minutes. Where are they?', timer: 10, timeout: 2, opts: [
      { t: 'The rooftop. They always go up high when they\'re scared.', then: ['Up the fire stairs, two at a time, in your wedding clothes.'] },
      { t: 'The car park. Sitting in the car with the engine off.', then: ['Level 3. Engine off. Hands on the wheel.'] },
      { t: 'Call everyone you know.', fx: { stress: 10 }, then: ['Forty phone calls later, Kak Ros\'s walkie-talkie crackles: "Found! Level 3!"'] },
    ] } },
    { onFn: s => [s.flags.life_love] },
    { sayFn: s => [s.flags.life_love, 'sad', 'What if we ruin it? Everyone we know got hurt somewhere. Vincent, the jobs, the fights. What if we\'re next?'] },
    { ch: { q: 'They\'re shaking. What do you say?', timer: 12, timeout: 0, opts: [
      { t: '"We won\'t be perfect. We\'ll be us. That\'s the deal."', then: [{ sayFn: s => [s.flags.life_love, 'smile', '...Us. Okay. Us I can do.'] }] },
      { t: '"Then we ruin it together. Better than anything alone."', then: [{ sayFn: s => [s.flags.life_love, 'laugh', 'That is the worst and best vow I\'ve ever heard.'] }] },
      { t: '"The caterer is non-refundable."', fx: { stress: -6 }, then: [{ sayFn: s => [s.flags.life_love, 'laugh', '...Okay. Okay! For the nasi minyak, then.'] }] },
    ] } },
    'They wipe their face, take your hand, and you walk back in together, five minutes late. Nobody notices. Kak Ros notices.',
    { tension: false },
  ], [
    'Daniel is getting married. To Farah, the nurse from Ward 7. It took him six years and forty plates of noodles.',
    { on: ['daniel', 'farah'] },
    'farah.laugh|Visiting hours start at twelve, sir. ...Okay, you can come in.',
    'You\'re in the wedding party. You have a speech in your pocket and three versions on your phone.',
    { on: ['daniel'] },
    'daniel.sad|{bro}. I\'m scared. What if I mess it up? I mess everything up.',
    { ch: { q: 'He\'s sweating through his baju.', opts: [
      { t: '"You never messed up the things that mattered. You\'ll be fine."', fx: { daniel: 6 }, then: ['daniel.smile|...Okay. Okay. If you say so, I believe it. I always have.'] },
      { t: 'Fix his collar and push him out the door.', fx: { daniel: 4 }, then: ['daniel.laugh|Violent. Supportive. Thank you.'] },
    ] } },
  ]),
  { on: ['vincent'], tension: true },
  'During the reception, a man in a plain grey shirt stands at the back of the hall. No sash. No smirk. Vincent.',
  W(s => s.career === 'whistle' || s.career === 'truce' || s.flags.exposed, ['vincent.sad|I\'m not here to ruin anything. I got out last year. I just... I wanted to say sorry. To you. And to Daniel. That\'s all.'], ['vincent.neutral|Don\'t worry. I\'m not on the guest list. I just wanted to see what winning looks like. ...It looks like this, doesn\'t it. Not the title. This.']),
  { ch: { q: 'Six hundred guests haven\'t noticed him yet.', opts: [
    { t: 'Invite him to sit down and eat. "Nobody fights alone. Not even you."', set: 'forgave_vin', then: ['vincent.sad|...You were always the better one. I hated that for fifteen years.', 'He eats one plate of nasi minyak in silence, shakes Daniel\'s hand, and leaves. You never see him again. It feels like an ending.'] },
    { t: 'Ask Daniel to walk him out.', then: ['Daniel walks him to the gate. They talk for a long time. When Daniel comes back, his eyes are red, and he doesn\'t say why.'] },
    { t: 'Ignore him. Today isn\'t about him.', then: ['When you look again, he\'s gone. Only a red packet is left on his chair. Inside: RM88 and a note that just says "Sorry."'] },
  ] } },
  { tension: false },
  W(s => s.flags.life_love, [
    W(s => s.flags.life_love === 'daniel', [{ on: ['ros'] }, 'ros.laugh|I told you! At the annual dinner I said, next year I find you someone. Okay, it took longer. But I was RIGHT.'], [{ on: ['daniel'] }, 'daniel.laugh|I\'ve known {name} since Form 1, when I fell off a chair and they were the only one who didn\'t laugh. ...That\'s a lie. They laughed. But they helped me up first. That\'s the whole speech. That\'s who they are.']),
    { sfx: 'applause' },
    { onFn: s => [s.flags.life_love] },
    'The band starts your song. The lights go down. It\'s just the two of you in the middle of six hundred people.',
    { sayFn: s => [s.flags.life_love, 'blush', LIFE[s.flags.life_love].vow] },
    { sfx: 'firework' },
    'You dance badly. Nobody cares. Your mum cries a fifth time.',
  ], [
    { on: ['daniel'] },
    'Your turn. The microphone. Three hundred faces.',
    { ch: { q: 'Your speech for Daniel.', opts: [
      { t: 'Tell the story of the chair in Form 1.', fx: { daniel: 6 }, then: ['The whole hall laughs. Then it goes very quiet when you say, "He\'s the one who keeps getting back up." Daniel is ugly-crying.'] },
      { t: 'Roast him gently for five minutes.', fx: { daniel: 4, stress: -4 }, then: ['Farah laughs the loudest. Daniel pretends to be offended, then steals the mic to roast you back.'] },
    ] } },
    'At the end of the night, you dance with Kak Ros, then with Daniel\'s mum, then alone on the empty floor while the band packs up. Your life is full. You didn\'t need a wedding to know that.',
  ]),
  { on: [] },
  { go: 'life3' },
];

STORY.confess.hana = {
  open: ['hana.neutral|I\'m flying back to London on Sunday. So I\'m going to be brave for once, because you taught me how.', 'hana.blush|I never stopped. Not in London, not in ten years, not tonight. I still like you. Stupidly. There. Cut.'],
  right: 'Then don\'t cut. Keep rolling. I\'m not letting you go twice.',
  wrong: 'Wow, London really made you dramatic!',
  yes: ['hana.laugh|...Keep rolling. Okay. Okay!', { sfx: 'heart' }, 'She kisses you on the balcony while the fireworks go off, and somewhere, you swear, a camera is still recording.'],
  no: ['hana.sad|Dramatic. Right. That\'s me. Forget it.'],
};
STORY.confess.ryan = {
  open: ['ryan.neutral|I\'ve pitched to a hundred investors. None of them scared me like this.', 'ryan.blush|I built two companies trying to become someone who deserved you. I think I just needed to come home and say it. I like you. I never stopped.'],
  right: 'You never had to become anyone. I liked the guy with the terrible kopi.',
  wrong: 'Is this another pitch? Where are the slides?',
  yes: ['ryan.laugh|...The terrible kopi guy. Okay. I can be him forever.', { sfx: 'heart' }, 'He kisses you while the fireworks burst over Gurney, and for once, Ryan Lee has nothing to say.'],
  no: ['ryan.sad|Ha. Yeah. Old habits. Sorry.'],
};
STORY.confess.nurin = {
  open: ['nurin.neutral|I\'m not good at losing. So I\'ll go first, before I lose my nerve.', 'nurin.blush|I liked you at the debate. I liked you on the field. I liked you at that kenduri. I rest my case. Your turn.'],
  right: 'No rebuttal. I like you too.',
  wrong: 'Is this a moot court exercise?',
  yes: ['nurin.laugh|No rebuttal. Best two words I\'ve ever heard.', { sfx: 'heart' }, 'She kisses you by the sea wall like she\'s closing an argument she always knew she would win.'],
  no: ['nurin.sad|...Moot. Right. Case dismissed.'],
};
STORY.confess.rachel = {
  open: ['rachel.neutral|The launch is live. As of midnight, I am officially not your client.', 'rachel.blush|I\'ve spent my whole career saying the right thing in meetings. Tonight I don\'t want to say the right thing. I want to say this. I like you. Very much.'],
  right: 'Then it\'s a good thing we\'re not in a meeting.',
  wrong: 'Is this going in the project report?',
  yes: ['rachel.laugh|...No. It is not.', { sfx: 'heart' }, 'She kisses you at the edge of the balcony, and for the first time since you met her, Rachel Tan is not in control. She seems to like it.'],
  no: ['rachel.sad|Ha. No. Of course. Forget I said anything. Professional.'],
};
STORY.confess.marcus = {
  open: ['marcus.neutral|I made a list of reasons not to say this. It was very long. Then I threw it away.', 'marcus.blush|I like you. Since the porch. Since the blanket. Since forever. I\'m sorry it took me ten years and a different city to say it.'],
  right: 'Don\'t be sorry. Nobody fights alone. Not even with this.',
  wrong: 'Marcus, did someone dare you to say that?',
  yes: ['marcus.laugh|...Nobody fights alone. Okay. I\'m going to remember this for the rest of my life.', { sfx: 'heart' }, 'He kisses you very carefully, like you\'re something he built and is scared to break. Then not carefully at all.'],
  no: ['marcus.sad|...No. Nobody dared me. Never mind.'],
};

// ---------- endings ----------
const ENDINGS = {
  career: {
    teamlead: { t: 'Team Lead', d: 'Kenneth calls your name. The whole floor claps. Daniel claps loudest. In January you rewrite the rota so nobody gets dumped with someone else\'s reports ever again.' },
    whistle: { t: 'The Takedown', d: 'Security walks Vincent out of the ballroom in front of everyone. On Monday, the police visit Kestrel Tech. Kenneth makes you Team Lead and says, quietly, "Thank you for being brave when it was hard."' },
    soldout: { t: 'Sold Out', d: 'Three months later, the police raid Kestrel Tech. Melissa\'s phone has your name in it, right under Vincent\'s. You give back the money, your job and your lanyard. You keep the lesson.' },
    fired: { t: 'Fired', d: 'Vincent wins the room. On Monday, HR walks you out with a cardboard box. Three months later, Kestrel Tech is in the news for stolen data, and Vincent quietly disappears. Nobody ever says sorry.' },
    shadow: { t: 'Vincent\'s Shadow', d: 'Vincent gets Team Lead. True to his word, you get the best accounts. Nobody in the office eats lunch with you anymore. Not even Daniel.' },
    passed: { t: 'Passed Over', d: 'Vincent gets Team Lead. He smiles at you from the stage, exactly like he did back in Form 5. Next year, you tell yourself.' },
    fresh: { t: 'Fresh Start', d: 'In March you land at Changi with two suitcases and a new lanyard. You still check the 5 Sains 1 group chat every night.' },
    burnout: { t: 'Burnout', d: 'One morning you just can\'t get out of bed. Your doctor gives you two weeks of MC and a stern talk. You learn, the hard way, that you\'re allowed to rest.' },
  },
  romance: {
    aisyah: { t: 'Aisyah', d: 'Every Saturday, 5:55 a.m., Penang Hill. She is never late. Eventually, neither are you.' },
    meiling: { t: 'Mei Ling', d: 'In spring, Kenneth finally lets her paint a mural in the office pantry. Fish, waves and a bridge. Your name is hidden in the waves.' },
    arjun: { t: 'Arjun', d: 'You fly to KL one weekend a month. He meets you at arrivals every single time, holding two coffees.' },
    daniel: { t: 'Daniel', d: 'You still play badminton. He still loses. He now insists it\'s on purpose.' },
    hana: { t: 'Hana', d: 'She moves her studio from London to Penang. Her first film shot here is about a terrace house in KL, three strangers and one flood.' },
    ryan: { t: 'Ryan', d: 'He finally opens a company in Penang. The first rule in the office: nobody fakes the numbers. Ever.' },
    nurin: { t: 'Nurin', d: 'She opens her own law practice in George Town. The only rule on the wall: nobody keeps a notebook of anyone\'s mistakes.' },
    rachel: { t: 'Rachel', d: 'The launch goes live. The contract ends. The very next day she takes you to dinner and pays, because she is no longer your client.' },
    marcus: { t: 'Marcus', d: 'He fixes everything in your apartment that isn\'t broken. You let him. Every Sunday, two cans of 100 Plus on the balcony.' },
    caught: { t: 'Caught Out', d: 'By Monday, the whole office knows. Both of them stop talking to you. Kak Ros says it\'s the best annual dinner in ten years.' },
    friend: { t: 'Friend-Zoned', d: 'You said the wrong thing at the worst moment. You stay friends. Mostly. Some lunches are a little awkward.' },
    single: { t: 'Single and Thriving', d: 'No romance this year. You have a career, a group chat full of old friends, and a mamak that knows your order. Honestly? Not bad.' },
  },
};
const BURNOUT_UNI = 'Third year. No sleep, two part-time jobs and four deadlines. You faint in the library and wake up in the campus clinic with Hana holding your hand. You take a semester off. Some lessons aren\'t in the syllabus.';
const BURNOUT_SCHOOL = 'The week before trial exams, you collapse in the school hall from no sleep and no food. Your parents take you home and make you rest. You learn, the hard way, that you\'re allowed to rest.';

// ---------- texting at night ----------
const TEXTS_SCHOOL = {
  siti: [
    { msgs: ['Did you finish the Bio diagrams?', 'Don\'t lie.'], opts: [
      { t: 'Finished. Coloured. Labelled. Laminated.', fx: { siti: 6, rep: 1 }, reply: 'Laminated?? Okay. I respect that.' },
      { t: '...Define "finish".', fx: { siti: 3 }, reply: 'I\'m coming to your house tomorrow. 8 a.m.' },
    ] },
    { msgs: ['Can I tell you something?', 'Sometimes I\'m scared I\'m only good at school. Like, what if outside school I\'m nothing.'], opts: [
      { t: 'You\'d be great anywhere. You\'re not just good at school, you\'re good at being in charge.', fx: { siti: 7 }, reply: 'Hmm. Okay. Saving this message.' },
      { t: 'Nobody knows what they\'re good at yet. We\'re 17.', fx: { siti: 5, stress: -2 }, reply: 'True. Okay. Go sleep.' },
    ] },
  ],
  priya: [
    { msgs: ['[photo: a drawing of the class, everyone as different fish]', 'Which fish are you'], opts: [
      { t: 'The pufferfish obviously.', fx: { priya: 6 }, reply: 'Hahaha correct. Daniel is the clownfish.' },
      { t: 'Can I keep a copy of this??', fx: { priya: 7 }, reply: 'Really? Okay. I\'ll print it for you.' },
    ] },
    { msgs: ['My mum found my sketchbook.', 'She said drawing is a waste of time.'], opts: [
      { t: 'Your drawings are the opposite of a waste of time.', fx: { priya: 7 }, reply: 'Thank you. I needed someone to say it.' },
      { t: 'Hide it better next time. Under the Add Maths book. Nobody opens that.', fx: { priya: 5, stress: -2 }, reply: 'Hahaha. Genius.' },
    ] },
  ],
  kevin: [
    { msgs: ['Did you see my three-pointer today', 'Be honest', 'Actually don\'t be honest, just say it was amazing'], opts: [
      { t: 'It was amazing. Truly. Michael Jordan is crying.', fx: { kevin: 6 }, reply: 'I KNEW it.' },
      { t: 'It hit the rim twice first.', fx: { kevin: 3 }, reply: 'That was STYLE.' },
    ] },
    { msgs: ['Random question', 'Do you think my dad will ever come to a game'], opts: [
      { t: 'If he doesn\'t, I\'ll scream loud enough for two people.', fx: { kevin: 7 }, reply: '...Okay that actually made me feel better.' },
      { t: 'Have you asked him straight?', fx: { kevin: 5 }, reply: 'No. Maybe I should.' },
    ] },
  ],
  daniel: [
    { msgs: ['{bro}', 'what is a logarithm', 'asking for a friend', 'the friend is me'], opts: [
      { t: 'Call me. I\'ll explain. Bring snacks.', fx: { daniel: 7, rep: 1 }, reply: 'YOU\'RE THE BEST. Calling in 2 min.' },
      { t: 'Google it, Daniel.', fx: { daniel: 1 }, reply: 'Google made it worse.' },
    ] },
    { msgs: ['Do you think we\'ll still be friends when we\'re old', 'Like 27'], opts: [
      { t: 'Obviously. You can\'t get rid of me.', fx: { daniel: 7 }, reply: 'Good. Pinky promise. Screenshot this.' },
      { t: '27 is not old, Daniel.', fx: { daniel: 4 }, reply: 'It\'s SO old.' },
    ] },
  ],
};
const TEXTS = {
  aisyah: [
    { req: s => s.flags.defended_aisyah, msgs: ['Kenneth read the email trail. I was right.', 'Not that I care. I care a little.'], opts: [
      { t: 'Of course you were right. You\'re always right.', fx: { aisyah: 6 }, reply: 'Correct. Finally someone admits it.' },
      { t: 'Go to sleep, Aisyah. It\'s 11 p.m.', fx: { aisyah: 4, stress: -2 }, reply: '...Fine. Good night. You too.' },
    ] },
    { msgs: ['Random question. Where do you want to be in five years?'], opts: [
      { t: 'Leading a team. Maybe this one.', fx: { aisyah: 6, rep: 1 }, reply: 'Good. Ambition looks good on you.' },
      { t: 'Honestly? Happy. Whatever that looks like.', fx: { aisyah: 5 }, reply: 'Hm. I should think about that more.' },
    ] },
    { msgs: ['I made too much rendang. Bringing some tomorrow.', 'For the team. Not for you specifically.'], opts: [
      { t: 'Save me the biggest piece. Specifically.', fx: { aisyah: 7 }, set: 'fl_aisyah', reply: '...Fine. Specifically.' },
      { t: 'The team thanks you.', fx: { aisyah: 3 }, reply: 'The team is welcome.' },
    ] },
  ],
  meiling: [
    { req: s => s.flags.helped_ml, msgs: ['The client approved it!!', 'They said it feels "friendly but serious". That\'s us. We did that.'], opts: [
      { t: 'We make a good team.', fx: { meiling: 7 }, reply: 'We do. I think so too.' },
      { t: 'You did that. I just ordered the McDonald\'s.', fx: { meiling: 5 }, reply: 'The McDonald\'s was crucial.' },
    ] },
    { msgs: ['Can\'t sleep. Drawing again.', '[photo: a small sketch of the office pantry, with you in it]'], opts: [
      { t: 'Is that me? I look way cooler than real life.', fx: { meiling: 6 }, reply: 'No. That\'s exactly how you look to me.' },
      { t: 'You should sleep. Early meeting.', fx: { meiling: 2, stress: -2 }, reply: 'Okay, okay. Good night.' },
    ] },
    { msgs: ['Do you ever feel like you\'re in the wrong life?'], opts: [
      { t: 'Less, lately. Since I started here.', fx: { meiling: 7 }, set: 'fl_meiling', reply: '...Since you started here? Or since you met me?' },
      { t: 'You can always change it. It\'s not too late.', fx: { meiling: 4 }, reply: 'Maybe. Thank you.' },
    ] },
  ],
  arjun: [
    { msgs: ['Survived the day? The client called me nine times. NINE.'], opts: [
      { t: 'Poor Arjun. Want me to send sympathy roti?', fx: { arjun: 6 }, reply: 'Yes. Deliver it personally.' },
      { t: 'Nine is nothing. I had two deadlines and a printer jam.', fx: { arjun: 4, rep: 1 }, reply: 'Okay, you win. The printer jam is the worst part.' },
    ] },
    { msgs: ['Unrelated. Do you like durian?', 'This is very important information.'], opts: [
      { t: 'Musang King only. I have standards.', fx: { arjun: 6 }, reply: 'Marry me. Kidding. Unless?' },
      { t: 'I can\'t stand it.', fx: { arjun: 2 }, reply: 'Wow. Okay. I\'m reconsidering everything.' },
    ] },
    { msgs: ['Honest question. Do you think I\'m a player?'], opts: [
      { t: 'A bit. But I think it\'s an act.', fx: { arjun: 7 }, set: 'fl_arjun', reply: '...Yeah. It is. You\'re annoyingly perceptive.' },
      { t: 'I don\'t really know you that well yet.', fx: { arjun: 3 }, reply: 'Fair. We should fix that.' },
    ] },
  ],
  daniel: [
    { msgs: ['{bro}!!!', 'I passed my cloud cert!!!', '89%!!!'], opts: [
      { t: 'LET\'S GO! Supper is on me tomorrow.', fx: { daniel: 7 }, reply: 'You\'re the best. THE BEST.' },
      { t: 'Nice. What did you get wrong?', fx: { daniel: 1, rep: 1 }, reply: '...the 11% I didn\'t study. Thanks for the support.' },
    ] },
    { msgs: ['Found my old Form 5 name tag', 'Should I wear it to the annual dinner', 'Be honest'], opts: [
      { t: 'You HAVE to. I\'ll find mine too.', fx: { daniel: 6, stress: -3 }, reply: 'DREAM TEAM REUNION.' },
      { t: 'Please don\'t.', fx: { daniel: 2 }, reply: 'Too late, I already ironed it.' },
    ] },
    { msgs: ['You awake?', 'Nothing. I just like talking to you.'], opts: [
      { t: 'Me too. Talk to me till I fall asleep?', fx: { daniel: 8 }, set: 'fl_daniel', reply: 'Okay. Okay. Deal. So anyway, my mother...' },
      { t: 'Haha, go to sleep, Daniel.', fx: { daniel: 3 }, reply: 'Yes boss. Good night boss.' },
    ] },
  ],
};
const ROS_SUPPER = [
  ['ros.smirk|You know Vincent? Last year a junior made a big mistake and got transferred. Everybody knows Vincent was the one in charge. Nobody can prove.', 'ros.neutral|Same as school. Be careful with that one.'],
  ['ros.smirk|Small tip. IT keeps version history of everything on the shared drive. Who opened, who edited. Everybody forgets. My son doesn\'t forget.'],
  ['__hint__'],
];

