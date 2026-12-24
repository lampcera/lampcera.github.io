// ===== NEW CHAPTERS: Report Card Day, The Last Bus Home, The Intern, The Auditor, The Banquet, After Class =====
const CASTTXT = {
  aisyah: 'Project manager. Sixty tabs open. Never late.', meiling: 'Designer. Draws fish on everything.', arjun: 'Head of Sales. Too charming before 9 a.m.', daniel: 'Your best friend since Form 1. IT. Falls off chairs.', vincent: 'Your rival since school. Writes everything down.', kenneth: 'Your boss. Loves deadlines and happy clients.', ros: 'Runs reception and all the gossip.',
  siti: 'Class monitor. Colour-codes her timetable.', kevin: 'Basketball captain. Hides that he is clever.', priya: 'Paints walls she is not supposed to.', seng: 'Canteen legend. Remembers every order.', rahim: 'Discipline teacher. Bag checks on Tuesdays.', melissa: 'Boss of Kestrel Tech. Buys people.', sharifah: 'Chair of the board. Misses nothing.',
  hana: 'Film student from Kota Kinabalu. Owes you Maggi.', marcus: 'Engineer. Fixes things that are not broken.', ryan: 'Startup founder. Pitches in his sleep.', nurin: 'Law student. Debate captain. Hates losing.', rachel: 'Your biggest client. Plays jazz piano.',
  vivian: 'Forensic accountant. Folds paper cranes when she thinks.', datoong: 'A man who has never said well done.', mum: 'Works double shifts. Cries at everything good.', puanlim: 'Biology teacher. Takes attendance forever.', farah: 'Nurse, Ward 7. Very bad at seeing rule-breakers.', kavi: 'The intern. Brings curry puffs. Notices things.',
};

// ================= SCHOOL =================
STORY.ch2c = [
  { title: 'Chapter', sub: 'Report Card Day', era: 'school', bg: 'classroom' },
  'June. Report Card Day. The parents are in the building. Everybody is sitting up straight, even the teachers.',
  { on: ['puanlim', 'mum'] },
  'puanlim.neutral|{name} is a very bright student. When {name} is awake.',
  'mum.angry|Awake? What do you mean, AWAKE?',
  { ch: { q: 'Mum turns to look at you. Very slowly.', timer: 9, timeout: 0, opts: [
    { t: '"I was resting my eyes."', fx: { mum: -2, stress: 3 }, then: ['mum.angry|Tonight your phone can rest also. In my drawer.'] },
    { t: '"I\'ll do better. I promise."', fx: { mum: 8, rep: 2 }, then: ['mum.smile|...I know you will. I already told all my friends.'] },
    { t: '"Daniel sleeps more than me."', fx: { daniel: -3, mum: 4, stress: -3 }, then: ['puanlim.neutral|That is true.', 'puanlim.smile|Daniel snores.'] },
  ] } },
  { bg: 'corridor', on: ['mum'] },
  'mum.neutral|I took the whole day off to come here. You know what else your teacher said? She said you always help your friends.',
  'mum.sad|I was so proud I forgot to scold you properly.',
  { ch: { q: 'Her eyes are wet. In the school corridor. In front of everybody.', opts: [
    { t: 'Hug her. Let them look.', fx: { mum: 10, stress: -5 }, then: ['mum.laugh|Aiyo, so big already and still want to hug!', 'She doesn\'t let go first.'] },
    { t: '"Ma. People are looking."', fx: { mum: 2 }, then: ['mum.laugh|Let them look! I paid the school fees!'] },
  ] } },
  { bg: 'schoolgate', on: [], rain: true, sfx: 'thunder' },
  'Then the rain comes down, hard. Mum runs for the car. You wait by the gate with your umbrella.',
  { on: ['datoong', 'vincent'] },
  'There\'s a black car at the gate. A man in a suit is standing next to it. His driver holds an umbrella over him. Vincent has no umbrella at all.',
  'datoong.neutral|Second.',
  'vincent.sad|It was only two marks, Pa.',
  'datoong.angry|Nobody remembers who came second. Write it down. So you don\'t forget.',
  { set: 'saw_father' },
  'Vincent takes out the little notebook. He writes it down in the rain. His hand is shaking.',
  { on: ['vincent'] },
  'The car drives away. Vincent is not in it.',
  { ch: { q: 'He\'s standing in the rain. He hasn\'t seen you yet.', timer: 10, timeout: 2, opts: [
    { t: 'Walk over. Share your umbrella. Say nothing.', set: 'vin_umbrella', fx: { vin: -8 }, then: ['vincent.shock|...What do you want?', 'you|Nothing. It\'s raining.', 'You stand there for ten minutes. It\'s the longest talk you two have ever had, and nobody says a word.', 'vincent.angry|If you tell anyone about this, I will end you.', 'He says it very quietly. He keeps the umbrella.'] },
    { t: 'Take a photo. This could be useful.', set: 'vin_photo', fx: { stress: 4, vin: 4 }, then: [{ sfx: 'click' }, 'Vincent looks up at the sound. He sees you. He sees the phone.', 'vincent.angry|...', 'You look at the photo again that night. It doesn\'t feel like winning.'] },
    { t: 'Stay behind the pillar. This isn\'t yours to see.', then: ['After a while he wipes his glasses, puts his prefect face back on, and walks to the bus stop.'] },
  ] } },
  { on: ['mum'] },
  'mum.laugh|Get in, get in! I bought pisang goreng! Eat while it\'s hot!',
  { rain: false },
  'You came twenty-third. There\'s a warm bag of banana fritters on your lap. You have never felt so rich.',
  { go: 'ch3' },
];

