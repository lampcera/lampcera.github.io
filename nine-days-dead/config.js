// Every number worth tuning. value = what the game uses; min, max and step are sensible limits for changing it.
const T = (value, min, max, step) => ({ value, min, max, step });
window.CONFIG = {
  walkSpeed: T(2.7, 1.5, 4, .05), runSpeed: T(4.6, 3, 6.5, .05), crouchSpeed: T(1.3, .6, 2, .05), mouseSpeed: T(1, .2, 3, .05), stamina: T(9, 3, 20, .5),
  health: T(100, 50, 200, 5), medkit: T(60, 10, 100, 5), hurtEasy: T(.5, .2, 1, .05), hurtNormal: T(.85, .4, 2, .05), hurtHard: T(1.35, .8, 3, .05),
  gunDamage: T(1, .4, 3, .05), recoil: T(1, 0, 2, .05), fireDamage: T(46, 5, 200, 1), ammoDrop: T(.13, 0, .6, .01), ammoEasy: T(1.5, 1, 3, .1), ammoHard: T(.75, .3, 1, .05),
  hordeSize: T(1, .3, 3, .1), hordeMax: T(40, 8, 60, 1), zombieSpeed: T(1, .5, 1.6, .05), zombieDamage: T(6.5, 1, 20, .5), zombieSight: T(1, .4, 2, .05), bodiesLeft: T(22, 3, 36, 1), quietMin: T(38, 10, 120, 1), quietMax: T(66, 15, 180, 1),
  hostHealth: T(1, .3, 3, .05), miaDmg: T(17, 0, 60, 1), miaDamage: T(1, 0, 3, .05), miaBleed: T(40, 10, 120, 1), miaHeal: T(45, 10, 200, 5), holdSeconds: T(150, 45, 300, 5), labSeconds: T(60, 20, 120, 5),
  oneShotHead: T(1, 0, 1, 1), zombieRecoil: T(1, 0, 2.5, .05), blood: T(1, 0, 2, .1), hitSound: T(1, 0, 2, .05),
  coopHorde: T(.4, 0, 1.5, .05), coopHost: T(.6, 0, 2, .05), coopBack: T(25, 5, 90, 5),
  torch: T(80, 8, 160, 1), exposure: T(1.3, .5, 2, .05)
};
window.tune = new Proxy({}, { get: (_, k) => window.CONFIG[k].value });
