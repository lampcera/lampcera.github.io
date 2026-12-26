// English and Simplified Chinese. The game is written in English; everything shown goes through tr().
import { NOTES, OPEN, CARDS, TIPS, ENDS, RADIO } from './story.js';
export const LANG = { v: 'en' }, missing = new Set();
const D = {
  // people and things
  'DR. WEN': '温医生', IAN: '伊恩', Sidearm: '手枪', 'Pump shotgun': '泵动霰弹枪', 'Submachine gun': '冲锋枪', 'Sister Bloom': '绽放护士', 'The Long Man': '长人', 'The Choir': '唱诗班',
  // goals
  'Get a gun from the guard post': '去警卫室拿枪', 'East end of the hall': '走廊东端', 'Answer the radio': '听对讲机', 'Get to the stairs': '前往楼梯', 'Just past the guard post': '过了警卫室就是', 'Take the stairs up': '走楼梯上楼', 'Find out what happened': '弄清楚发生了什么', 'The hall door from here opens now': '这里通往走廊的门已经能开了', 'Turn the power on': '恢复供电', 'Pump room, through the washroom and south hall': '水泵房，要穿过盥洗室和南走廊',
  'Get the shotgun from the ward office': '去病房办公室拿霰弹枪', 'Through the long ward. Go quietly in there.': '穿过长病房。里面动静小一点。', 'Nursery, south side of the hall': '育婴室，走廊南侧', "Get Sister Agnes's card": '拿到艾格尼丝护士长的门卡', "Take Sister Agnes's card": '拿起艾格尼丝护士长的门卡',
  'Find the lift': '寻找电梯', 'Find the lab door code': '找到实验室的门禁密码', 'Records room, south side of the hall': '档案室，走廊南侧', 'Get the lift fuse': '拿到电梯保险丝', 'Grafting lab. Door code 1130.': '移植实验室。门禁密码 1130。', 'Put the fuse in the lift panel': '把保险丝装进电梯配电箱', 'Lift hall, east end': '电梯厅，东端', 'Out of the lab, then east': '离开实验室，往东走', 'Hold on until the lift comes': '撑到电梯下来', 'Get past the Long Man and into the lift': '绕过长人，进入电梯', 'Get in the lift': '进入电梯',
  'Find the loading bay key': '找到装卸区钥匙', 'Dock office, north side of the hall': '码头办公室，走廊北侧', 'Take the loading bay key': '拿走装卸区钥匙', 'On the desk': '在桌上', 'Go to the loading bay': '前往装卸区', 'Start the shutter motor': '启动卷帘门电机', 'East wall, beside the shutter': '东墙，卷帘门旁边', 'Hold out until the shutter opens': '坚守到卷帘门打开', 'Put the Choir down': '击倒唱诗班', 'Shoot the heads. When the singing stops, move.': '打它们的头。歌声一停，马上躲开。', 'Go home, or go back and burn it': '回家，或者回去烧掉这里', 'The burn console is in the boiler room': '焚烧控制台在锅炉房',
  // things Ian says
  'My head. Why am I in a cell?': '我的头……我怎么会在牢房里？', "It isn't even locked.": '门居然没锁。', 'It was under the bath.': '它刚才躲在浴缸底下。', 'There was someone at the end of the hall. Something.': '走廊尽头有个人。不，有个东西。',
  // messages
  'No power to the lock.': '门锁没有电。', 'Barred from the other side.': '门从另一边闩上了。', 'Locked.': '锁着。', 'Card needed: ward sister.': '需要护士长的门卡。', 'Barred from inside. Try through the ward.': '门从里面闩上了，试试从病房绕过去。', 'Four-number keypad. The code must be written down somewhere.': '四位数密码锁。密码一定写在什么地方。', 'Rusted shut.': '锈死了。', 'Needs the loading bay key.': '需要装卸区钥匙。', Checkpoint: '已到存档点', 'No spare rounds.': '没有备用弹药。', 'Patched up.': '包扎好了。',
  'Medkit. Tap HEAL to use it.': '急救包。点“治疗”使用。', 'Medkit. Press H to use it.': '急救包。按 H 使用。', '+{n} flares. Tap FLARE to throw one.': '信号棒 +{n}。点“信号棒”投掷。', '+{n} flares. Press G to throw one.': '信号棒 +{n}。按 G 投掷。', '{g}. FIRE to shoot, AIM to aim.': '{g}。点“射击”开火，“瞄准”瞄准。', '{g}. Left click to fire, right click to aim, R to reload.': '{g}。左键开火，右键瞄准，R 换弹。', '+{n} pistol rounds': '手枪子弹 +{n}', '+{n} shells': '霰弹 +{n}', '+{n} SMG rounds': '冲锋枪子弹 +{n}', 'Medkit {n}': '急救包 {n}', 'Flare {n}': '信号棒 {n}',
  // use prompts
  'Take pistol rounds': '拿手枪子弹', 'Take shells': '拿霰弹', 'Take SMG rounds': '拿冲锋枪子弹', 'Take medkit': '拿急救包', 'Take flares': '拿信号棒', Read: '阅读', Locked: '锁着', Open: '开门', Close: '关门', 'Hold: ': '按住：', 'Throw the breaker': '合上电闸', 'Pick up the radio': '捡起对讲机', "Take Dass's sidearm": '拿走达斯的手枪', 'Take the shotgun': '拿起霰弹枪', 'Take the submachine gun': '拿起冲锋枪', 'Put the fuse in': '装上保险丝', 'Take the lift fuse': '拿走电梯保险丝', 'Go home': '回家', 'Turn both keys': '同时转动两把钥匙',
  // hud, menus
  PULSE: '脉搏', 'NO SIGNAL': '无信号', 'Four Floors\nDown': '地下四层', 'Four Floors Down': '地下四层', Continue: '继续游戏', 'New game': '新游戏', Settings: '设置', 'How to play': '操作说明', 'Put it back': '放回去', 'It kept you': '它把你留下了', 'Get up again': '再站起来', 'Turn your phone sideways to play.': '请把手机横过来玩。', 'Going down': '正在下楼', 'Could not load: ': '无法加载：', Graphics: '画质', Low: '低', Medium: '中', High: '高', Brightness: '亮度', 'Look speed': '视角速度', Volume: '音量', 'Jump scares': '惊吓音量', Back: '返回', Language: '语言', 'Guide marker': '路线标记', On: '开', Off: '关',
  'Left thumb': '左手拇指', 'move, push further to run': '移动，推远一点就是跑', 'Right side': '右半边屏幕', 'drag to look': '拖动转视角', 'steadier shots, tap again to stop': '射击更稳，再点一次取消', 'quiet steps': '脚步更轻', 'push something off you': '把扑上来的东西推开', 'light, and a sound somewhere else': '照明，也能把声音引到别处', 'where you are and where to go': '你在哪里，要去哪里', move: '移动', run: '奔跑', 'crouch, quiet steps': '蹲下，脚步更轻', 'use, hold for some things': '使用，有些要按住', fire: '开火', aim: '瞄准', reload: '换弹', shove: '推开', 'change gun': '换枪', torch: '手电筒', 'throw a flare': '扔信号棒', 'use a medkit': '使用急救包', 'map: where you are and where to go': '地图：你在哪里，要去哪里', pause: '暂停', 'Left click': '左键', 'Right click': '右键',
  "Get to the surface before six. Each floor has one way up and something in the way of it. Follow the yellow marker, or open the map. Aim for heads: one round puts the Dead down. The notes tell you how each thing hunts, and how it doesn't.": '六点之前回到地面。每层只有一条向上的路，路上总有东西挡着。跟着黄色标记走，或者打开地图。瞄准头部：活尸一枪就倒。笔记会告诉你每种怪物怎么猎杀，又有什么弱点。',
  Paused: '已暂停', Resume: '继续', 'Notes ({n})': '笔记（{n}）', 'Restart from checkpoint': '从存档点重来', 'Quit to menu': '返回主菜单', Notes: '笔记', 'Nothing yet.': '还没有。', 'How hard should it be?': '选择难度', Story: '剧情', Normal: '普通', Nightmare: '噩梦', 'Story: more rounds, softer hits. Normal: every round matters. Nightmare: they hit harder and faster.': '剧情：弹药更多，受伤更轻。普通：每颗子弹都重要。噩梦：它们打得更狠更快。', Start: '开始', 'Ending: Home': '结局：回家', 'Ending: Burn': '结局：焚毁', "Made for Jon's Games": "Jon's Games 出品", 'Things put down: {a}   Notes found: {b} of {c}': '击倒数量：{a}　找到笔记：{b} / {c}',
  // touch buttons
  FIRE: '射击', AIM: '瞄准', USE: '使用', RELOAD: '换弹', SHOVE: '推开', SWAP: '换枪', LIGHT: '手电', FLARE: '信号棒', HEAL: '治疗', CROUCH: '蹲下', MAP: '地图', II: 'II',
  // map
  You: '你', 'Go here': '去这里', 'Open door': '可以通过的门', 'Locked door': '锁着的门', 'Way to go': '该走的路线', Ammo: '弹药', Medkit: '急救包', 'M to close': '按 M 关闭', 'Tap to close': '点一下关闭', 'Map [M]': '地图 [M]', '{n} m': '{n} 米', 'No way there yet': '暂时过不去',
  'Cell 1': '1 号牢房', 'Cell 2': '2 号牢房', 'Cell 3': '3 号牢房', 'Cell 4': '4 号牢房', 'Cell 5': '5 号牢房', 'Cell 6': '6 号牢房', 'Main hall': '主走廊', 'Guard post': '警卫室', Washroom: '盥洗室', Observation: '观察室', 'South hall': '南走廊', 'Pump room': '水泵房', 'Stairs up': '上楼楼梯', 'Stairs down': '下楼楼梯', 'Long ward': '长病房', 'Ward office': '病房办公室', 'Linen room': '布草间', Nursery: '育婴室', 'Plaster room': '石膏室', 'Back corridor': '后走廊', Store: '储藏室', Mortuary: '太平间', 'Cold room': '冷藏室', 'Grafting lab': '移植实验室', Records: '档案室', 'Prep room': '准备室', 'Lift hall': '电梯厅', Annex: '附属间', Lift: '电梯', 'Dock office': '码头办公室', 'Boiler room': '锅炉房', 'Loading bay': '装卸区', Booth: '岗亭', 'Freight lift': '货梯',
  // signs on the walls
  'SUBLEVEL 4\nHOLDING': '地下四层\n收容区', 'UP TO\nSUBLEVEL 3': '通往\n地下三层', 'WARD OFFICE': '病房办公室', 'LONG WARD': '长病房', NURSERY: '育婴室', 'PLASTER ROOM': '石膏室', 'UP TO\nSUBLEVEL 2': '通往\n地下二层', GRAFTING: '移植室', MORTUARY: '太平间', RECORDS: '档案室', 'GOODS LIFT': '货物电梯', 'LOADING BAY': '装卸区', 'WAY OUT': '出口'
};
const N = {
  dass: ['达斯队长的值班记录', '22:40　艾格尼丝护士长要两名警卫去病房。她说病人们“起来了”。\n\n01:35　许伊恩在走廊里把 4 号病人从我身上拉开。那东西把他的手臂撕开，都看得见骨头。他一直说自己没事，只想回家。\n\n02:10　温医生亲自下来了。她让我把伊恩关进 3 号牢房，锁上门，不管听到什么都不准开。\n\n02:30　我照她说的把他关进去了。但我没有锁门。他是我朋友。\n\n伊恩，如果你看到这个，我的枪归你了。'],
  p04: ['4 号病人：颤抖者', '烧伤，面积 80%。3 月 3 日移植新皮肤。皮肤没有长上去，剩下的他自己撕掉了。\n\n移植之后一直抖个不停。他会定住一两秒，然后就到了别的地方。没有人见过他走过房间。\n\n护士备注：他停住的那一刻才扎得进针。打头。'],
  p09: ['9 号病人：半身人', '铁路事故。腰部以下保不住了。\n\n他一直害怕夜里的病房，所以睡在床底下，不睡床上。移植之后，他在每个房间都这样。现在我们什么东西底下都要检查。\n\n他扑过来之前会先直起身子。别等他扑。'],
  bed11: ['11 号床：聆听者', '手术后失明。每天傍晚他都坐起来，听走廊里女儿的脚步声。五月以后她就没再来过。\n\n他的眼睛已经完全长合了。他的耳朵一直在长。\n\n现在只要有声音他就会冲过去，很快，而发现是谁的时候他从来不高兴。蹲下，从他身边过去。如果他转向你，就在别处弄出声音。点着的信号棒就行。'],
  agnes: ['艾格尼丝护士长，写在撕破的病历上', '十一张小床，每一张我都守过。我学会了哭的时候不出声，免得吵醒他们。\n\n医生说移植能减轻悲伤。现在那已经不是悲伤了。它长了一张脸。我吸气的时候，能感觉到它在张嘴。\n\n如果你需要我的门卡，请不要从背后靠近我。'],
  plaster: ['石膏室告示', '全身打石膏的病人必须时刻有人看着。\n\n他们被告知必须一动不动，否则再也不能走路。所以只要有人看着，他们就不动。\n\n任何时候都要有两名员工在场。其中一人不要眨眼。\n\n（用力打，石膏会裂开。里面没剩多少东西。）'],
  staff: ['感染控制科，致全体夜班员工', '今晚凡是被咬、被抓或沾到血的人，都要到收容区报到。护工也算，医生也算。\n\n不用动手术也会感染，咬一口就够了。心跳会停几分钟，然后他们站起来，回去上班。还是那条走廊，还是那几圈巡查，只是不再认识你了。\n\n倒在地上的不一定真的死了。只能打头。打中腿，他们就用手爬过来。\n\n警犬星期天翻了医疗废料。狗舍现在是空的。'],
  graft: ['温医生，档案：移植体的作用', '挖地基的时候，它就长在旧矿井里。把它放进垂死的身体，那具身体就不会停下来。\n\n它不治病。它只是“留住”。它找到那个人最后想要的东西，然后把他们长成那个样子。想走路的，就在走。在听的，就一直听。\n\n它们攻击人不是因为恨。它想让自己所有的部分聚在一起，仅此而已。\n\n实验室门禁密码：1130。'],
  p15: ['15 号病人：折腰人', '舞者。从舞台上摔下来，脊椎断了三处。她只问过一个问题：什么时候能走路。\n\n她能走了。她在天花板上走。星期二她从太平间的抽屉里出来了，我们到现在都没找到她睡在哪里。\n\n抬头看。'],
  hands: ['移植实验室，工作台便条', '为了配型，我们先取的是手。四十一双。\n\n它们还是想抓住点什么。\n\n一只手不算什么。别让它们把你围住。'],
  long: ['附属间值班表：长人', '夜班门房，干了 26 年。每晚回家之前，他都要检查每一个房间，连够不着的也要看。\n\n现在他够得着了。\n\n他很慢，但他不会停。如果电梯上来了，而你没有叫过它，那就是他。'],
  choir: ['锅炉房，贴在控制台上', '焚烧炉：同时转动两把钥匙。四层楼全部烧毁，所有的门都会锁死。不会有第二次警告。\n\n医院唱诗班下来给害怕的病人唱歌。一共六个人。他们不肯走，所以我们把他们关在了货梯里。\n\n他们还在唱。歌声一停，就快躲开。'],
  p19: ['19 号病人', '姓名：许伊恩，夜班警卫。\n死亡时间：02:10。\n\n左臂有伤口，接触过移植体。02:10、02:15、02:30 均无脉搏。02:41，对象坐了起来，问自己几点下班。\n\n外形没有变化，完全没有。我想这和他想要的东西有关。他只想回家，所以它就造出了这个：一个能走出去的东西。\n\n我不能让他到达地面。但我非常想看看他能不能做到。']
};
const R = {
  first: ['喂？有人接了，谢天谢地。我是温医生，在地面控制室。', '出什么事了？谁把我关进牢房的？', '发生了泄漏。大楼自动封闭了，楼梯门只能从你那边打开。', '六点整焚烧炉会启动，四层楼都会烧掉。你必须在那之前上来。', '走廊东端有个警卫室。先去拿把枪。'],
  gun: ['达斯。不，不要。', '拿上他的手枪。楼梯就在警卫室过去一点。'], dead: ['那些是员工。是白班的人。', '以前是。别让他们围住你。每个头上打一枪。'], ward: ['地上那些人都站起来了。', '那就别说话了，快跑。'],
  kill1: ['他手上还戴着腕带。那是个病人。', '现在不是了。别让它们抓住你。'], nopower: ['楼梯门没反应。没电。', '电闸在水泵房，但它通走廊的门从里面闩上了。绕过去，从盥洗室走。'], power: ['好了，楼梯门有电了。快走。'], dassgone: ['达斯刚才明明坐在那里。'],
  b3: ['地下三层，病房区。下一道楼梯门需要护士长的门卡。', '艾格尼丝护士长一直没离开她这一层。去育婴室看看。', '病房办公室里有个枪柜，只能穿过长病房进去。在里面动静小一点。'], shotgun: ['应急小队只走到了这里。'], agnes: ['护士长？艾格尼丝护士长？我需要你的门卡。'], card: ['拿到门卡了。', '很好，那就上来吧。别停下来看东西。'], cast: ['那个刚才不是朝着这边的。', '是石膏病人。没人看着的时候它们会动。所以盯住它们。'],
  b2: ['实验区。你上面的楼梯已经塌了，坐东端的货物电梯。', '电梯的保险丝在移植实验室。实验室的门有密码。我……不记得了。去档案室找找。'], code: ['1130。原来你早就知道这是什么东西。', '我现在才知道。请快一点。'], fuse: ['拿到保险丝了。灯怎么……', '有东西把你那层的电全吸走了。快跑。'], lift: ['电梯动了。撑住，它正在下去接你。', '奇怪。显示轿厢里有重量。'],
  b1: ['你就在我下面一层。穿过双开门就是装卸区。', '钥匙在码头办公室。只拿钥匙，别的都别碰。那里没什么值得看的。'], p19: ['死亡时间。', '没有脉搏。仪器从来就没坏，对吧？', '你不该看到那个。', '你是唯一一个没有被它改变的人，伊恩。上来，让我看看你。'], motor: ['卷帘门在升了，但电机很慢，声音又大。它们全都会听到。', '挡住它们。'], choirin: ['货梯里有东西。那是……歌声？'], end: ['伊恩，离开那扇门。我不能让你出去。你知道我不能。', '焚烧控制台还在锅炉房。或者，我就回家。']
};
const O = [['哈尔西恩医疗中心', '一家私立医院，专收医学已经放弃的人。'], ['', '病房建在地下，一共四层。'], ['', '你是许伊恩，夜班警卫。\n你五个小时前就该下班了。']], C = { b4: ['地下四层', '收容区'], b3: ['地下三层', '病房区'], b2: ['地下二层', '实验室与太平间'], b1: ['地下一层', '装卸区'] };
const TP = { shiver: '颤抖者跳跃前会定住一瞬间。趁它不动，打头。', halfman: '半身人扑过来之前会直起身子。那时候打它，或者闪开。', listener: '聆听者看不见。蹲下走，扔信号棒把它引开。', backbend: '折腰人会从天花板上爬过来。听到骨头咔咔响就抬头看。', bloom: '绽放护士胸口里那张脸才是弱点。', cast: '石膏人只在你没看着的时候才动。盯住它们，慢慢后退。', longman: '长人很慢。保持距离，一直走。', fingers: '断手单个很弱。霰弹枪能一次清掉，按 V 也行。', choir: '打它们的头。歌声一停，马上躲开。', dead: '活尸头上一枪就倒。打腿的话它们会爬过来。别让它们围住你。', hound: '猎犬扑之前会先压低身子。那时候开枪，或者按 V 推开。' };
const EN = { out: ['雨停了。下山的路还是老样子。', '六点整，焚烧炉点燃了四层空楼。', '门口的摄像头拍到，05:58 一名夜班警卫正走路回家。\n他朝镜头挥了挥手。', '你想回家。\n它总会给你想要的东西。'], burn: ['两把钥匙都转动了。哈尔西恩的每一扇门都锁上了，包括你这一扇。', '楼上，温医生还在叫你回答对讲机。', '六点整，周围亮了起来，然后暖了起来。\n你都快忘了温暖是什么感觉。', '什么都没有逃出去。'] };
for (const k in NOTES) if (N[k]) { D[NOTES[k].t] = N[k][0]; D[NOTES[k].b] = N[k][1]; }
for (const k in RADIO) RADIO[k].forEach((l, i) => { if (R[k] && R[k][i]) D[l[1]] = R[k][i]; });
OPEN.forEach((l, i) => { D[l[0]] = O[i][0]; D[l[1]] = O[i][1]; }); for (const k in CARDS) CARDS[k].slice(0, 2).forEach((l, i) => { D[l] = C[k][i]; }); for (const k in TIPS) D[TIPS[k]] = TP[k]; for (const k in ENDS) ENDS[k].forEach((l, i) => { D[l[1]] = EN[k][i]; });
export function tr(s, v) { if (s == null || s === '') return s; let z = s; if (LANG.v === 'zh') { z = D[s]; if (z == null) { if (!/[\u4e00-\u9fff]/.test(s)) missing.add(s); z = s; } } if (v) for (const k in v) z = z.replace('{' + k + '}', v[k]); return z; }
export const has = s => s === '' || D[s] != null;
const redraw = new Set(); export const onLang = f => { redraw.add(f); return () => redraw.delete(f); };
export function setLang(v) { LANG.v = v; document.documentElement.lang = v === 'zh' ? 'zh-Hans' : 'en'; document.body.classList.toggle('zh', v === 'zh'); document.querySelectorAll('[data-t]').forEach(e => { e.textContent = tr(e.dataset.t); }); redraw.forEach(f => f()); }