// ================= UNIVERSITY =================
STORY.uni4b = [
  { title: 'Chapter', sub: 'The Last Bus Home', era: 'uni', bg: 'unihouse' },
  { sfx: 'buzz' },
  'Two weeks later. 9:40 p.m. Your last exam is tomorrow at nine. Your phone rings. It\'s Daniel, and he isn\'t joking.',
  '"{bro}. It\'s your mum. She fainted at work. She\'s at Penang Hospital. I\'m with her. I\'m not leaving."',
  { tension: true, sfx: 'heartbeat' },
  { ch: { q: 'The last bus to Penang leaves in forty minutes.', timer: 10, timeout: 1, opts: [
    { t: 'Run. The exam can wait. She can\'t.', set: 'went_home', fx: { mum: 14, rep: -5, stress: 8 }, go: 'uni4b_bus' },
    { t: 'Sit the exam first. Then go.', set: 'exam_first', fx: { rep: 5, mum: -3, stress: 14 }, then: ['You write for three hours. You don\'t remember one question. You are on the bus before the ink is dry.'] },
    { t: 'Bang on every door in the house. "Who can drive?"', set: 'went_home', fx: { mum: 12, hana: 6, marcus: 6, rep: -5, stress: 4 }, then: [{ on: ['hana', 'marcus'] }, 'hana.angry|Shoes. Now. Marcus, get the van.', 'marcus.neutral|The van has no third gear. ...I\'ll make it have a third gear.', 'Four hours. One toilet stop. Hana sings the whole way so nobody falls asleep. Nobody fights alone.'] },
  ] } },
  { tension: false, bg: 'ward', on: ['farah'] },
  'Penang Hospital. Ward 7. A nurse with tired eyes and a very straight back is standing in your way.',
  'farah.neutral|Visiting hours start at twelve.',
  'farah.smile|...But I\'m very bad at seeing people. Third bed. Go.',
  { on: ['daniel', 'farah'] },
  'Daniel is asleep on a plastic chair, hugging your mum\'s handbag. He wakes up and falls off it.',
  'daniel.sad|{bro}! I told them I\'m her son. I hope that\'s okay.',
  'farah.smirk|He told me four times. I said, sir, go home. He said, no thank you.',
  'daniel.blush|...Is my hair okay?',
  { set: 'met_farah' },
  'His hair is not okay. He has not stopped looking at the nurse.',
  { on: ['mum'] },
  'mum.smile|You\'re so thin. Did you eat?',
  'She has a needle in her arm, and she\'s asking if YOU ate.',
  'mum.sad|I told him not to call you. You have exams.',
  { ch: { q: 'She looks very small in that bed.', opts: [
    { t: '"You\'re more important than an exam."', fx: { mum: 10 }, then: ['mum.sad|Don\'t say that.', 'mum.smile|...Say it again.'] },
    { t: '"Why didn\'t you tell me you were tired?"', fx: { mum: 7 }, then: ['mum.neutral|Because then you would come home. And who would finish?'] },
  ] } },
  'The doctor says it\'s exhaustion. Double shifts. For a year. You do the maths. It\'s exactly the price of your fees.',
  { ch: { q: 'What do you do about it?', opts: [
    { t: 'Take a night job. Pay half from now on.', set: 'pays_half', fx: { stress: 8, mum: 8 }, then: ['mum.angry|No.', 'mum.sad|...Okay. Half. But you still come home for dinner.'] },
    { t: 'Promise her: graduate, get a good job, no more double shifts. Ever.', fx: { rep: 4, mum: 8 }, then: ['mum.laugh|Big talk! Okay. I\'ll wait. I\'m very good at waiting.'] },
  ] } },
  { on: ['daniel'] },
  W(s => s.flags.went_home, ['The faculty lets you sit the paper again in August. You pass. Nobody ever asks about it.'], ['You passed the paper. What you remember is the phone call.']),
  'daniel.smile|Go home and sleep. I\'ll stay with her. Also... do you think that nurse likes noodles?',
  { on: [] },
  { go: 'uni5' },
];
STORY.uni4b_bus = [
  { bg: 'busstop', on: [], rain: true },
  'You make it with one minute left. The driver looks at your face and doesn\'t ask for the ticket.',
  'Four hours of dark highway. You count the signs. Tapah. Ipoh. Taiping. At 3 a.m. the bridge comes up, all lit, and you finally cry.',
  { rain: false },
];

