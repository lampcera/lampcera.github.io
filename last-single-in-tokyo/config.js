// Every tuning value lives here: value, min, max, step.
const CONFIG = {
  animeFps:    { value: 15,  min: 8, max: 60,   step: 1,   note: 'drawings per second for the characters; the camera stays smooth. Real anime uses 8 to 12' },
  textSpeed:   { value: 60,  min: 10, max: 200, step: 5,   note: 'letters per second' },
  timerScale:  { value: 1.1, min: 0.5, max: 3,  step: 0.1, note: 'multiplies every timed choice' },
  startLove:   { value: 5,   min: 0, max: 50,   step: 1,   note: 'affection everyone starts with' },
  startDig:    { value: 40,  min: 20, max: 100, step: 5,   note: 'dignity at the start; 0 is game over' },
  startPath:   { value: 12,  min: 0, max: 60,   step: 1,   note: 'progress in your chosen life' },
  startStreet: { value: 5,   min: 0, max: 60,   step: 1,   note: 'goodwill on Hidamari Street' },
  loveMin:     { value: 50,  min: 20, max: 90,  step: 1,   note: 'affection needed on Christmas Eve' },
  pathWin:     { value: 60,  min: 20, max: 100, step: 1,   note: 'path progress for the big career ending' },
  winCrowd:    { value: 75,  min: 40, max: 95,  step: 1,   note: 'crowd needed to win the vote' },
  digRest:     { value: 3,   min: 0, max: 40,   step: 1,   note: 'dignity that comes back between chapters' },
  coinStart:   { value: 3,   min: 0, max: 50,   step: 1,   note: 'lucky 5-yen coins at the start' },
  coinChapter: { value: 1,   min: 0, max: 20,   step: 1,   note: 'coins for finishing a chapter' },
};
const tune = new Proxy({}, { get: (_, k) => CONFIG[k].value });
