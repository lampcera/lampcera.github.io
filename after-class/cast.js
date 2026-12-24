// ===== CAST: names, colours and portraits =====
const CASTINFO = {
  aisyah: ['Aisyah', '#c23a55'], meiling: ['Mei Ling', '#2f9c95'], arjun: ['Arjun', '#d98b2b'], daniel: ['Daniel', '#3b78c4'], vincent: ['Vincent', '#6e5a9e'], kenneth: ['Mr. Kenneth', '#7b8a3a'], ros: ['Kak Ros', '#d4569a'],
  siti: ['Siti', '#3a7bd5'], kevin: ['Kevin', '#e0802a'], priya: ['Priya', '#c0398a'], seng: ['Uncle Ah Seng', '#b8911f'], rahim: ['Encik Rahim', '#2f6b4a'], melissa: ['Melissa', '#c0303a'], sharifah: ['Datin Sharifah', '#a8873a'],
  hana: ['Hana', '#e8743a'], marcus: ['Marcus', '#5b8a4a'], ryan: ['Ryan', '#7a4be0'], nurin: ['Nurin', '#8a2a50'], rachel: ['Rachel', '#2f6a5a'],
  vivian: ['Vivian', '#5a6ac0'], datoong: ['Dato\' Ong', '#6a3a4a'], mum: ['Mum', '#d0693a'], puanlim: ['Puan Lim', '#6f8a4a'], farah: ['Farah', '#3a9ccc'], kavi: ['Kavi', '#c9921a'],
};
const ART = {
  C: Object.fromEntries(Object.entries(CASTINFO).map(([k, [name, color]]) => [k, { name, color }])),
  portrait: id => `<img src="${window.OFFLINE ? window.OFFLINE['faces/' + id + '.webp'] : 'faces/' + id + '.webp'}" alt="" loading="lazy">`,
};