// ================= OFFICE =================
STORY.ch5c = [
  { title: 'Chapter', sub: 'The Intern', era: 'office', bg: 'office' },
  { on: ['kavi'] },
  'kavi.laugh|Hi! I\'m Kavi! I\'m the intern! I brought curry puffs for everyone! Are you {name}? Kak Ros said to copy whatever you do!',
  { ch: { q: 'He has a brand-new lanyard and no fear at all.', opts: [
    { t: '"Rule one. Save everything twice."', fx: { kavi: 9 }, then: ['kavi.smile|Save everything twice. Okay.', 'He writes it on his hand. Twice.'] },
    { t: '"Rule one. Never touch Kak Ros\'s yoghurt."', fx: { kavi: 7, stress: -4 }, then: ['kavi.shock|...What yoghurt?', 'He is holding an empty yoghurt cup.'] },
    { t: '"I\'m busy. Ask Daniel."', fx: { kavi: -4 }, then: ['kavi.neutral|Okay! Sorry! Thank you! Sorry!'] },
  ] } },
  { bg: 'meeting', on: ['kenneth', 'vincent', 'kavi'], tension: true },
  'Friday. Somebody has emailed the secret budget to the whole company. Including the cleaners.',
  'vincent.angry|It was the intern. I told him to check the list. He never listens.',
  'kavi.shock|But... you told me to send it to everyone. You said "everyone".',
  'vincent.smirk|Boss, do we really need interns?',
  'You were copied on that email. Vincent wrote it himself: "Send to everyone. No need to check."',
  { ch: { q: 'Kavi has been here four days. His ears are red.', timer: 10, timeout: 2, opts: [
    { t: 'Put Vincent\'s email up on the big screen.', set: 'kavi_ally', fx: { kavi: 14, vin: 10, rep: 4, boss: 2 }, then: [{ sfx: 'sting' }, 'The whole room reads it. "No need to check." Signed, Vincent Ong.', 'kenneth.angry|Vincent. A word. Outside.', 'kavi.laugh|You saved it TWICE!'] },
    { t: '"It\'s my fault. I was looking after him."', set: 'kavi_ally', fx: { kavi: 16, rep: -3, boss: 4, stress: 8 }, then: ['kenneth.neutral|...Were you?', 'He looks at you. He looks at Vincent. He writes something down, and it isn\'t your name.'] },
    { t: 'Say nothing.', fx: { kavi: -8, stress: 4 }, then: ['kavi.sad|...Sorry, boss. It won\'t happen again.', 'He eats his lunch on the fire stairs. You can hear him being cheerful on the phone to his dad.'] },
  ] } },
  { tension: false, bg: 'pantry', on: ['kavi'] },
  'kavi.sad|It\'s my first job. My dad told everybody in Butterworth. Even the fish man.',
  { ch: { q: 'He is stirring a Milo he already finished.', opts: [
    { t: 'Tell him about your own first day.', fx: { kavi: 8 }, then: ['The wrong file. The secret prices. Ten minutes to go.', 'kavi.laugh|You nearly got fired on DAY ONE? You\'re my hero!'] },
    { t: '"Everybody gets one disaster. Yours is finished. Congratulations."', fx: { kavi: 7, stress: -3 }, then: ['kavi.smile|Finished. On day four. That\'s efficient.'] },
  ] } },
  W(s => s.flags.kavi_ally || s.stats.kavi >= 24, [
    'kavi.neutral|Can I ask something weird? Why does Mr. Vincent print client lists at eleven at night?',
    { sfx: 'sting' },
    'He shows you his phone. A photo of the printer log. Eleven lists. Eleven nights. Always Vincent.',
    'kavi.smile|I saved it. Twice.',
    { set: 'kavi_log' },
  ], ['kavi.neutral|...Never mind. It\'s probably nothing.', 'You are too tired to ask what he means. You\'ll think about that later.']),
  { on: [] },
  { go: 'ch6' },
];

