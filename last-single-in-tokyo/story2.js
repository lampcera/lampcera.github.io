// ===== STORY, chapters 7 to 13 =====
const main = s => (s.main ? [s.main] : []);
const byLove = o => ({ gen: s => o[s.main] || o.none || [] });

STORY.c7 = [
  { title: 7, sub: 'The Crack', era: 'year', bg: 'street' },
  `July. The notice is stuck to every door on Hidamari Street. The cat who is mayor has been sick on one.`,
  { on: ['genzo', 'daigo'] },
  `Emergency meeting in the bathhouse. Boss Daigo's crying into a towel. The towel has given up.`,
  `genzo.neutral|There is a law. If the ward votes a street "living heritage", nobody may touch it. The vote is on the twenty-third of December.`,
  { on: ['kota', 'riku'] },
  `kota.neutral|Last time, that vote got four people. One of them was lost.`,
  `riku.smile|So we need a FESTIVAL! On the same night! The biggest one EVER!`,
  { ch: { q: `Everybody turns to look at you, for some reason.`, opts: [
    { t: `Stand on a chair. "Then we'll give them the best night of their lives!"`, fx: { street: 12, dig: 4 }, then: [`The chair breaks. The speech was still good.`, { on: ['imani', 'safiya'] }, `imani.smile|I'm in.`, `safiya.love|I'm SO in. I'm going to build something ILLEGAL!`] },
    { t: `"First, let's find out why Kamiya wants it so badly."`, fx: { street: 8, reiji: 4 }, then: [`genzo.smile|Hm. A question before a shout. You've grown one centimetre.`] },
  ] } },
  byPath({ uni: [{ go: 'c7_uni' }], work: [{ go: 'c7_work' }], manga: [{ go: 'c7_manga' }], host: [{ go: 'c7_host' }] }),
  { bg: 'bridge', on: ['reiji'] },
  `That night, under the railway bridge, somebody's sitting on the ground in a two-hundred-thousand-yen suit, eating a convenience store pudding in secret.`,
  `reiji.shock|...You didn't see this.`,
  { ch: { q: `Reiji Kamiya has caramel on his chin.`, opts: [
    { t: `Sit down next to him. Take out your own pudding.`, fx: { reiji: 14 }, set: 'pudding', then: [`Two puddings. One train going over. Nobody says anything for a while.`, `reiji.neutral|My father chose this project for me. He chose my university. He chose my glasses. I have perfect eyesight.`, `reiji.sad|When I was seven, my nanny used to bring me to that bathhouse. Boss Daigo put me on his shoulders. It's the only time I've been... tall.`] },
    { t: `"You're knocking down my home."`, fx: { reiji: 3, dig: 3 }, then: [`reiji.sad|I know what I'm doing. I know the exact number of people. It's sixty-three.`, `reiji.neutral|I counted them twice. I was hoping to be wrong.`] },
    { t: `Take a photo. Blackmail.`, fx: { reiji: -10, street: 3 }, set: 'pudding_photo', then: [`reiji.neutral|...Yes. That's what he would do, too.`, `He gets up, and leaves the pudding there. It feels like you've won something, and it doesn't feel good.`] },
  ] } },
  { evening: true },
  { go: 'c8' },
];
STORY.c7_uni = [
  { bg: 'campus' },
  `You get your seminar report back. Top marks. Then you see page nine. Your numbers, your maps, your interviews with the grandmothers. With a Kamiya Group stamp on every page.`,
  `They're using your homework to justify the demolition.`,
  { ch: { q: `The professor's pen is waiting. He needs your signature to publish it.`, timer: 10, timeout: 2, opts: [
    { t: `Refuse. "Those people trusted me with that data."`, fx: { path: 6, street: 10, dig: 5 }, then: [`Professor Oda looks at you over his glasses for a long time. Then he puts the pen away.`, `"Then write me a better report," he says. "One that wins."`] },
    { t: `Sign it, but add your own chapter: "What it would cost to lose it."`, fx: { path: 12, street: 6 }, then: [`You write it in one night. Forty pages. It's the first thing you've ever written that made you angry.`] },
    { t: `Sign. It's only homework.`, fx: { path: 6, street: -8, dig: -5 }, then: [`You sign it. Your hand feels like it belongs to somebody else.`] },
  ] } },
];
STORY.c7_work = [
  { bg: 'sento', on: ['daigo'] },
  `You're looking for spare light bulbs in the office when you find the letters. Eleven of them. All from the bank. All red.`,
  `Hidamari-yu has been losing money for three years. Boss Daigo has been paying your wages by selling his sumo trophies.`,
  { ch: { q: `He's in the doorway. He fills it completely.`, timer: 10, timeout: 2, opts: [
    { t: `"Why didn't you tell me?"`, fx: { daigo: 12, path: 5 }, then: [`daigo.sad|...You were happy. You sing. When you scrub.`, `daigo.sad|...It's nice. When someone sings.`, `You hug him. It's like hugging a warm wall that's crying.`] },
    { t: `Roll up your sleeves. "Night baths. Live music. Milk cocktails. We start tonight."`, fx: { path: 14, daigo: 6, street: 6 }, then: [`By August there's a queue round the corner. Somebody online calls it "the sexiest bathhouse in Tokyo". Daigo has to go and lie down.`] },
    { t: `Pretend you haven't seen them.`, fx: { path: -2, daigo: -4 }, then: [`You put them back. He knows. You know he knows. You both scrub a lot of tiles that day.`] },
  ] } },
];
STORY.c7_manga = [
  { bg: 'desk', on: ['kuroda'] },
  `You've got new pages. "The Four Goddesses of Hidamari Street." A shy violinist. An engineer who can't lose. A tattooed runaway. A dancer who sees everything.`,
  `Ms. Kuroda reads it once. She takes off her glasses. She reads it again.`,
  `kuroda.shock|These women are alive. I'd fight all four of them. I'd LOSE to all four of them.`,
  `kuroda.smirk|I'll print it. One chapter, September issue. They do know they're in it, yes?`,
  { ch: { q: `They don't know they're in it.`, timer: 10, timeout: 2, opts: [
    { t: `"Give me a day. I have to ask them first."`, fx: { path: 8, kaede: 6, safiya: 6, imani: 6, natsumi: 6, dig: -3 }, set: 'asked_manga', then: [`You ask. It's the scariest day of your life.`, `Kaede wants more swearing. Safiya wants to win more. Imani wants better boots. Natsumi has drawn over your hands, because the signing was all wrong.`, `The pages come out twice as good.`] },
    { t: `Change the names and the hair.`, fx: { path: 8 }, then: [`You change the names. You change the hair. Everybody on the street works it out in about four seconds. At least you tried.`] },
    { t: `"...Yes. Of course they do."`, fx: { path: 14, dig: -6 }, set: 'secret_manga', then: [`kuroda.neutral|Good.`, `She's looking at you like she can see right through to the stapler.`] },
  ] } },
];
STORY.c7_host = [
  { bg: 'club', on: ['romeo'] },
  `Romeo's in the back room with the lights off. There's a letter in his hand. You recognise the logo.`,
  `romeo.sad|They own the building, kid. Kamiya. They've owned it for a year. I've been paying rent to a shark.`,
  `romeo.neutral|They'll let me keep the club. If my best host brings them the name of everyone on Hidamari Street who might be ready to sell.`,
  `romeo.neutral|My best host is you, by the way. Congratulations. I'd planned a cake.`,
  { ch: { q: `The chandelier buzzes. A plastic crystal falls off.`, timer: 10, timeout: 2, opts: [
    { t: `"No. And you don't want me to."`, fx: { path: 6, romeo: 12, dig: 6, street: 5 }, then: [`He laughs, and it breaks in the middle.`, `romeo.sad|Rejection number 1,205. And it's the first one that's made me proud.`] },
    { t: `"Give them names. Fake ones."`, fx: { path: 12, romeo: 8, street: 6 }, then: [`You write a list. Mr. Tama Neko, 3-1-4. He's the cat. Kamiya sends the cat eleven letters and a fruit basket.`] },
    { t: `"...How many names?"`, fx: { path: 8, street: -10, dig: -8 }, set: 'gave_names', then: [`You give them two. Just two. You tell yourself that's not many. It's two families.`] },
  ] } },
];

