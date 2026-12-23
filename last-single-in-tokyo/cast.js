// Who's who. Ages are during the main story.
const CASTINFO = {
  kaede: { name: 'Kaede', color: '#6f8f3a', age: 21, job: 'Plays violin. Very, very shy. Very scary by text.' },
  safiya: { name: 'Safiya', color: '#e2604a', age: 22, job: 'Builds robots. From Malaysia. Hates losing.' },
  imani: { name: 'Imani', color: '#c9762b', age: 25, job: 'Tattoo artist from London. Brave, and always teasing you.' },
  natsumi: { name: 'Natsumi', color: '#d99a00', age: 22, job: 'Dancer. Deaf. Notices everything. Loves pranks.', signs: true },
  tetsu: { name: 'Tetsu', color: '#7a45b8', age: 20, job: 'Your best friend. Sells fried noodles. Cries easily.' },
  reiji: { name: 'Reiji', color: '#8c2340', age: 20, job: 'Rich, clever, handsome. And very lonely.' },
  romeo: { name: 'Romeo', color: '#d1306f', age: 38, job: 'Owner of Club Diamond. Rejected by 1,204 women.' },
  riku: { name: 'Riku', color: '#1f8f5a', age: 11, job: 'The loud boy. Knows all the gossip.' },
  kota: { name: 'Kota', color: '#4a6fa5', age: 11, job: 'The quiet boy with the tablet. Counts everything.' },
  genzo: { name: 'Grandpa Genzo', color: '#3d5a80', age: 82, job: 'You rent his room. Always sweeping. Always sleeping.' },
  daigo: { name: 'Boss Daigo', color: '#c0392b', age: 46, job: 'Owns the bathhouse. Used to be a sumo wrestler. Soft heart.' },
  kuroda: { name: 'Ms. Kuroda', color: '#444a5e', age: 45, job: 'Comic editor. Everybody is scared of her red pen.' },
};
// The girl life has four guys instead. Same ids, so stats and saves work the same way
const pick4 = o => ['kaede', 'safiya', 'imani', 'natsumi'].reduce((r, k) => (r[k] = { ...o[k] }, r), {}), CAST_M = pick4(CASTINFO);
const CAST_F = {
  kaede: { name: 'Kaito', color: '#5f7a2e', age: 21, job: 'Plays violin. Very, very shy. Very scary by text.' },
  safiya: { name: 'Adam', color: '#d9582f', age: 22, job: 'Builds robots. From Malaysia. Hates losing.' },
  imani: { name: 'Malik', color: '#b07a12', age: 25, job: 'Tattoo artist from London. Brave, and always teasing you.' },
  natsumi: { name: 'Haru', color: '#c98a00', age: 22, job: 'Dancer. Deaf. Notices everything. Loves pranks.', signs: true },
};