STORY.ch7d = [
  { title: 'Chapter', sub: 'The Auditor', era: 'office', bg: 'meeting' },
  { on: ['kenneth', 'vivian'] },
  'Mr. Kenneth walks in with a stranger. Cream blazer. Black hair cut like a ruler. No lanyard.',
  'kenneth.neutral|This is Vivian Wong. Forensic accountant. The board sent her to find out who is leaking our prices.',
  'vivian.smile|Don\'t worry. If you\'ve done nothing wrong, I\'m extremely boring.',
  'Vincent\'s chair is empty. He called in sick this morning. Vincent never calls in sick.',
  { on: ['vivian'] },
  'vivian.neutral|I need one person who knows where everything is. Someone nobody has bought yet.',
  { ch: { q: 'She\'s looking straight at you.', opts: [
    { t: '"How do you know nobody has bought me?"', req: s => !s.flags.sold_out, fx: { vivian: 10 }, then: ['vivian.smirk|Your shoes.', 'you|What\'s wrong with my shoes?', 'vivian.laugh|Nothing. That\'s an honest person\'s shoe.'] },
    { t: '"I\'m in."', fx: { vivian: 6, rep: 2 }, then: ['vivian.smile|Good. Bring coffee. I work late.'] },
    { t: 'Look at the floor. Think about the eighty thousand ringgit.', req: s => s.flags.sold_out, fx: { stress: 10 }, then: ['vivian.neutral|...Interesting.', 'She writes one word in her file. You can\'t read it upside down.'] },
  ] } },
  { bg: 'office', on: ['vivian'] },
  'Three nights. Two years of receipts. When Vivian thinks, she folds paper. By midnight there are eleven paper cranes on your keyboard.',
  'vivian.smile|My brother taught me. It\'s the only thing he ever taught me that wasn\'t about winning.',
  { ch: { q: 'She pushes a receipt towards you. Your turn.', opts: [
    { t: 'Fold one with her. Badly.', set: 'fl_vivian', fx: { vivian: 11 }, then: ['Yours looks like a bat that lost a fight.', 'vivian.blush|It\'s the ugliest thing I\'ve ever seen.', 'She puts it in her wallet.'] },
    { t: 'Ask about her brother.', fx: { vivian: 7 }, then: ['vivian.sad|We don\'t talk. Six years. He chose our father. I chose a suitcase.'] },
    { t: 'Keep working. There are four boxes left.', fx: { vivian: 3, rep: 4 }, then: ['vivian.smirk|You\'re no fun. I respect it.'] },
  ] } },
  { bg: 'ferry', on: ['vivian'] },
  'Friday, sunset. One address in Butterworth doesn\'t make sense, so you take the old ferry. She has never been on it. She holds the rail with both hands and forgets to look serious.',
  'vivian.neutral|Kestrel pays rent on an empty shop. Every month. I found out who owns the shop.',
  'She gives you a piece of paper. One name. Dato\' Ong. Vincent\'s father.',
  { sfx: 'sting', shake: true },
  'vivian.sad|And mine.',
  'vivian.sad|Wong is my mother\'s name. Vincent is my brother. I should have told you on the first day.',
  { set: 'viv_knows' },
  { ch: { q: 'The ferry is halfway across. There\'s nowhere to go.', timer: 12, timeout: 1, opts: [
    { t: '"You lied to me."', fx: { vivian: -5, stress: 4 }, then: ['vivian.neutral|Yes. You\'re allowed to walk away. You\'ll have to wait eight minutes, though. It\'s a boat.', 'You almost laugh. That makes it worse.'] },
    { t: '"Why are you telling me now?"', fx: { vivian: 9 }, then: ['vivian.blush|Because you kept the ugly cranes. People who hide things throw things away.'] },
    { t: 'Take her hand.', set: 'fl_vivian', fx: { vivian: 12 }, then: [{ sfx: 'heart' }, 'vivian.shock|...', 'vivian.blush|Nobody has ever answered me like that.', 'She doesn\'t let go until the ferry bumps the jetty.'] },
  ] } },
  'vivian.neutral|I\'m not here to save him. I\'m not here to bury him, either. I want to know who taught him to be like this.',
  'vivian.sad|I think I already know.',
  { on: [] },
  { go: 'ch8' },
];