STORY.c8 = [
  { title: 8, sub: 'Fireworks', era: 'year', bg: 'streetn', look: 'yukata' },
  `August. The Sumida River fireworks. A million people, twenty thousand rockets, and one of you in a borrowed yukata that's on inside out.`,
  { on: ['romeo'] },
  `romeo.neutral|Listen to me, kid. In Japan, who you watch the fireworks with means something. Choose with your chest.`,
  { ch: { q: `Who do you watch the fireworks with?`, big: true, optsFn: s => [
    ...LOVES.filter(id => s.flags['fl_' + id] && s.stats[id] >= 18).sort((a, b) => s.stats[b] - s.stats[a]).map(id => ({ t: `${CASTINFO[id].name}.`, fx: { [id]: 6 }, fn: st => { st.main = id; } })),
    { t: `Nobody. I'm going with Tetsu.`, fx: { tetsu: 8 }, fn: st => { st.main = null; } },
  ] } },
  { bg: 'river', on: ['tetsu'] },
  `Tetsu's by the river, holding two candy apples and sweating.`,
  `tetsu.blush|Bro. I have to tell you something. Don't be angry.`,
  `He steps to one side. Behind him is a police officer. She's very small. She's holding his hand.`,
  `tetsu.blush|This is Minami. She's, um. She arrested me in February. For the cart. And then she came back for noodles. And then she just kept... coming back.`,
  `you|FEBRUARY?! The bet was in JANUARY!`,
  `tetsu.sad|I didn't know how to say it! You were so lonely! I didn't want to be happy AT you!`,
  { ch: { q: `Your best friend has been hiding a whole girlfriend.`, opts: [
    { t: `Hug him. "You idiot. I'm so happy for you."`, fx: { tetsu: 14, dig: 5 }, then: [`He cries. Minami cries. You all cry. A passing child gives you a tissue.`] },
    { t: `"The radish suit is going to look SO good on you."`, fx: { tetsu: 8 }, then: [`tetsu.shock|Technically I'm not single at Christmas! Technically I've WON!`, `Minami is writing something down. You think it's a warning.`] },
    { t: `Steal his candy apple and walk off without a word.`, fx: { tetsu: 5, dig: 2 }, then: [`You get ten metres. You come back. You give him half. That's friendship.`] },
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
    `${s.main}.blush|You came. ...I wasn't sure you'd come.`,
    `${A}, in a yukata, under the lanterns. You forget your own name for a moment. Then you hear someone else say it.`,
    { on: [s.main, s.rival], sfx: 'sting', shake: true },
    `${s.rival}.smile|{name}! There you are! You said you'd...`,
    `${s.rival}.shock|...Oh.`,
    `${s.main}.angry|"Oh"? What does "oh" mean?`,
    `A firework goes off. It's shaped like a heart. The timing's appalling.`,
    { tension: true },
    { ch: { q: `Two yukata. One you. Say something. ANYTHING.`, timer: 9, timeout: 3, opts: [
      { t: `The truth. "I'm sorry, ${B}. I should've told you. It's ${A}."`, fx: { [s.main]: 12, [s.rival]: -18, dig: -3 }, fn: st => { delete st.flags['fl_' + st.rival]; }, then: [`${s.rival}.sad|...Okay. That's... at least you said it to my face.`, `She gives you her candy apple. She doesn't look angry. That's much worse.`, { on: [s.main] }, `${s.main}.neutral|That was horrible. ...You did it right, though.`] },
      { t: `The other truth. "I'm sorry, ${A}. It's ${B}."`, fx: { [s.rival]: 14, [s.main]: -20, dig: -4 }, fn: st => { const m = st.main; delete st.flags['fl_' + m]; st.main = st.rival; st.rival = m; }, then: [`${s.main}.sad|...You invited me. To tell me that.`, `She unties the ribbon from her wrist, puts it in your hand, and walks into the crowd.`, { on: [s.rival] }, `${s.rival}.neutral|...I don't know whether I should be happy right now.`] },
      { t: `"This is my cousin."`, fx: { dig: -10 }, set: 'two_timer', then: [`${s.rival}.neutral|...Your cousin.`, `${s.main}.neutral|...His cousin.`, `They look at each other. They look at you. They decide, separately, to believe you for now. It's like watching two people put a bomb in a drawer.`, { on: [s.main] }] },
      { t: `Jump in the river.`, fx: { dig: -18, [s.main]: 4, [s.rival]: 2 }, set: 'two_timer', then: [{ splash: true }, `It's surprisingly refreshing. By the time the coastguard gets you out, they've both been laughing too hard to stay angry. For now.`, { on: [s.main] }] },
    ] } },
    { tension: false },
  ]; } },
];
STORY.fw_kaede = [
  { bg: 'river', on: ['kaede'] },
  `The crowd's too much for her. A million people. You find a gap behind a drinks machine, big enough for exactly two.`,
  `kaede.blush|It's loud. I like it when it's loud. No one's listening to me.`,
  `The sky goes gold. She says something under the noise.`,
  { ch: { q: `You didn't catch it. She's gone scarlet.`, opts: [
    { t: `"Say it again. When it's quiet."`, fx: { kaede: 12 }, then: [`The last rocket fades. A million people hold their breath. And in that silence, in front of all of them, she says it out loud.`, `kaede.blush|I said I like you.`, `Forty people turn round. She doesn't hide.`, { sfx: 'heart' }] },
    { t: `Kiss her.`, fx: { kaede: 14 }, set: 'kiss_kaede', then: [`She makes the kettle noise.`, { kiss: 'kaede' }, `Then she grabs you by the collar and kisses you back, like someone who's been swearing by text message for four months.`, { sfx: 'firework' }, { sfx: 'heart' }, { text: 'kaede', msgs: [`I AM STANDING NEXT TO YOU AND I CAN'T SPEAK SO I'M TYPING`, `again`] }] },
  ] } },
];
STORY.fw_safiya = [
  { bg: 'river', on: ['safiya'] },
  `One metre apart on the river wall. Faiz is on the tripod. He's brought his mum, two aunties and a neighbour. They've got snacks.`,
  `safiya.smile|In Penang we watch fireworks from the ferry. You'd like it. It smells of diesel and fried bananas.`,
  { ch: { q: `Between you there's one metre, and a sleeve.`, opts: [
    { t: `Hold out the end of your sleeve to her.`, fx: { safiya: 14 }, then: [`She looks at it. She looks at the tripod. The tripod very slowly turns to face the river. You can hear an auntie saying "GIVE THEM PRIVACY, FAIZ."`, { near: 'safiya' }, `Safiya takes the very end of your sleeve between two fingers.`, `safiya.blush|...This is the most scandalous thing I've ever done.`, `You watch the whole show like that. You've never felt anything so loud.`, { sfx: 'heart' }] },
    { t: `"Would you take me there? To Penang?"`, fx: { safiya: 12 }, then: [`safiya.shock|...You know what it means, if I bring a boy home.`, `you|It means I'll be judged by the ferry.`, `safiya.love|By EVERYONE. By the ferry, by the bananas, by a woman called Auntie Zaharah who isn't even related to us.`, { sfx: 'heart' }] },
  ] } },
];
STORY.fw_imani = [
  { bg: 'river', on: ['imani'] },
  `She's found a rooftop. She won't say how. There's a broken padlock. She's got two beers and no shoes on.`,
  `imani.smile|Best seats in Tokyo. If anyone asks, we're here to fix the aerial.`,
  `Red light. Blue light. It slides over the flowers on her shoulders, and they look like they're moving.`,
  { ch: { q: `She's caught you looking. She's turned round so you can look properly.`, opts: [
    { t: `"Which one hurt the most?"`, fx: { imani: 12 }, then: [`imani.neutral|...Nobody asks that. They ask what it cost.`, `She points at a small one, by her collarbone. A key.`, `imani.neutral|The flat in London. The day I left. I keep thinking I'll cover it up. I never do.`, `You touch it, once, with one finger. She shuts her eyes.`, { sfx: 'heart' }] },
    { t: `Kiss her before you can think about it.`, fx: { imani: 14 }, set: 'kiss_imani', then: [{ kiss: 'imani' }, `She lets you. For about one second. Then she takes over.`, { sfx: 'firework' }, { sfx: 'heart' }, `When you open your eyes, the fireworks have finished. They finished ten minutes ago.`, `imani.smirk|That's one cherry. I'm charging interest.`] },
  ] } },
];
STORY.fw_natsumi = [
  { bg: 'river', on: ['natsumi'] },
  `She drags you right to the front, where it's loudest. She takes your hand, and presses it flat against her chest, just under her throat.`,
  `natsumi.love|WAIT for it.`,
  { sfx: 'firework', shake: true },
  `You feel it. The boom goes through her ribs and into your palm.`,
  `natsumi.smile|That's how I hear them. Good, right?`,
  { ch: { q: `Her heart's going faster than the rockets.`, opts: [
    { t: `Sign: "I like you." Get it right.`, fx: { natsumi: 14 }, then: [`You don't get it right.`, `natsumi.laugh|You LEMON me?`, `natsumi.blush|...I lemon you too, idiot.`, { sfx: 'heart' }] },
    { t: `Kiss her on the biggest boom.`, fx: { natsumi: 14 }, set: 'kiss_natsumi', then: [`You count it. Three. Two. One.`, { kiss: 'natsumi' }, { sfx: 'firework', shake: true }, { sfx: 'heart' }, `You both feel it. You genuinely can't tell which part was the firework.`, `natsumi.love|AGAIN. For science.`] },
  ] } },
];
STORY.fw_none = [
  { bg: 'river', on: ['tetsu'] },
  `So you watch the fireworks with your best friend and a policewoman. You're the third wheel. You're holding everybody's bags.`,
  `tetsu.neutral|You okay, bro?`,
  { ch: { q: `The sky's doing its best.`, opts: [
    { t: `"Yeah. Actually, I am."`, fx: { dig: 10, tetsu: 6 }, then: [`It's funny. You came out this year looking for one person. You turn round, and there's half a street here that saved you a seat.`] },
    { t: `"Pass me the squid."`, fx: { dig: 4, tetsu: 4 }, then: [`He passes you the squid. He holds your shoulder for a bit. It's good squid.`] },
  ] } },
];

