// Every number worth tuning. value = what the game uses; min, max and step are sensible limits for changing it.
const T = (value, min, max, step) => ({ value, min, max, step });
window.CONFIG = {
  walkSpeed: T(2.35, 1.5, 4, .05), runSpeed: T(4.1, 3, 6, .05), crouchSpeed: T(1.15, .6, 2, .05), mouseSpeed: T(1, .2, 3, .05), stamina: T(7, 3, 20, .5),
  health: T(100, 50, 200, 5), medkit: T(45, 10, 100, 5), hurtEasy: T(.55, .2, 1, .05), hurtNormal: T(.9, .4, 2, .05), hurtHard: T(1.35, .8, 3, .05), monsterHealthEasy: T(.75, .3, 1, .05), monsterHealthHard: T(1.25, 1, 2, .05), ammoEasy: T(1.5, 1, 3, .1), ammoHard: T(.75, .3, 1, .05),
  torch: T(88, 8, 160, 1), exposure: T(1.28, .5, 2, .05), scareVolume: T(1, 0, 1.5, .05), holdSeconds: T(70, 30, 150, 5), quietMin: T(26, 8, 90, 1), quietMax: T(55, 15, 140, 1),
  hordeSize: T(1, .3, 2, .1), hordeMax: T(13, 4, 24, 1), bodiesLeft: T(12, 3, 30, 1)
};
window.tune = new Proxy({}, { get: (_, k) => window.CONFIG[k].value });