STORY.date_vivian = [
  { bg: 'street', on: ['vivian'], set: 'dated_vivian' },
  'The night market. Vivian has a list, a pen, and a very serious plan to try everything once.',
  'vivian.smile|Satay, seven out of ten. Apom, eight. Coconut shake, nine, but the queue loses a point.',
  'vivian.shock|...I\'m doing it. I\'m ranking the food. I\'m HIM.',
  { ch: { q: 'She\'s staring at her own notebook like it bit her.', opts: [
    { t: 'Tear out the page. Fold it into a crane.', fx: { vivian: 13 }, then: ['It\'s still terrible. It\'s slightly less terrible.', 'vivian.laugh|Six out of— NO. It\'s lovely. It\'s just lovely.'] },
    { t: '"So what\'s number one tonight?"', fx: { vivian: 11 }, then: ['vivian.blush|...The company.', 'She walks very fast to the next stall.'] },
    { t: '"You\'re not him. You noticed."', fx: { vivian: 10, stress: -3 }, then: ['vivian.sad|Nobody ever told me those were two different people.'] },
  ] } },
  { ch: { q: 'Fairy lights. A slow song from somebody\'s radio. She has sugar on her nose.', opts: [
    { t: 'Kiss her.', set: 'fl_vivian', fx: { vivian: 14 }, then: [{ sfx: 'heart' }, 'You kiss her under the fairy lights. She tastes like coconut.', 'vivian.blush|No score. I refuse to give that a score.'] },
    { t: 'Wipe the sugar off. Walk her to her taxi.', fx: { vivian: 5 }, then: ['vivian.smile|A normal Saturday. I\'ve always wanted one of those.'] },
  ] } },
];