STORY.c9 = [
  { title: 9, sub: 'The Truth Comes Out', era: 'year', bg: 'shrine', look: '' },
  `October. The leaves on the shrine hill go red all at once, like they've just remembered something embarrassing.`,
  { gen: s => s.flags.secret_manga ? [{ go: 'manga_blow' }] : [] },
  byLove({ kaede: [{ go: 'c9_kaede' }], safiya: [{ go: 'c9_safiya' }], imani: [{ go: 'c9_imani' }], natsumi: [{ go: 'c9_natsumi' }], none: [{ go: 'c9_none' }] }),
  { evening: true },
  { go: 'c10' },
];
STORY.manga_blow = [
  { on: ['imani', 'kaede'], sfx: 'sting' },
  `The September issue of Weekly Jump-Start hits the table in front of you. It's open at your chapter.`,
  `imani.angry|Page twelve. "She keeps her suitcase packed because she's afraid of being loved." You want to tell me who THAT is, {name}?`,
  `kaede.sad|...You drew the video. You drew me freezing.`,
  { on: ['safiya', 'natsumi'] },
  `natsumi.angry|We told you those things. We didn't tell EVERYBODY.`,
  { ch: { q: `They trusted you. It's in every shop in Japan.`, timer: 12, timeout: 2, opts: [
    { t: `"I was wrong. No excuses. I'll have it pulled tonight."`, fx: { kaede: -4, safiya: -4, imani: -4, natsumi: -4, path: -10, dig: 5 }, then: [`You ring Ms. Kuroda in front of them and pull the series. Your voice only cracks twice.`, `safiya.neutral|...That was your dream. You just...`, `natsumi.neutral|Good. NOW you can ask us.`, `They make you wait a week. Then they say yes. With notes. So many notes.`] },
    { t: `"But it's the best thing I've ever made!"`, fx: { kaede: -14, safiya: -12, imani: -14, natsumi: -12, path: 6, dig: -6 }, then: [`imani.neutral|Yeah. It is. That's what makes it so rotten.`, `They leave the magazine there. Nobody slams the door. You wish they had.`] },
    { t: `Say nothing.`, fx: { kaede: -12, safiya: -12, imani: -12, natsumi: -12, dig: -10 }, then: [`You say nothing. It's very quiet for a long time.`] },
  ] } },
];
STORY.c9_kaede = [
  { on: ['kaede'] },
  `kaede.shock|I got a letter. Tokyo Bunka Hall. They're auditioning a soloist. Somebody sent them a recording.`,
  { ch: { q: `She's staring at you.`, opts: [
    { t: `"It wasn't me. I swear."`, fx: { kaede: 4 }, then: [`It wasn't. You both turn slowly and look at the drain pipe. There are two small boys and a tablet behind it.`, `Kota's voice: "No comment."`] },
    { t: `"You should do it."`, fx: { kaede: 2 }, then: [`kaede.angry|You SHOULD fall in a HOLE!`, `She said that out loud. You're both quite impressed.`] },
  ] } },
  { bg: 'concert', on: ['kaede'], tension: true },
  { cue: ['violin', 'kaede'], shot: 'low' }, `Audition day. Two thousand empty seats, and six judges. She walks out. She lifts the bow.`,
  `And one of the judges leans across and whispers, not quietly enough: "Isn't that the girl from the video?"`,
  { sfx: 'heartbeat' },
  `The bow stops. Ten seconds. Twenty. It's happening again.`,
  { ch: { q: `She's freezing. Exactly like four years ago. You're at the side of the stage, by the light switches.`, timer: 10, timeout: 2, opts: [
    { t: `Turn off every light in the building.`, fx: { kaede: 22 }, set: 'kaede_played', then: [{ dark: true, sfx: 'door' }, `Pitch black. Somebody shouts. And then...`, `One note. Low and warm. A little bit flat. It's you. It's the note she hummed in the dark.`, { cue: ['violin', 'kaede'], shot: 'xclose' }, `Then the rest of it comes. All of it. Under the bridge, in the karaoke box, all those months. When the lights come up, she's still playing, and her eyes are open.`, { dark: false, sfx: 'applause' }, `kaede.love|I DIDN'T STOP! DID YOU HEAR THAT? I DIDN'T BLOODY STOP!`, `She's shouted it into the microphone. The judges write something down. They're smiling.`] },
    { t: `Walk on stage and sit on the floor in front of her, facing the wall.`, fx: { kaede: 20, dig: -5 }, set: 'kaede_played', then: [`You walk out in front of six judges, sit down cross-legged, and turn your back.`, `"Young man," says a judge, "what on earth are you?"`, `you|I'm a bridge.`, `Behind you, somebody laughs. It's wobbly. And then, very softly, she begins to play.`, { sfx: 'applause' }, `kaede.blush|...You absolute idiot. My absolute idiot.`] },
    { t: `Shout: "YOU CAN DO IT!"`, fx: { kaede: -8, dig: -6 }, then: [`Every head turns to you, then back to her. Her face closes up like a door.`, `kaede.sad|...Please don't look at me. Please, nobody look at me.`, `She runs. You find her under the bridge at midnight. She lets you sit there. She doesn't let you talk.`] },
  ] } },
  { tension: false },
  W(s => s.flags.kaede_played, [{ bg: 'bridge', on: ['kaede'] }, `kaede.neutral|They want me. Rehearsals start in January. It's a real orchestra. It's a real job.`, `kaede.blush|I'll have to be a person in front of people. Every night. Will you still come here? After?`, `you|Every night. I'll bring the wall.`, { sfx: 'heart' }]),
];
STORY.c9_safiya = [
  { on: ['safiya'] },
  `safiya.shock|Okay. Don't panic. Are you panicking? I'M panicking. My dad's here.`,
  `you|Here in Japan?`,
  `safiya.dead|Here behind you.`,
  { bg: 'street', on: ['safiya'], tension: true },
  `Encik Rahman. Retired ship's engineer. He shakes your hand, and something in it goes click. Faiz is with him. He's brought the tripod, out of habit.`,
  `He's flown seven hours. He's got one question. He asks it over dinner, in front of the whole street, in perfect English.`,
  `"What are your intentions with my daughter?"`,
  { ch: { q: `Sixty-three people stop eating.`, timer: 12, timeout: 3, opts: [
    { t: `"To lose to her at everything, for the rest of my life. Properly."`, fx: { safiya: 22, dig: 6 }, set: 'dad_ok', then: [`Silence. A chopstick rolls off a table.`, `Encik Rahman puts down his spoon. His moustache is doing something. He's laughing. He's laughing without any sound at all, exactly the way she does when she's trying not to.`, `"He can stay," he says to the tripod. "Did you get that on video?"`] },
    { t: `"I don't know everything about your faith yet, sir. I've been reading. I've got questions."`, fx: { safiya: 24 }, set: 'dad_ok', then: [`You take out a notebook. It's full of sticky notes. He takes it from you, and turns the pages very slowly.`, `"This one is a good question," he says. "This one is a very good question. This one is about chicken."`, { sfx: 'heart' }, `safiya.sad|You never told me you were doing that.`, `you|You'd have made it a competition.`] },
    { t: `"Would you like some fried chicken, sir? It's halal. I checked. Four times."`, fx: { safiya: 14 }, set: 'dad_ok', then: [`He eats one piece. He eats eleven pieces. He doesn't say yes. He asks for the recipe. Faiz says that in their family it's the same thing.`] },
    { t: `Hide under the table.`, fx: { safiya: -10, dig: -14 }, then: [`He lifts up the tablecloth. You're holding a leg. It's his.`, `safiya.sad|...Four minutes and ten seconds. I really thought you'd make five.`] },
  ] } },
  { tension: false, bg: 'workshop', on: ['safiya'] },
  `Later, in the workshop. Mochi's plugged in and snoring.`,
  `safiya.neutral|He's offered me the company. Back home. He wants me to run it.`,
  `safiya.neutral|And I need you to hear this. Don't ever change who you are just to keep me. If you change, it has to be because you mean it. I'd know. I check everything twice.`,
  { ch: { q: `She means every single word.`, opts: [
    { t: `"Then I'll take my time, and I'll mean it. And you decide about the job. It's your life."`, fx: { safiya: 14 }, then: [`safiya.sad|Everyone else told me what to do. Everyone. You're the first one who just...`, `She pulls her goggles down. They're filling up.`, { sfx: 'heart' }] },
    { t: `"Please don't go."`, fx: { safiya: 6 }, then: [`safiya.blush|...I haven't said I'm going. I said he OFFERED.`, `She holds on to the end of your sleeve for a long time.`] },
  ] } },
];
STORY.c9_imani = [
  { bg: 'studio', on: ['imani'] },
  `The neon's off at Ink & Ivy. The pictures are off the walls. The suitcase isn't by the door any more, because she's holding it.`,
  `imani.neutral|Hey, rookie. I was going to leave a note.`,
  { sfx: 'sting' },
  `imani.neutral|It's all getting knocked down anyway. And it's been two years next week. That's the rule. It was fun. Don't make it a thing.`,
  { ch: { q: `She won't look at you.`, timer: 12, timeout: 2, opts: [
    { t: `"You promised to finish my dot."`, fx: { imani: 10 }, then: [`imani.neutral|...What?`, `you|I want one. A real one. If you're leaving, leave me something.`, `She stands there. Her knuckles are white on the handle.`, `imani.sad|...Sit down, then.`] },
    { t: `"You're not bored of it here. You're scared."`, fx: { imani: 6 }, then: [`imani.angry|Of WHAT? Of THIS? You think I've never had...`, `imani.sad|...I've never had this. All right? That's the problem. Sit down. Let me just draw something. I can't think when I'm not drawing.`] },
    { t: `"Okay. Take care of yourself."`, fx: { imani: -10 }, then: [`imani.sad|...Right. Yeah. That's what I thought.`, `She gets as far as the station. You do too, forty minutes later, out of breath and wearing one shoe.`, { bg: 'station', on: ['imani'], fx: { imani: 10, dig: -5 } }, `imani.laugh|Where's your SHOE?`, `She's crying. She's sitting on the suitcase. She's missed three trains on purpose.`] },
  ] } },
  { bg: 'studio', on: ['imani'] },
  `The needle buzzes. It hurts less than you thought. She's working on the inside of your wrist, with her head bent, so you can't see her face.`,
  `imani.neutral|I leave before I get left. It works. I'm twenty-five and I've never once been dumped.`,
  `imani.sad|I've never once been anything.`,
  { ch: { q: `She wipes the ink away. It's tiny. It's a door, slightly open.`, opts: [
    { t: `"I'm not asking you to stay. I'm asking if I can help you unpack."`, fx: { imani: 20 }, set: 'imani_unpack', then: [`imani.shock|...`, `The suitcase falls over by itself. It bursts open. It's full of banana drawings. All of them are yours. She's kept every one.`, `imani.blush|...Don't look at that.`, { sfx: 'heart' }] },
    { t: `Kiss the ink on her fingers.`, coin: 4, fx: { imani: 24 }, set: 'imani_unpack', then: [`One finger at a time. Black, red, black. Her breath catches on the third.`, `imani.blush|That's... that's really unhygienic.`, `imani.smirk|Lock the door.`, `You lock the door. The neon comes back on by itself, or perhaps somebody leans on the switch.`, { sfx: 'heart' }, `In the morning, the suitcase is empty. Your shirt's on the lampshade. There's a lollipop on the pillow, with a note: PAID IN FULL.`] },
    { t: `"Come back and visit, at least."`, fx: { imani: -4 }, then: [`imani.neutral|Yeah. Course.`, `She unpacks the needles, but not the clothes. It isn't a yes. It isn't a no.`] },
  ] } },
];
STORY.c9_natsumi = [
  { bg: 'dance', on: ['natsumi'] },
  `You find the letter by accident. It's in her bag, under the towels you were looking for. Berlin. A dance company. A two-year contract. The date on it is July.`,
  `She's seen your face in the mirror. Of course she has.`,
  `natsumi.neutral|...You read it.`,
  { ch: { q: `She's known for three months.`, timer: 12, timeout: 2, opts: [
    { t: `Sign it. Clumsily. "Why didn't you tell me?"`, fx: { natsumi: 10 }, then: [`natsumi.sad|Because you'd say "go". You'd be nice about it. And then I'd have to be brave.`, `natsumi.angry|I'm ALWAYS brave! I'm so TIRED of it!`] },
    { t: `"Were you ever going to tell me?"`, fx: { natsumi: 2 }, then: [`natsumi.angry|I was waiting for a good time! There IS no good time! You're ALWAYS smiling!`] },
    { t: `Look away. "Never mind. It's not important."`, fx: { natsumi: -20 }, set: 'never_mind', then: [{ sfx: 'crash', shake: true }, `You knew what those words were the moment they'd left your mouth.`, `Her hands drop. She doesn't sign anything. For the first time since you met her, she's got nothing at all to say to you.`] },
  ] } },
  `You've never had an argument in sign language before. It's completely silent, and it's the loudest thing you've ever been in.`,
  `She's too fast. You miss half of it. You try to say "I'll miss you", and you're crying, and your hands get it wrong.`,
  `natsumi.shock|You'll... you'll HAUNT me?`,
  { ch: { q: `She's staring at your hands.`, opts: [
    { t: `"...Yes. That too."`, fx: { natsumi: 16 }, set: 'nat_true', then: [`It gets out of her like a hiccup. A laugh. An awful, wet, ugly laugh.`, `natsumi.laugh|You'll HAUNT me! In BERLIN!`, `You end up on the floor against the mirror, both laughing, both a complete mess, her head on your chest so she can feel it.`, `natsumi.blush|Go on, then. Say it properly. I'll wait.`, `You say it properly. She waits.`, { sfx: 'heart' }] },
    { t: `Put both palms on the floor, and stamp out her rhythm. The one from the club.`, fx: { natsumi: 18, dig: -4 }, set: 'nat_true', then: [`You stamp like a horse with a grudge. She feels it come up through the boards. Her chin starts to shake.`, `She stamps back. One, two. It's an answer. You're not sure what it says. You're sure it's not goodbye.`, { sfx: 'heart' }] },
    { t: `"Go to Berlin. I'll be fine."`, fx: { natsumi: -4 }, then: [`natsumi.neutral|See? "Nice."`, `She picks up her bag. She squeezes your hand once on her way past.`] },
  ] } },
];
STORY.c9_none = [
  { on: ['genzo'] },
  `You sit on the shrine steps with a can of coffee. After a while you notice that the bush next to you is Genzo.`,
  `genzo.neutral|No girl.`,
  `you|No girl.`,
  `genzo.neutral|Hm. When I was twenty I looked for a wife for one year. Like a man looking for his glasses.`,
  `genzo.smile|Then I stopped, and helped a woman carry some flower pots. For forty-one years.`,
  { ch: { q: `A leaf lands on his head. He doesn't notice.`, opts: [
    { t: `"So I should stop looking?"`, fx: { genzo: 8, dig: 8 }, then: [`genzo.neutral|No. You should carry something.`, `He hands you his broom. It's surprisingly heavy. You sweep the whole hill. By the end of it, you feel better than you have all year.`] },
    { t: `"What was she like?"`, fx: { genzo: 12 }, then: [`genzo.smile|Loud.`, `He's quiet for a long time. Then he laughs, all by himself, at something that happened in 1971.`] },
  ] } },
  { on: ['tetsu', 'romeo'], bg: 'yatai' },
  `When you get back, they're waiting. They've made you a cake. It says SORRY ABOUT WOMEN. The R's backwards.`,
  `romeo.love|To the brotherhood of the undefeated! Because you can't be defeated if you never finish the match!`,
];

