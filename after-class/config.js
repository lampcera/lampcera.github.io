// ===== TUNING: every number that shapes the balance =====
const CONFIG = {
  animeFps:      { value: 15,  min: 8, max: 60,   step: 1,  note: 'drawings per second for the characters; real anime uses 8 to 12' },
  textSpeed:     { value: 55,  min: 10, max: 200, step: 5,  note: 'letters per second' },
  timerScale:    { value: 1.0, min: 0.5, max: 3,  step: 0.1, note: 'multiplies every timed choice' },
  startAffection:{ value: 10,  min: 0, max: 50,   step: 1 },
  startRep:      { value: 30,  min: 0, max: 100,  step: 1 },
  startBoss:     { value: 30,  min: 0, max: 100,  step: 1 },
  startStress:   { value: 15,  min: 0, max: 80,   step: 1 },
  stressMax:     { value: 100, min: 50, max: 200, step: 5, note: 'burnout at this stress' },
  teamLeadScore: { value: 140, min: 60, max: 200, step: 5, note: 'reputation + boss trust needed for Team Lead' },
  winCred:       { value: 70,  min: 30, max: 95,  step: 1, note: 'room credibility needed to win the dinner showdown' },
  loveMin:       { value: 55,  min: 20, max: 90,  step: 1, note: 'affection needed for a confession scene' },
  flirtMin:      { value: 40,  min: 10, max: 90,  step: 1, note: 'affection for a flirt to count as two-timing' },
  chapterRest:   { value: 12,  min: 0, max: 40,   step: 1, note: 'stress that fades between chapters' },
  otRep:         { value: 6,   min: 0, max: 20,   step: 1 },
  otBoss:        { value: 4,   min: 0, max: 20,   step: 1 },
  otStress:      { value: 14,  min: 0, max: 40,   step: 1 },
  jogStress:     { value: -18, min: -40, max: 0,  step: 1 },
  studyRep:      { value: 4,   min: 0, max: 20,   step: 1 },
  studyStress:   { value: 5,   min: 0, max: 20,   step: 1 },
  supperRos:     { value: 8,   min: 0, max: 20,   step: 1 },
  supperStress:  { value: -6,  min: -20, max: 0,  step: 1 },
};
const tune = new Proxy({}, { get: (_, k) => CONFIG[k].value });