STORY.ch9c = [
  { title: 'Chapter', sub: 'The Banquet', era: 'office', bg: 'lobby' },
  'A gold envelope on every desk. Dato\' Ong is turning seventy. The whole department is invited. It\'s not really a question.',
  { on: ['vivian'] },
  'vivian.neutral|Come with me. I haven\'t walked into that house for six years. I don\'t think my legs will do it alone.',
  { ch: { q: 'Her hands are folding a receipt that is already folded.', opts: [
    { t: '"I\'ll be right next to you. The whole night."', fx: { vivian: 10 }, then: ['vivian.smile|...Wear the honest shoes.'] },
    { t: '"Is there food?"', fx: { vivian: 6, stress: -4 }, then: ['vivian.laugh|Nine courses.', 'you|Then I\'m very brave.'] },
  ] } },
  { bg: 'mansion', on: ['ros', 'kavi'] },
  'kavi.shock|There\'s a fountain. And inside the fountain there\'s a SMALLER fountain.',
  'ros.laugh|Adik! Five kinds of prawn! Quick, before Accounts comes!',
  { on: ['datoong', 'vincent'] },
  'Dato\' Ong taps his glass. Three hundred people stop chewing.',
  'datoong.smile|My son will be Team Lead by December. I\'ve told everybody already. In this family, second is not a word.',
  'Vincent smiles. It\'s the saddest smile you have ever seen on a person you don\'t like.',
  { on: ['datoong', 'vivian'] },
  'datoong.angry|Who let HER in?',
  'vivian.angry|Happy birthday, Pa. I brought you a present. It\'s your bank statement.',
  { sfx: 'gasp', shake: true },
  { ch: { q: 'Three hundred people are staring at her. Her knees are shaking.', timer: 8, timeout: 1, opts: [
    { t: 'Go and stand next to her.', fx: { vivian: 14, rep: 2 }, then: ['You don\'t say anything. You just stand there. In your honest shoes.', 'datoong.neutral|...Enjoy the prawns.', 'He turns his back first. Nobody in that garden has ever seen him do that.'] },
    { t: 'Freeze with a prawn in your hand.', fx: { vivian: -4, stress: 4 }, then: ['She stands there alone for ten seconds. It feels like ten years. Then Kak Ros starts clapping, and nobody knows why.'] },
  ] } },
  { bg: 'room', on: ['vivian'] },
  'Upstairs. Vincent\'s old bedroom. One shelf. Forty-one black notebooks, all the same size.',
  'You open the first one. A child\'s handwriting. It isn\'t other people\'s mistakes. It\'s his own.',
  '"Age 7. Number 3 in class. Pa did not talk at dinner."',
  'vivian.sad|I thought he was born like that. I never asked.',
  'Behind the last notebook there\'s a red account book. Kestrel. Payments. Not to Vincent. To his father\'s company.',
  { set: 'viv_file', sfx: 'sting' },
  { on: ['vincent'], tension: true },
  'vincent.shock|Get out of my room.',
  'vincent.angry|He owes eleven million, okay? Kestrel said they would pay. All I had to do was open a door.',
  'vincent.sad|...So I opened the door.',
  W(s => s.flags.vin_umbrella, ['vincent.sad|You stood in the rain with me once. I waited ten years for you to use that against me. You never did.']),
  { ch: { q: 'You have the red book. He has nothing left but his glasses.', timer: 14, timeout: 2, opts: [
    { t: '"Then close it. Tell the board yourself."', set: 'vin_truth', fx: { vin: -10, vivian: 9 }, then: ['vincent.sad|You don\'t say no to that man. Nobody has ever said no to that man.', { on: ['vivian', 'vincent'] }, 'vivian.sad|I did. It\'s cold outside, Vin. But you can breathe.', 'He looks at her for a long time. He doesn\'t say yes. He doesn\'t say no. He lets you keep the book.'] },
    { t: '"You used Daniel\'s account for this. DANIEL."', fx: { vin: 8, daniel: 4 }, then: ['vincent.angry|Somebody has to be standing near the door when it closes.', 'He believes it. That\'s the worst part.'] },
    { t: 'Take the book. Leave without a word.', fx: { stress: 4, rep: 2 }, then: ['He doesn\'t try to stop you. He\'s putting the notebooks back in order.'] },
  ] } },
  { tension: false, bg: 'mansion', on: ['vivian'] },
  'Outside, the party is still going. Vivian sits down on the front steps in her good blazer.',
  'vivian.neutral|He taught me to fold cranes under that table. So we had something to do while Pa shouted.',
  { ch: { q: 'One red lantern is swinging over your heads.', opts: [
    { t: 'Sit down. Give her your jacket. Fold a crane out of the menu.', fx: { vivian: 10 }, then: ['vivian.smile|...That one actually looks like a bird.', 'You both stare at it, amazed.'] },
    { t: 'Kiss her. Under every lantern her father paid for.', req: s => s.flags.fl_vivian, fx: { vivian: 14 }, then: [{ sfx: 'heart' }, 'You kiss her on the front steps. Somewhere behind you, a very expensive plate breaks.', 'vivian.laugh|Good.'] },
    { t: '"When this is over, what do you want?"', fx: { vivian: 7 }, then: ['vivian.sad|My brother back. The one with the paper birds.'] },
  ] } },
  { on: [] },
  { evening: true },
  { go: 'ch10' },
];