STORY.c10 = [
  { title: 10, sub: 'The Offer', era: 'year', bg: 'street' },
  `November. There are festival posters on every wall. Safiya's built a cannon that fires rice crackers. Nobody asked her to.`,
  { on: ['reiji'] },
  `reiji.neutral|{name}. My father would like to see you.`,
  { bg: 'tower', on: ['reiji'], tension: true },
  `The forty-fourth floor. You can see Hidamari Street from here. It's about as big as a stamp.`,
  `Chairman Kamiya doesn't turn round. He's got a voice like a door closing. "Everyone has a dream, boy. I looked up yours."`,
  byPath({
    uni: [`He slides over a folder. A full scholarship. London. A job here when you graduate, with your name on the door. "All you do is stand up on the twenty-third, and tell the ward your report was wrong."`],
    work: [`He slides over a cheque. It's got so many zeros that you count them twice. A new bathhouse, anywhere you like, with your name over the door. "All you do is get the fat man to sign."`],
    manga: [`He slides over a contract. A weekly series. Full colour. An anime. His company owns the publisher. "All you do is be somewhere else on the twenty-third. Miss it. That's all."`],
    host: [`He slides over a set of keys. The biggest club in Ginza. Yours. Crystal chandeliers, real ones this time. "All you do is keep your friends busy on the twenty-third. You're good at keeping people busy."`],
  }),
  `Next to you, Reiji's looking at the floor.`,
  { ch: { q: `Everything you wanted when you were eighteen. It's right there on the table.`, timer: 14, timeout: 2, big: true, opts: [
    { t: `Push it back. "I don't live on the forty-fourth floor."`, fx: { street: 15, dig: 12, reiji: 10, genzo: 5 }, set: 'refused', then: [`It's the best line of your life. Then you walk into the glass door.`, { sfx: 'thwack' }, `reiji.smile|...It says "pull".`] },
    { t: `Take it. Use his own money against him.`, req: s => s.stats.path >= 45, fx: { street: 10, path: 8, reiji: 4 }, set: 'double', then: [`you|Thank you, sir. I'll make very good use of this.`, `In the lift, Reiji looks at you sideways.`, `reiji.smirk|You're going to do something awful with that, aren't you.`, `you|Rice crackers, mostly.`] },
    { t: `Take it. You've been poor for long enough.`, fx: { path: 20, street: -12, dig: -6, reiji: -8 }, set: 'took_offer', then: [`You sign. The pen's very heavy and very smooth.`, `reiji.sad|...I see. I'd thought... no. Never mind.`] },
  ] } },
  { tension: false, bg: 'streetn', on: ['riku'] },
  `You get off the train, and Riku's running at you. He isn't smiling. You've never seen him not smiling.`,
  { sfx: 'sting' },
  `riku.sad|It's Grandpa Genzo! He won't wake up!`,
  { bg: 'hospital', on: ['tetsu', 'daigo'] },
  `The hospital. The whole street's in the corridor. Boss Daigo is sitting on two chairs and shaking both of them. Nobody's talking.`,
  `The doctor comes out. She looks at all of you. She takes a breath.`,
  `"He's asleep," she says.`,
  `tetsu.sad|...You mean...`,
  `"I mean he's ASLEEP. He's eighty-two and he's having a NAP. We did an MRI. He SNORED through it. Please go home."`,
  { sfx: 'laugh' },
  { on: ['genzo'] },
  `You stay. At about three in the morning, one eye opens.`,
  `genzo.smile|Good mattress.`,
  `His wallet's fallen open on the blanket. There's a photograph. A woman with flowers in her arms, shouting at whoever's holding the camera. There are two buttons pinned beside it. One of them's yours.`,
  `genzo.neutral|My Hana. She had the flower shop. She took my button in 1962. She said, "I'm not in love with you. My coat needs one."`,
  `genzo.neutral|She's been gone eleven years. But the street's still here. So when I sweep in the mornings, she's only in the shop. I just can't see her from where I'm standing.`,
  { ch: { q: `His hand's as light as paper.`, opts: [
    { t: `"Nobody's knocking down that street."`, fx: { street: 12, genzo: 14 }, then: [`genzo.smile|...No. I don't think they are.`, `genzo.neutral|Now go away. You're breathing on my jelly.`] },
    { t: `Hold his hand until he falls asleep again.`, fx: { genzo: 16, dig: 6, street: 6 }, then: [`It takes four seconds. He's world class.`] },
  ] } },
  { evening: true },
  { go: 'c11' },
];

const has = (s, id, n) => (s.stats[id] || 0) >= n;
STORY.c11 = [
  { title: 11, sub: 'Save Hidamari Street', era: 'year', bg: 'festival', look: 'winter' },
  `The twenty-third of December. It's one degree outside. The lanterns are lit from the station all the way to the bathhouse.`,
  `At nine o'clock the ward votes. At dawn, the bulldozers come.`,
  { fn: s => { s.stats.crowd = Math.round(Math.max(8, Math.min(40, 6 + s.stats.street * 0.4))); s.duel = true; s.acts = []; } },
  { on: ['kota', 'riku'], tension: true },
  `kota.neutral|The meter's live. We need seventy-five to win the vote. It's currently... not seventy-five.`,
  W(s => s.flags.took_offer, [
    { on: ['tetsu'] },
    `tetsu.sad|Bro. Riku's found out. About the contract. Is it true?`,
    `Everyone's stopped. Sixty-three people are holding sixty-three lanterns.`,
    { ch: { q: `The contract's in your jacket. It weighs about as much as a house.`, timer: 10, timeout: 1, opts: [
      { t: `Tear it up in front of all of them.`, fx: { crowd: 10, path: -22, dig: 5, tetsu: 8, reiji: 8 }, fn: s => { s.flags.took_offer = false; s.flags.tore = true; }, then: [`It's expensive paper. It doesn't tear. You have to use your teeth.`, `tetsu.love|THERE he is! THERE'S my idiot!`] },
      { t: `"I'm sorry. It's my whole future."`, fx: { crowd: -14, tetsu: -14, kaede: -14, safiya: -14, imani: -14, natsumi: -14, dig: -8 }, then: [`Nobody shouts. Tetsu just nods, a few times too many, and goes back to his noodles.`] },
    ] } },
  ]),
  { on: [] },
  `Then the giant screen at the end of the street lights up. Nobody turned it on. Chairman Kamiya's face is nine metres tall.`,
  `"Good evening," says the face. "What you're standing in is a fire risk with a cat. I'm offering this ward a shopping centre, a car park, and fourteen coffee chains. Vote sensibly. Go home. It's cold."`,
  `People are looking at each other. Some of them are nodding.`,
  { ch: { q: `The microphone's in your hand. Two thousand strangers.`, timer: 12, timeout: 2, opts: [
    { t: `"Put your hand up if you've ever been lonely in this city."`, fx: { crowd: 14, dig: 4 }, then: [`Nothing. Then one hand. Then ten. Then it's all of them. It's the saddest, warmest thing you've ever seen.`, `you|Me too. I came here with five buttons and no friends. This street gave me a room with a raccoon in it. Please don't turn it into a car park.`, { sfx: 'applause' }] },
    { t: `"The cat is our MAYOR, and you will show him RESPECT."`, fx: { crowd: 11, dig: -2 }, then: [`The cat walks out along the arch at exactly the right moment. He sits down. He looks at the giant screen. He yawns.`, `The crowd goes absolutely wild.`, { sfx: 'applause' }] },
    { t: `Drop the microphone.`, fx: { crowd: -5, dig: -8 }, then: [`It lands on your foot. The noise you make goes out over forty loudspeakers.`] },
  ] } },
  `Now the show. There's only time for a few acts, and you're the one with the clipboard.`,
  { go: 'c11_act' }, { go: 'c11_act' },
  { gen: s => { const good = s.stats.path >= 50; return {
    uni: good ? [{ on: ['reiji'] }, `Then Professor Oda walks up with your report. All of it. Two hundred pages. "This young man," he tells the crowd, "has proved this street makes more money ALIVE. I've checked the maths. I was hoping to find a mistake."`, { fx: { crowd: 14 } }] : [`You put your report up on the screen. Slide four is still the WHY AM I SINGLE graph. It does get a cheer.`, { fx: { crowd: 5 } }],
    work: good ? [{ on: ['daigo'] }, `And you open the bathhouse doors. Free entry, all night. Steam rolls down the street like something from a film. Two thousand frozen people say "ohhh" at the same time.`, `daigo.sad|...It's full. It hasn't been full since my father.`, { fx: { crowd: 14 } }] : [`You open the bathhouse for free. The boiler gives you twenty good minutes. They're really good minutes.`, { fx: { crowd: 5 } }],
    manga: good ? [{ on: ['kuroda'] }, `A bus pulls up. Then nine more. Ms. Kuroda gets down in a red scarf. "Your readers," she says. "Last week's chapter told them where the real street was. I MAY have printed a map."`, { fx: { crowd: 14 } }] : [`You sell your manga from a folding table. Eleven people buy it. One of them cries. It's Tetsu.`, { fx: { crowd: 5 } }],
    host: good ? [{ on: ['romeo'] }, `A black car stops. Mrs. Tanaka gets out. Barley tea, every Thursday. She walks up to the screen and shouts at it: "KENJI! Get your ELBOWS off the DESK!"`, `The nine-metre face goes white. "...Mother?"`, `romeo.shock|Your THURSDAY REGULAR is the CHAIRMAN'S MUM?!`, { fx: { crowd: 16 } }] : [`You and Romeo do the champagne tower with paper cups and hot cocoa. It's a bit wonky. People love it.`, { fx: { crowd: 5 } }],
  }[s.path]; } },
  { on: [], sfx: 'alarm', shake: true, flash: 'red' },
  `Ten to nine. Headlights at the end of the street. Three bulldozers, and twelve men in black suits. He hasn't waited for dawn.`,
  { on: ['genzo'] },
  `genzo.neutral|Boy. Hold my tea.`,
  { ch: { q: `The old man's walking towards the bulldozers. Alone. With a broom.`, timer: 9, timeout: 0, opts: [
    { t: `Hold his tea.`, fx: { crowd: 16, genzo: 10 }, then: [`You'd need slow motion to describe it. There isn't any. There's a sound like someone beating a carpet, twelve times.`, { sfx: 'thwack' }, { shake: true, sfx: 'crash' }, `Twelve men in black suits are lying in a neat row at the side of the road, in order of height. Not one of them's hurt. They've been swept.`, `genzo.smile|Rubbish day is Tuesday.`, { sfx: 'applause' }] },
    { t: `Run in with him, screaming.`, fx: { crowd: 13, dig: -3, genzo: 6, tetsu: 5 }, then: [`You run in screaming. Tetsu runs in screaming. Romeo runs in, screaming from the start for a different reason, which is a wasp.`, { on: ['daigo'] }, `Boss Daigo walks up to the first bulldozer. He bows to it. He puts both hands on it. He pushes.`, { shake: true, sfx: 'crash' }, `daigo.angry|...NO. ...ENTRY. ...WITHOUT. ...WASHING. ...FIRST.`, `The bulldozer goes backwards for forty metres.`, { sfx: 'applause' }] },
  ] } },
  { on: ['reiji'] },
  `The dust settles. Reiji's standing in the middle of the road, with the demolition order in his hand. It needs one more signature. It's his.`,
  { go: 'c11_reiji' },
  { gen: s => {
    s.duel = false; const win = s.stats.crowd >= tune.winCrowd; s.saved = win;
    return [{ sfx: 'drumroll' }, `Nine o'clock. The vote. The whole street's holding hands. You can't feel yours.`,
      ...(win ? [
        { on: ['kota', 'riku'] }, `kota.shock|Four thousand, one hundred and twelve votes. For... four thousand and nine.`, `riku.love|WE WON! WE WON WE WON WE WON!`, { sfx: 'firework', flash: 'white' }, { sfx: 'applause' },
        `Safiya's cannon goes off. It rains rice crackers over Hidamari Street for eleven minutes.`, { on: ['daigo', 'genzo'] }, `Boss Daigo picks up the entire committee in one hug. Genzo starts sweeping up the crackers, and he's humming.`,
      ] : [
        { on: ['kota', 'riku'] }, `kota.sad|One thousand, nine hundred and four. We needed two thousand.`, { sfx: 'sadEnd' }, `riku.sad|...That's only ninety-six people.`,
        { on: ['daigo', 'genzo'] }, `Nobody goes home. They carry everything out by hand, all night, tile by tile. The sign. The milk fridge. Mount Fuji, in nineteen pieces.`, `genzo.neutral|A street is just the place where you keep the people. Pick up that end, boy.`,
      ])];
  } },
  { tension: false },
  { go: 'c12' },
];
STORY.c11_act = [{ ch: { q: `Who goes on next?`, optsFn: s => {
  const A = [
    { id: 'kaede', t: `Kaede. Alone, on the roof, with her violin.`, ok: s2 => has(s2, 'kaede', 40) || s2.flags.kaede_played, win: [{ cue: ['violin', 'kaede'], shot: 'low' }, `She walks to the edge of the roof. Two thousand faces look up. There are phones. There are so many phones.`, `She looks for one person. She finds you. She lifts the bow.`, `By the second verse, nobody's filming. They've all forgotten to.`, `kaede.love|...I looked at them. I looked at ALL of them.`], lose: [`She gets as far as the ladder. She can't. She plays behind the water tank instead, where nobody can see. It's lovely. Only the front row hears it.`] },
    { id: 'safiya', t: `Safiya. Mochi the robot, rebuilt. Twice the size.`, ok: s2 => has(s2, 'safiya', 40), win: [`Mochi rolls out, three metres tall, and gently hands a hot towel to every freezing person on the street. "TOWEL. SHORTAGE. RESOLVED."`, `A grown man bursts into tears, holding his towel. Then everyone wants one.`, `safiya.love|TWO THOUSAND TOWELS! THAT'S A WORLD RECORD! PROBABLY!`], lose: [`Mochi rolls out, sees two thousand scarves, and decides they're towels. It's a lively six minutes.`] },
    { id: 'imani', t: `Imani. Painting the street, on the street.`, ok: s2 => has(s2, 'imani', 40), win: [`She does the whole wall in twenty minutes. Every shop. Every face. The cat. She leaves one white space at the bottom.`, `imani.smile|That's for you lot. Sign it. If you sign it, it's yours. And they can't knock down what's yours.`, `The queue goes all the way round the corner.`], lose: [`She paints it fast and she paints it well. But her suitcase is standing next to the ladder, and people notice.`] },
    { id: 'natsumi', t: `Natsumi. The whole street, dancing in silence.`, ok: s2 => has(s2, 'natsumi', 40), win: [`She has the music turned OFF. Then she stamps. Once. She points at the crowd.`, { cue: ['dance', 'natsumi'], shot: 'low' }, `Two thousand people stamp back. You feel it come up through your shoes. The windows feel it. On the big screen, the Chairman's teacup is moving.`, `natsumi.love|THERE! NOW YOU CAN ALL HEAR ME!`], lose: [`It's beautiful. But half the crowd thinks the speakers have broken, and goes off to find some noodles.`] },
    { id: 'romeo', t: `Romeo. He says he has "a speech".`, ok: s2 => has(s2, 'romeo', 24), win: [`He gets up there. He opens his mouth. For once, no routine comes out.`, `romeo.neutral|I've been turned down 1,205 times. And every single time, I came back here, and somebody poured me a drink, and nobody ever laughed. Well. They laughed. But they poured it first.`, `romeo.sad|Where am I supposed to go when I'm sad, if you build a car park?`, `Two thousand people go "awww". A woman at the back shouts, "I'D HAVE DINNER WITH YOU." He falls off the stage.`], lose: [`He opens with the Lean. There isn't a wall.`] },
    { id: 'tetsu', t: `Tetsu. Free noodles for everybody.`, ok: s2 => has(s2, 'tetsu', 32), win: [`Yakisoba Thunder. Two thousand portions. He doesn't stop for forty minutes. Minami's directing the queue with a whistle and a truncheon.`, `tetsu.love|EAT! EAT AND VOTE! YOU CAN'T VOTE ON AN EMPTY STOMACH! I THINK THAT'S THE LAW!`], lose: [`He runs out after ninety portions. He gives away his own dinner. Then he starts on the garnish.`] },
  ].filter(a => !(s.acts || []).includes(a.id));
  return A.map(a => ({ t: a.t, fn: st => { st.acts.push(a.id); }, then: [{ gen: st => { const ok = a.ok(st); return [{ on: [a.id] }, ...(ok ? a.win : a.lose), { fx: { crowd: ok ? 11 : 3, [a.id]: ok ? 5 : 2 } }, ...(ok ? [{ sfx: 'applause' }] : [])]; } }] }));
} } }];
STORY.c11_reiji = [
  { gen: s => s.stats.reiji >= 26 ? [
    `reiji.neutral|I've signed everything he ever put in front of me. I've got very good handwriting.`,
    `He looks at the bathhouse. At Boss Daigo.`,
    `reiji.sad|Excuse me. Boss. You won't remember. I was seven...`,
    { on: ['reiji', 'daigo'] },
    `daigo.sad|...Little Rei. You were scared of the deep end.`,
    { sfx: 'sting', flash: 'white' },
    `Reiji Kamiya tears the order in half. Then in quarters. Then he takes off his glasses, the ones he doesn't need, and puts them down on top.`,
    `reiji.laugh|FATHER! I QUIT! AND I HATE GOLF!`,
    { sfx: 'applause' }, { fx: { crowd: 18, reiji: 15 }, set: 'reiji_free' },
    `And Boss Daigo bends down, and puts a twenty-year-old man in a suit up on his shoulders. He's tall again.`,
  ] : [
    `reiji.neutral|Give me one reason. Not a slogan. One.`,
    { ch: { q: `His pen's already open.`, timer: 12, timeout: 2, opts: [
      { t: `"Because you counted us. Twice. You didn't have to do that."`, fx: { crowd: 12, reiji: 12 }, then: [`The pen stops.`, `He doesn't tear up the order. But he folds it, puts it in his pocket, and walks off into the crowd. A while later, you see him in the noodle queue.`] },
      { t: `"Because you've never been happy, and you know this isn't it."`, fx: { crowd: 9, reiji: 8 }, then: [`reiji.shock|...`, `He puts the lid back on his pen. It takes him three tries.`] },
      { t: `"...Please?"`, fx: { crowd: 3, dig: -4 }, then: [`reiji.sad|...I'm sorry. I really am.`, `He signs. It's beautiful handwriting.`] },
    ] } },
  ] },
];