// ================= FIVE YEARS LATER =================
STORY.life3 = [
  { title: 'Chapter', sub: 'After Class', era: 'life', bg: 'classroom' },
  'One month later. SMK Seri Pantai. Puan Lim is retiring, so 5 Sains 1 has come back. The chairs are much smaller than you remember.',
  { on: ['puanlim', 'daniel'] },
  'puanlim.neutral|Sit down. I have not dismissed you.',
  'Everybody sits down. A lawyer, a coach, a painter. Fifteen years, and it still works.',
  'puanlim.smile|Siti frightens judges. Kevin made his father cry on television. Priya\'s mural is on the tourist map.',
  'daniel.laugh|And me, Cikgu?',
  'puanlim.smile|You are awake, Daniel. I\'m very proud.',
  { on: ['seng'] },
  'seng.laugh|Nasi lemak, extra sambal! See? Uncle remembers! And one extra egg. Don\'t tell anyone.',
  W(s => s.career === 'truce' || s.flags.forgave_vin, [
    { on: ['vincent', 'puanlim'] },
    'There\'s a man in the doorway with an old umbrella. He looks like he might run.',
    'vincent.neutral|I can go. I just heard there was no attendance today.',
    'puanlim.neutral|There is always attendance. Vincent Ong?',
    'vincent.sad|...Present, Cikgu.',
    'Daniel pushes out the chair next to him with one foot. It\'s the smallest thing. Vincent has to take his glasses off for a while.',
  ]),
  { on: ['puanlim'] },
  'puanlim.smile|One last thing. {name}. Come here.',
  'She puts a piece of chalk in your hand. The next Form 5 will walk in here on Monday.',
  { ch: { q: 'What do you write on the board?', opts: [
    { t: '"Nobody fights alone."', set: 'chalk1', then: ['puanlim.smile|Good. That one will be in the exam.'] },
    { t: '"Be kind first. Be clever later."', set: 'chalk2', then: ['puanlim.smile|I\'ve been trying to teach that for thirty-one years. You spelled it correctly.'] },
    { t: '"300 days is a lot. Don\'t be scared."', set: 'chalk3', then: ['puanlim.sad|...Aiyo. I told myself I would not cry.'] },
  ] } },
  'puanlim.smile|Okay. Class dismissed.',
  { on: ['daniel'] },
  'Nobody moves.',
  'Then Daniel leans back too far and falls off his chair.',
  'You laugh. Then you help him up first.',
  { sfx: 'happyEnd' },
  { ending: true },
];