STORY.c12 = [
  { title: 12, sub: 'Christmas Eve', era: 'year', bg: 'streetn', look: 'winter' },
  `The twenty-fourth of December. In Japan, Christmas Eve isn't for families. It's for couples. Also, for reasons nobody can explain, fried chicken.`,
  `It's nine at night. It's just begun to snow.`,
  { on: ['tetsu', 'riku', 'kota'] },
  `riku.love|THREE HOURS LEFT! THE RADISH HAS BEEN DRY-CLEANED!`,
  `kota.neutral|There are two arm holes. We've checked.`,
  `tetsu.neutral|Ignore them. Bro. Where is she? Whoever she is. Do you know?`,
  { on: ['genzo'] },
  `A broom stops.`,
  `genzo.neutral|Boy. I said I'd look after this until you needed it.`,
  { sfx: 'clink' },
  `He puts something small and cold into your hand. It's a button. The second one from the top.`,
  `genzo.smile|It isn't for the prettiest one. It's for whoever's still standing there at the end.`,
  { gen: s => {
    const c = ranked(s).filter(id => s.stats[id] >= tune.loveMin);
    if (s.flags.two_timer && s.main && s.rival && s.flags['fl_' + s.rival]) return [{ go: 'c12_caught' }];
    if (!c.length) return [{ go: 'c12_single' }];
    const say = { kaede: `Kaede. Under the bridge.`, safiya: `Safiya. At the station, with her suitcase.`, imani: `Imani. On the rooftop with the broken lock.`, natsumi: `Natsumi. Somewhere in the lights, dancing.` };
    return [{ ch: { q: `The last train's at midnight. Who do you run to?`, big: true, opts: [...c.map(id => ({ t: say[id], fn: st => { st.main = id; }, then: [{ go: 'run' }, { go: 'cf_' + id }] })), { t: `Nobody. I think I'm all right as I am.`, then: [{ go: 'c12_single' }] }] } }];
  } },
  { gen: s => LOVES.includes(s.romance) ? [{ go: 'radish_tetsu' }] : [{ go: 'radish_you' }] },
  { go: 'c13' },
];
STORY.run = [
  { bg: 'station', on: [], sfx: 'riser' },
  `You run. You run past the fishmonger and the florist and the cat. You run up a down escalator. You apologise to nineteen people.`,
  { ch: { q: `There's a queue at the ticket gate, and your card's just beeped red.`, timer: 7, timeout: 2, opts: [
    { t: `"IT'S FOR LOVE!"`, fx: { dig: -6 }, then: [`The whole queue turns round. Then it opens up, like the sea. A station guard salutes. An old man throws you his own ticket.`] },
    { t: `Top it up like a normal person. With shaking hands.`, fx: { dig: 4 }, then: [`You drop eleven coins. Four strangers kneel down and help you pick them up. One of them whispers, "Go get her."`] },
    { t: `Jump the gate.`, fx: { dig: -10 }, then: [`You don't clear the gate. You're on the gate. A schoolboy films you. A very small policewoman lifts you down.`, `"Go," says Minami. "I didn't see anything."`] },
  ] } },
];
const confess = (id, open, right, yes, wrong, no) => [
  ...open,
  { chFn: s => { const o = [
    { t: right, fx: { [id]: 20 }, then: [...yes, { romance: id }] },
    { t: wrong, fx: { [id]: -10 }, then: [...no, { romance: 'friend' }] },
    { t: `"I think you're one of the best friends I've ever had."`, then: [`${id}.sad|...Oh. Okay.`, `${id}.smile|...Yeah. You too. Come on, you're freezing. I'll buy you a hot chocolate.`, { romance: 'friend' }] },
  ]; const k = (s.stats[id] + s.stats.dig) % 3 | 0; const r = [...o.slice(k), ...o.slice(0, k)]; return { q: `The button's in your hand. Your heart's in your ears. What do you say?`, timer: 18, timeout: r.indexOf(o[1]), opts: r }; } },
];
STORY.cf_kaede = confess('kaede', [
  { bg: 'bridge', on: ['kaede'] },
  { cue: ['violin', 'kaede'], shot: 'side' }, `She's under the bridge, in the snow, playing. There's a small crowd. She hasn't noticed. Or she has, and she's stopped minding.`,
  `kaede.smile|You're late. I've done the slow one nine times.`,
  `She says it out loud. In front of people. In a whole sentence.`,
], `"I don't need the lights off any more. Do you?" Hold out the button.`, [
  `kaede.blush|...No. I want to see your stupid face.`,
  `She takes the button. She looks at it for ages.`,
  `kaede.love|IS THIS YOUR SECOND BUTTON? FROM SCHOOL? Did NOBODY ask for it? In TWO YEARS? You TRAGIC little MAN, come HERE...`,
  { sfx: 'heart' },
  { kiss: 'kaede' }, `She kisses you in front of forty strangers and a commuter train. Somebody claps. She gives them a very rude gesture without stopping.`,
  `Later, the light goes out in Room 203. The raccoon, who's a gentleman, leaves by the window.`,
], `"Play me the one from the video!"`, [
  `kaede.sad|...The video.`,
  `The bow comes down. The crowd's waiting. She was so close to forgetting.`,
  `kaede.neutral|I think I'd just like to play, tonight. By myself. Okay? You're a good friend, {name}.`,
]);
STORY.cf_safiya = confess('safiya', [
  { bg: 'station', on: ['safiya'] },
  `Platform two. She's got a suitcase and Mochi and a ticket to the airport. She's looking at her watch.`,
  `safiya.neutral|I told myself I'd give it five minutes. Just to see if anyone turned up.`,
  `safiya.neutral|It's been four minutes and fifty seconds.`,
], `"Then I'm staying for the fifth one. And all the ones after that." Hold out the button.`, [
  `She looks at the button. She looks at her watch. The second hand goes round.`,
  { sfx: 'bell' },
  `safiya.sad|...Five.`,
  `safiya.love|FIVE! NOBODY'S EVER GOT TO FIVE! I DON'T HAVE A PLAN FOR FIVE!`,
  { near: 'safiya' }, `She holds out her palm, flat. You drop the button into it. Your hands don't touch. It's the closest you've ever been to anybody.`,
  { sfx: 'heart' },
  `From inside the suitcase, a tinny voice: "DID HE MAKE IT? DAD, HE MADE IT! MUM! PUT THE RICE ON!"`,
  `safiya.blush|It's only a two-week trip, you know. For New Year. ...There's a second ticket. I bought it in October. I just didn't want to jinx it.`,
], `"Please don't leave me!"`, [
  `safiya.sad|It's not about leaving YOU. It's...`,
  `The doors open. She looks at you for one second longer.`,
  `safiya.neutral|I needed you to ask what I wanted. Just once. Look after the workshop for me, okay? You're a good man. You're just not mine.`,
]);
STORY.cf_imani = confess('imani', [
  { bg: 'illum', on: ['imani'] },
  `The rooftop with the broken lock. All of Tokyo's lit up underneath her, gold and blue. She's got two beers, and only one of them's open.`,
  `imani.smirk|Took you long enough, rookie. This one's getting warm. Which is mad, because it's snowing.`,
  `There's a new tattoo on her wrist, still red. It's the same as yours. A door, slightly open.`,
], `"I'm not going to ask how long you're staying. I just want to be where your suitcase is." Hold out the button.`, [
  `imani.shock|...`,
  `imani.sad|I threw it out. The suitcase. This morning. It's in the bins behind the bathhouse. Genzo's keeping his onions in it.`,
  `She takes the button. She holds it up against her collarbone, right over the little key.`,
  `imani.blush|I'm rubbish at this. I'm going to be awful. I'll panic about once a week.`,
  `you|I'll buy a lot of bananas.`,
  { sfx: 'heart' },
  { kiss: 'imani' }, `She laughs, and pulls you in by the scarf. It tastes of cherry and snow. The rooftop door locks behind you. Neither of you notices until morning, and neither of you minds.`,
], `"So... how long have I got? Before you leave?"`, [
  `imani.neutral|...`,
  `imani.smile|See, that's just it. I'd got as far as not thinking about that.`,
  `She clinks her beer on yours, gently, and looks back at the lights.`,
  `imani.neutral|You're a good one, rookie. Stay my friend. I don't leave friends.`,
]);
STORY.cf_natsumi = confess('natsumi', [
  { bg: 'crossing', on: ['natsumi'] },
  `Shibuya. Ten thousand people, ten thousand lights. You'd never find her in this. So you stop dead in the middle of the crossing, and you stamp. One, two. One, two.`,
  `The crowd flows round you. Then, from somewhere on your left, through the soles of your shoes: one, two.`,
  `natsumi.laugh|You found me by STAMPING? Like a RABBIT?`,
], `Don't say it. Sign it. All of it. You've been practising since April. Then hold out the button.`, [
  `You sign it. It takes nearly a minute. Your fingers are frozen. You get one word wrong, and you go back, and fix it.`,
  `She doesn't help. She doesn't laugh. The lights are changing, and people are hooting, and she doesn't take her eyes off your hands.`,
  `natsumi.sad|You said "every day". Did you mean "every day"?`,
  `You sign it again. Every. Day.`,
  { sfx: 'heart' },
  `natsumi.love|Berlin said yes to six months, not two years. I asked them in October. I was waiting for you to say something GOOD first, you SLOW, SLOW man!`,
  { near: 'natsumi' }, `She jumps. You catch her. You both fall over. The whole crossing cheers. She can't hear it. She can feel it.`,
], `Shout it: "I LOVE YOU!" Really loud.`, [
  `You shout it. It's a good shout. Ten thousand people hear it.`,
  `natsumi.sad|I was looking at the snow. I didn't see. What did you say?`,
  `And you... it's cold, and everybody's staring, and you say it. "Never mind."`,
  `She smiles. It's a very kind smile. It's the kind you give people you're saying goodbye to.`,
]);
STORY.c12_caught = [
  { bg: 'crossing', on: [] },
  `You've got two messages. They're both from people you told "I'll see you at ten, by the big tree". They're not the same person.`,
  { gen: s => [
    { on: [s.main, s.rival], sfx: 'sting', shake: true },
    `They're both there. They're standing together. They've been standing together for an hour. They've been talking.`,
    `${s.main}.neutral|Hello, {name}. This is your cousin, I believe.`,
    `${s.rival}.neutral|We've been comparing texts. You used the same joke. On the same day.`,
    { ch: { q: `Ten thousand people. A Christmas tree. No river to jump in.`, timer: 10, timeout: 1, opts: [
      { t: `"I'm sorry. I was a coward. You both deserved better."`, fx: { [s.main]: -10, [s.rival]: -10, dig: 5 }, then: [`${s.main}.sad|Yeah. We did.`, `They walk away together, arm in arm. They're going for ramen. It sounds like they're going to be best friends for life. So you did one good thing, at least.`] },
      { t: `"Which joke?"`, fx: { [s.main]: -20, [s.rival]: -20, dig: -12 }, then: [`They look at each other. They each hold up a large cup of iced coffee. In December. They bought those specially.`, { splash: true }, { sfx: 'applause' }, `A tourist asks if he can have a photo.`] },
    ] } },
    { romance: 'caught' },
  ] },
];
STORY.c12_single = [
  { on: ['genzo'] },
  `You turn the button over in your fingers. You think about the whole ridiculous year.`,
  `you|Nobody's standing there, Genzo.`,
  `genzo.neutral|Hm. Turn round.`,
  { on: ['tetsu', 'daigo', 'romeo'] },
  `They've put a table out in the snow. There's a bucket of fried chicken on it the size of a child. There's an empty chair.`,
  `tetsu.smile|What? We saved you a seat. We always save you a seat.`,
  `It isn't what you ran after all year. It might be what you were running from it with.`,
  { romance: 'single' },
];
STORY.radish_tetsu = [
  { bg: 'crossing', on: ['tetsu'], look: 'winter' },
  { radish: 'tetsu' }, { cue: ['dance', 'tetsu'], shot: 'two' }, `Midnight. Shibuya Crossing. A giant white radish waddles out into the middle of the road.`,
  `It's not you in there.`,
  W(s => s.flags.counter_bet, [`tetsu.laugh|A DEAL'S A DEAL, BRO! LOOK AT MY LITTLE LEAVES!`], [`tetsu.laugh|I WASN'T EVEN IN THE BET! I JUST THINK SOMEBODY SHOULD WEAR IT!`]),
  { sfx: 'applause' },
  `He dances for eleven minutes. Minami arrests him. Then she dances too.`,
];
STORY.radish_you = [
  { bg: 'crossing', on: ['tetsu', 'riku', 'kota'], look: 'winter' },
  { fx: { dig: 1 } }, { radish: 'you' },
  `Midnight. Shibuya Crossing. There are two arm holes. You've checked.`,
  `The sign round your neck says STILL SINGLE. The light goes green.`,
  { ch: { q: `Ten thousand people. One radish.`, opts: [
    { t: `Dance like it's the last thing you'll ever do.`, fx: { dig: 20 }, then: [{ cue: ['dance', 'you'], shot: 'hero' }, `You give it everything. The spin. The shimmy. The slow, sad leaf shake.`, { sfx: 'applause' }, `By the second chorus, half the crossing's dancing with you. By morning, you've been seen forty million times. Somebody makes it a dance. Schools do it.`, `kota.shock|He got... MORE dignity? That shouldn't be possible. Recalculating.`] },
    { t: `Stand there. Let the snow land on your leaves.`, fx: { dig: 6 }, then: [`A little girl walks up and pats you. "It's okay, Mr. Radish," she says. "My auntie's single too, and she's got a boat."`, `It's oddly comforting.`] },
  ] } },
  { on: ['tetsu'] },
  `tetsu.love|I love you, bro. I love you so much. You're the best radish I know.`,
];

STORY.c13 = [
  { title: 13, sub: 'Five Years Later', era: 'life', bg: 'home', look: '' },
  `Spring. You're twenty-five. The coffee machine's making the noise it makes.`,
  { gen: s => { const w = s.stats.path >= tune.pathWin; s.life = s.path + (w ? '_win' : '_ok'); return ({
    uni_win: [`You finished that degree. You're the youngest city planner in Tokyo. Your whole job is walking round old streets, and stopping people from ruining them. Your business card still has the "Why Am I Single" graph on the back.`],
    uni_ok: [`You did finish the degree. Just. You teach geography at a cram school now. The kids call you Column F. They pass, though. All of them.`],
    work_win: [`Boss Daigo gave you the key on your twenty-third birthday. He cried for a week. There are three Hidamari-yus now, and you're the "Prince of Baths" on morning television. You hate it. You've recorded every episode.`],
    work_ok: [`You still open up at six and scrub until eight. Four thousand tiles. You sing. People come in just for that, and they pretend it's for the water.`],
    manga_win: [`Volume eleven's out today. There's an anime. There's a theme café. Ms. Kuroda still says your stapler needs work. She's got the first page framed in her hall, and she thinks you don't know.`],
    manga_ok: [`Your series got cancelled after nine chapters. So you print it yourself, and you sell it at the festival, and forty people wait for it every year like it's Christmas. Forty real people. You know all their names.`],
    host_win: [`You bought the club from Romeo and threw out the champagne. It's called The Third S now. It's a tea house for lonely people. You ask them a question, and you wait. There's a four-month waiting list.`],
    host_ok: [`Prince Onigiri has retired. You run the quiet table at the back of Romeo's place, on Thursdays. Barley tea only. It's the only table that's always full.`],
  })[s.life]; } },
  { bg: 'street', on: ['genzo', 'daigo'] },
  W(s => s.saved, [
    `Out on Hidamari Street, the cinema's open again. So's the flower shop. There's a plaque by the arch that says LIVING HERITAGE. The cat's asleep on top of it. He's put on weight in office.`,
    `genzo.smile|Eighty-seven. Still sweeping. Still asleep. You're standing on my clean bit.`,
  ], [
    `They built the shopping centre in the end. It's fine. It has fourteen coffee shops.`,
    `But two streets over, there's an alley with a red arch made of old doors. The bathhouse is a bit smaller. Mount Fuji's got nineteen cracks in it. Everyone came. Everyone. They call it New Hidamari.`,
    `genzo.smile|I told you. You just pick up the other end, and you walk.`,
  ]),
  W(s => s.flags.reiji_free || s.stats.reiji >= 45, [{ on: ['reiji'] }, `reiji.smile|Good morning. Would you like a corn dog? I've improved the batter by nine per cent.`, `He runs a van. It's called Kamiya & Nobody. He wears contact lenses he doesn't need, because he found out he likes choosing. He's your best man. He's already written the speech. It's flawless, and there's a joke in it.`], [`There's a postcard on the noticeboard from Reiji Kamiya. He's running an office in Singapore. It just says: "I bought a pudding. I thought of you all." You've pinned it up in the middle.`]),
  { bg: 'shrine', on: ['tetsu'] },
  `Today's Tetsu and Minami's wedding. He's in full kimono, and he's been crying since Thursday.`,
  `tetsu.sad|Bro, I can't find the rings, I've lost the RINGS, I've...`,
  { on: ['tetsu', 'riku', 'kota'] },
  `Two sixteen-year-olds in suits hold up a small box. They've got a company now. It's got an office.`,
  `kota.smile|Five hundred yen.`,
  `riku.laugh|Inflation!`,
  { gen: s => LOVES.includes(s.romance) ? [{ go: 'life_' + s.romance }] : [{ go: 'life_solo' }] },
  { bg: 'streetn', on: [] },
  `Evening. The lanterns come on, one after another, all the way down. Somewhere, there's a broom.`,
  `When you were eighteen, you stood at a gate for three hours, and you thought nobody was coming.`,
  `They were just running a bit late.`,
  { ending: true },
];
const propose = (id, a, b, c) => [{ chFn: s => ({ q: `Everyone's looking at the bride and groom. She's looking at you.`, opts: [a, b, c].filter(Boolean).map(o => ({ t: o[0], then: [...o[1], { sfx: 'heart' }, { set: 'proposed' }] })) }) }];
STORY.life_kaede = [
  { on: ['kaede'], look: 'yukata' },
  `She played the wedding march. In front of two hundred people, without turning a hair. She's first violin at the Bunka Hall. She still does the bridge on Mondays.`,
  { text: 'kaede', msgs: [`i can see you staring from up here`, `YOUR TIE IS CROOKED YOU BEAUTIFUL DISASTER`] },
  ...propose('kaede', [`Text her: "Marry me."`, [`You watch her phone light up, across the room. You watch her read it.`, `Kaede Morino stands up on a chair, in front of two hundred people, and shouts so loudly that the birds leave the trees.`, `kaede.love|YES! OBVIOUSLY! YOU ABSOLUTE WALNUT!`]], [`Take her to the bridge. Turn round and face the wall. Ask her from there.`, [`There's a long silence. A train goes over.`, `Then there are arms round you from behind, and a wet face between your shoulder blades.`, `kaede.blush|...Turn round, you idiot. I want to see you.`]]),
];
STORY.life_safiya = [
  { on: ['safiya'], look: 'yukata' },
  `You two got married last spring. On the Penang ferry. It took you two years of reading, and asking, and meaning it, and your father-in-law cried into his moustache. Auntie Zaharah gave you a nine out of ten.`,
  `safiya.smirk|Our wedding was better.`,
  `you|It's not a competition.`,
  `safiya.laugh|We had a FERRY.`,
  `She runs the Tokyo branch of her dad's company now. Mochi the Fourth is carrying the cake. You hold hands all the way through the ceremony, because you can. You've never once got used to it.`,
  { ch: { q: `She leans over. She's got her "I've got a secret" face on.`, opts: [
    { t: `"What have you built this time?"`, then: [`safiya.blush|It's not finished. It takes nine months. It's... mostly your design.`, `It takes you four seconds. Then you're standing on your chair, and somebody has to stop the wedding.`, { sfx: 'heart' }, `safiya.love|FAIZ ALREADY BOUGHT A SMALLER TRIPOD!`] },
    { t: `"You've entered us in something, haven't you?"`, then: [`safiya.laugh|The three-legged race! At the reception! We're going to DESTROY them!`, `You come last. You both fall into the koi pond. She says it's the best day of her life. She says that about once a week.`, { sfx: 'heart' }] },
  ] } },
];
STORY.life_imani = [
  { on: ['imani'], look: 'yukata' },
  `Ink & Ivy has four chairs now, and a year-long waiting list. There's a banana in a glass case by the till. It's insured.`,
  `imani.smile|Five years. Same street. Same bloke. My nan would be so smug.`,
  ...propose('imani', [`Hand her the needle. "Write yes or no. Anywhere you like."`, [`imani.shock|You haven't even said the QUESTION.`, `She looks at you. Her eyes fill right up.`, `She writes it round your ring finger, tiny, in front of the whole wedding. It hurts like mad. It says YES, ROOKIE.`]], [`Take out a suitcase. An empty one.`, [`Her face drops for half a second. Then she sees the label. It's got two names on it.`, `you|I thought we could go everywhere. And then come back.`, `imani.love|...Come back. God. That's the bit, isn't it. Yes. YES. Come here.`]]),
];
STORY.life_natsumi = [
  { on: ['natsumi'], look: 'yukata' },
  `Berlin, then New York, then home. She's got her own company. Every dancer's deaf. They've sold out nine countries. You're the interpreter. You still occasionally tell an audience that you're a pregnant horse.`,
  `natsumi.smirk|You've got something in your pocket. You've touched it eleven times since breakfast.`,
  ...propose('natsumi', [`Give up. Sign it. "You see everything. So. Will you?"`, [`She doesn't answer. She just stands there, with her hands shaking so much that she can't make a single word.`, `So she grabs your hand and puts it flat on her chest, just under her throat. You can feel it. It's going like fireworks.`]], [`Stamp it on the wooden floor. The whole wedding helps.`, [`One, two. Two hundred guests. They've been practising for a month behind her back, which is the hardest thing any of them have ever done.`, `natsumi.sad|You HID something from ME? How did you HIDE it?`, `natsumi.love|YES! Yes, yes, yes, YES!`]]),
];
STORY.life_solo = [
  { on: ['romeo', 'tetsu'], look: 'yukata' },
  `You're the best man. You give a speech. You tell the vending machine story. Everybody cries, for a different reason each.`,
  `romeo.smile|I'm seeing someone, you know. The woman from the festival. The one who shouted. Three years now. I threw away the counter.`,
  `romeo.neutral|How about you, kid? Still looking?`,
  { ch: { q: `The petals are coming down. You check how it feels. It feels fine.`, opts: [
    { t: `"No. I'm carrying flower pots."`, then: [`He doesn't get it. Over by the gate, somebody very old laughs in his sleep.`, `On your way out, someone nearly walks into you with an armful of plants. You catch two of them.`, `"Sorry!" says a voice from behind the leaves. "Oh, thank you. Are you... is that your button? It's just come off."`, `You look down at your jacket. Second from the top.`, `you|...Yeah. It does that.`] },
    { t: `"I've got a street, a raccoon and a best friend. I'm rich."`, then: [`tetsu.love|I HEARD THAT! I'M PUTTING IT ON A T-SHIRT!`, `He does put it on a T-shirt. It outsells the noodles.`] },
  ] } },
];