STORY.confess.vivian = {
  open: ['vivian.neutral|My report is finished. Tomorrow I go back to KL. I\'ve been standing behind that plant for ten minutes, trying to say something else.', 'She opens her wallet. Your ugly paper bat is still inside.', 'vivian.blush|I audit people for a living. I looked for the catch in you for three months. There isn\'t one. I like you.'],
  right: 'Then stay. I\'m still learning how to fold.',
  wrong: 'Is that going in the report?',
  yes: ['vivian.laugh|You really are terrible at it. Okay. I\'ll stay.', { sfx: 'heart' }, 'She kisses you next to the plant, and for once she doesn\'t look around to see who is watching.'],
  no: ['vivian.sad|...No. It isn\'t. Good night.'],
};
LIFE.vivian = { yes: 'Yes. I checked it twice. Yes.', vow: 'No scores. No ranking. Just you, every day, forever.', second: 'I\'ve been offered the Penang office. I told them I need to ask someone first. I\'m asking.', end: 'You marry Vivian at sunset on the old Penang ferry. A thousand paper cranes hang from the roof. The ugly one hangs in the middle.' };
ENDINGS.romance.vivian = { t: 'Vivian', d: 'She takes the job in Penang. Every Friday she leaves a paper crane on your keyboard. Every Friday you try to fold one back. You\'re up to a pigeon.' };
ENDINGS.career.truce = { t: 'The Truce', d: 'Vincent told the truth on that stage, in front of his father. He lost the job and kept his name. You start as Team Lead on Monday. On your desk there\'s a parcel: an old umbrella and a note. "Thank you for letting me say it."' };
TEXTS.vivian = [
  { msgs: ['Question.', 'What do normal people do at 11 p.m.'], opts: [
    { t: 'Watch bad TV and eat biscuits in bed.', fx: { vivian: 7 }, reply: 'In BED? The crumbs. ...I\'m going to try it.' },
    { t: 'Sleep, Vivian.', fx: { vivian: 4, stress: -2 }, reply: 'Suspicious answer. But okay.' },
  ] },
  { msgs: ['I found an old photo.', 'Vincent, age 9, with a paper crane on his head.', 'He\'s laughing.'], opts: [
    { t: 'Keep it somewhere safe.', fx: { vivian: 8 }, reply: 'It\'s in my wallet. Next to your bat.' },
    { t: 'Send it to him.', fx: { vivian: 6, vin: -4 }, reply: '...I typed the message four times. Okay. Sent.' },
  ] },
];
TEXTS.kavi = [
  { msgs: ['BOSS', 'sorry', 'is it okay to call you boss', 'which printer is the angry one'], opts: [
    { t: 'The one on level 6. Never look it in the eye.', fx: { kavi: 7, stress: -3 }, reply: 'TOO LATE. IT KNOWS MY NAME' },
    { t: 'Just call me {name}.', fx: { kavi: 6 }, reply: 'ok boss' },
  ] },
  { msgs: ['my dad wants to know if you like fish', 'he has a lot of fish'], opts: [
    { t: 'I love fish. Tell him thank you.', fx: { kavi: 8 }, reply: 'he\'s crying. also you\'re getting nine kilos' },
    { t: 'Tell him his son is doing great.', fx: { kavi: 9 }, reply: '...i read it out loud and now we\'re both crying' },
  ] },
];
TEXTS_UNI.mum = [
  { msgs: ['Have you eaten', 'What did you eat', 'That is not food'], opts: [
    { t: 'I ate rice. With vegetables. I promise.', fx: { mum: 6 }, reply: 'Send photo of vegetables' },
    { t: 'I miss your cooking.', fx: { mum: 9, stress: -4 }, reply: 'I am at the bus station with 3 boxes of curry. Joking. Maybe not joking.' },
  ] },
  { msgs: ['How to make the picture move in the family group', 'Good Morning Flower one'], opts: [
    { t: 'Call her and explain. For forty minutes.', fx: { mum: 9, stress: 2 }, reply: 'GOOD MORNING. BLESSED DAY. (sent 14 times)' },
    { t: 'Please don\'t learn this, Ma.', fx: { mum: 4, stress: -3 }, reply: 'Too late. Your uncle is teaching me' },
  ] },
];