const ENDINGS = {
  life: {
    uni_win: { t: 'The Man Who Saves Streets', d: 'Keihin University, first class. You fight car parks for a living, and you win.' },
    uni_ok: { t: 'Column F', d: 'A small classroom, a big map, and thirty kids who know exactly where they are.' },
    work_win: { t: 'Prince of Baths', d: 'Three bathhouses, one television show, zero towels missing.' },
    work_ok: { t: 'Four Thousand Tiles', d: 'You sing while you scrub. The whole street sets its clock by it.' },
    manga_win: { t: 'Volume Eleven', d: 'The four goddesses are on the side of a bus. They all complained about their hair.' },
    manga_ok: { t: 'Forty Readers', d: 'Cancelled by the magazine. Kept alive by the people.' },
    host_win: { t: 'The Third S', d: 'Smile, sparkle, and shut up and listen. You built a whole business on the last one.' },
    host_ok: { t: 'The Thursday Table', d: 'Barley tea, one candle, and somebody who has all evening.' },
    dignity: { t: 'Died of Embarrassment', d: 'Medically, you are fine. Socially, it was very quick.' },
  },
  love: {
    kaede: { t: 'Kaede', d: 'She used to play for a bridge. Now she plays for the world, and swears at you in the interval.' },
    safiya: { t: 'Safiya', d: 'You made it to minute five. You have been losing to her ever since, properly, and you love it.' },
    imani: { t: 'Imani', d: 'She keeps onions in the suitcase now. The door on your wrist is still open.' },
    natsumi: { t: 'Natsumi', d: 'Every day, you say something with your hands. Every day, she waits until you get it right.' },
    friend: { t: 'Just Friends', d: 'You said the wrong thing at the right time. She still sends you memes at three in the morning.' },
    caught: { t: 'The Cousin Incident', d: 'They went for ramen without you. They are godmothers to each other\'s children now.' },
    single: { t: 'Single, and Fine, Actually', d: 'Someone always saved you a seat. It took you a year to notice.' },
  },
  street: {
    saved: { t: 'Living Heritage', d: 'Hidamari Street, 4,009 votes. The mayor remains a cat.' },
    lost: { t: 'New Hidamari', d: 'They took the ground. You carried everything else.' },
  },
  bonus: { reiji: { t: 'Kamiya & Nobody', d: 'He quit, he hates golf, and he makes the best corn dog in Tokyo. Your rival turned out to be your brother.' } },
};
const END_LABEL = { life: 'Life', love: 'Love', street: 'The street', bonus: 'Bonus' };

// ===== EVENINGS AND TEXTS =====
const TEXTS = {
  kaede: [
    { msgs: [`what are you doing`, `i'm fine btw. just looking at the ceiling. IT'S A STUPID CEILING`], opts: [
      { t: `Is it a worse ceiling than mine?`, fx: { kaede: 7 }, reply: `send ceiling` },
      { t: `Do you want me to come over and fight it?`, fx: { kaede: 9 }, reply: `YES. no. maybe. goodnight. don't reply to this i'm blushing at a phone` },
    ] },
    { msgs: [`a pigeon sat on my violin case today`, `it looked at me like it knew about the video`], opts: [
      { t: `That pigeon's just a fan.`, fx: { kaede: 8 }, reply: `it did stay for the whole piece. it left a review on my shoe` },
      { t: `Lol`, fx: { kaede: -3 }, reply: `"lol". okay. i'll tell the pigeon you said lol.` },
    ] },
    { msgs: [`do you think people can change`, `like really change. not just get a new coat`], opts: [
      { t: `You spoke to the noodle man today. Out loud. I was there.`, fx: { kaede: 10 }, reply: `i said "large please". it was the best two words of my life. shut up i'm not crying` },
      { t: `The new coat's nice though.`, fx: { kaede: 6 }, reply: `it IS nice. thank you. IT HAS POCKETS` },
    ] },
  ],
  safiya: [
    { msgs: [`QUICK QUESTION`, `If a robot learns to make pancakes but it throws them, is that a failure or a feature`], opts: [
      { t: `Feature. Bring it to my house.`, fx: { safiya: 8 }, reply: `ON MY WAY. Wear a helmet` },
      { t: `How far does it throw them?`, fx: { safiya: 9 }, reply: `Eleven metres!!! See, you ask the RIGHT QUESTIONS` },
    ] },
    { msgs: [`Can't sleep. Missing home a bit`, `Nobody here says "have you eaten" when they mean "I love you"`], opts: [
      { t: `Have you eaten?`, fx: { safiya: 12 }, reply: `...` },
      { t: `What would you be eating right now?`, fx: { safiya: 8 }, reply: `Char kuey teow from the uncle who hates everyone. He gives me extra egg. It's how you know` },
    ] },
    { msgs: [`Mochi wrote a poem`, `"Towel. Towel. Towel. You are warm. Towel."`], opts: [
      { t: `I've read worse in the shops.`, fx: { safiya: 8 }, reply: `She's asked for an agent` },
      { t: `Who's "you"?`, fx: { safiya: 9 }, reply: `NOBODY. It's a ROBOT. It has LIMITED DATA. Goodnight!!!` },
    ] },
  ],
  imani: [
    { msgs: [`You up, rookie?`, `Someone's just asked me for a tattoo of their own face. On their face.`], opts: [
      { t: `Would it be bigger or smaller?`, fx: { imani: 9 }, reply: `THAT'S WHAT I SAID. This is why I text you` },
      { t: `I'm up. I'm always up when it's you.`, fx: { imani: 8 }, reply: `Careful. I might start to believe you` },
    ] },
    { msgs: [`Truth or dare`], opts: [
      { t: `Dare.`, fx: { imani: 8, dig: -3 }, reply: `Go to the window and wave. ...Oh my god, you're in the DUCK pyjamas` },
      { t: `Truth.`, fx: { imani: 9 }, reply: `What did you think when you first saw me? ...No, don't type it. Tell me to my face. I want to watch` },
    ] },
    { msgs: [`Rang my mum today. First time in a year`, `She asked if I was eating. I said a boy here keeps drawing me bananas`], opts: [
      { t: `What did she say?`, fx: { imani: 10 }, reply: `She said "keep that one". She's never said that. She doesn't even know your name` },
      { t: `I can draw other fruit.`, fx: { imani: 7 }, reply: `Don't you dare` },
    ] },
  ],
  natsumi: [
    { msgs: [`I saw you talking to yourself outside the shop`, `You said "be cool, be cool" and then you walked into a bicycle`], opts: [
      { t: `The bicycle came at me.`, fx: { natsumi: 8 }, reply: `It was PARKED` },
      { t: `Did I look cool before the bicycle?`, fx: { natsumi: 9 }, reply: `For about half a second. I've saved it in my head` },
    ] },
    { msgs: [`Sign of the day!`, `Two fingers, tap your chin, look sad. It means "I'm out of milk"`], opts: [
      { t: `I looked it up. It means "kiss me".`, fx: { natsumi: 10 }, reply: `Hm!!! What a strange dictionary you must have` },
      { t: `I did it to Boss Daigo.`, fx: { natsumi: 8, dig: -4 }, reply: `I KNOW. I WAS THERE. HE GAVE YOU MILK AND A HUG` },
    ] },
    { msgs: [`Do you ever get tired of facing me when you talk?`, `You can be honest`], opts: [
      { t: `It's my favourite direction.`, fx: { natsumi: 12 }, reply: `...` },
      { t: `No. Do you ever get tired of my face?`, fx: { natsumi: 8 }, reply: `It's a very busy face. No` },
    ] },
  ],
};
const EVENINGS = {
  path: {
    uni: { t: 'Study until the library closes', d: 'Life path up. A little less human.', l: [`The library at eleven at night. You, a vending machine, and Reiji Kamiya, who's asleep on a law book and dribbling slightly. You put your jacket on him.`, `You finally understand chapter six. You've got nobody to tell. You tell the vending machine. It gives you a free coffee.`, `You work until your eyes cross. The report's getting good. It's getting really good.`], fx: { path: 9, dig: -3, reiji: 2 } },
    work: { t: 'Work the late shift', d: 'Life path up. Your back disagrees.', l: [`You fix the fridge, the fan and an argument between two grandfathers about 1964. Boss Daigo gives you a nod. It's a big nod.`, `You invent yuzu milk. By closing time, there isn't any left. Somebody's licked the counter.`, `You sing in the empty bath at midnight. The echo's incredible. So's the applause from the women's side.`], fx: { path: 9, dig: -3, daigo: 2 } },
    manga: { t: 'Draw all night', d: 'Life path up. Hands hurt.', l: [`Twelve pages. On page nine, somebody laughs, and you can nearly hear it.`, `You can't get the hands right. You draw two hundred hands. You dream about hands.`, `Four in the morning. The raccoon's sitting on the finished pages like a paperweight. He seems moved.`], fx: { path: 9, dig: -3 } },
    host: { t: 'Take an extra shift at the club', d: 'Life path up. Sparkle down.', l: [`A tired nurse sits down at your table and says nothing for an hour. You say nothing back. She tips you like a king.`, `You learn to make a rose out of a napkin. It looks like a cabbage. The guests ask for cabbages now.`, `Romeo falls into the fountain. The club doesn't HAVE a fountain. You're both still working that one out.`], fx: { path: 9, dig: -3, romeo: 2 } },
  },
  other: [
    { t: 'Soak at the bathhouse', d: 'Dignity restored.', bg: 'bath', l: [`Hot water up to the chin. Mount Fuji on the wall. All of your mistakes float to the top, and somebody scoops them out with a bucket.`, `You sit next to Boss Daigo. The water level goes up by thirty centimetres. Neither of you says a word. It's perfect.`, `You have a cold coffee milk afterwards, one hand on your hip, like the old men do. You feel four hundred years old. You feel wonderful.`], fx: { dig: 13 } },
    { t: "Romeo's Night School of Love", d: 'He insists. It costs a bit of dignity.', bg: 'club', who: 'romeo', l: [`romeo.smirk|Tonight, the art of the wink. Both eyes. No, not at once! That's a BLINK! That's just BLINKING!`, `romeo.neutral|Lesson four. When she's talking, don't plan what you'll say next. Just look at her. ...Who told me that? Nobody. I only just thought of it. Write it down!`, `romeo.love|Lesson nine! Always carry a spare sock! I won't be taking questions!`], fx: { dig: -5, romeo: 8, coins: 3 } },
    { t: 'Help out on the street', d: 'The street remembers.', bg: 'streetn', who: 'daigo', l: [`daigo.smile|...You carried forty boxes. ...Good boy. ...Eat.`, `You help the florist close up. She gives you a bunch of flowers for "whoever she is". You give them to the cat. He's the mayor. It's politics.`, `You and Tetsu fix the lantern outside the old cinema. It comes on. You both just stand there underneath it for a while.`], fx: { street: 9, dig: 3, daigo: 3, tetsu: 2 } },
  ],
};
