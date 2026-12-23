/* Your level: say what you can do today; real footage of that stage plays, with the path ahead and the safety steps of each lesson. */
window.FEATURE = (() => {
 const L = [
  { id: 'begin', v: 'brush', n: ['Never ridden', 'لم أركب من قبل'], g: ['You will brush him, lead him, then sit up while the coach holds the rope.', 'ستنظفه وتقوده، ثم تجلس عليه بينما يمسك المدرب بالحبل.'], w: ['1–2 lessons', '1–2 حصة'] },
  { id: 'begin', v: 'train', n: ['I can walk', 'أستطيع المشي'], g: ['Steering, stopping, and the first few steps of trot.', 'التوجيه والتوقف وأولى خطوات الخبب.'], w: ['4–8 lessons', '4–8 حصص'] },
  { id: 'begin', v: 'paddock', n: ['I can trot', 'أستطيع الخبب'], g: ['Rhythm, balance, circles. You stop thinking about your feet.', 'إيقاع وتوازن ودوائر، وتنسى التفكير في قدميك.'], w: ['8–15 lessons', '8–15 حصة'] },
  { id: 'jump', v: 'canter', n: ['I can canter', 'أستطيع الكانتر'], g: ['Both leads, transitions, and poles on the ground.', 'اليدان والانتقالات والعوارض الأرضية.'], w: ['When ready', 'عند الجاهزية'] },
  { id: 'jump', v: 'jump', n: ['I jump', 'أقفز'], g: ['Lines, turns and small courses, with a coach on the ground.', 'خطوط ولفات ومسارات صغيرة مع مدرب على الأرض.'], w: ['Ongoing', 'مستمر'] }
 ];
 const S = [['Helmet fitted', 'ضبط الخوذة'], ['Girth checked twice', 'فحص الحزام مرتين'], ['Arena closed, no loose animals', 'الساحة مغلقة وخالية من الحيوانات'], ['Coach beside the rider', 'المدرب بجانب الفارس']];
 return KIT.feat({
  st: { l: '0', who: 'me', age: 12 },
  head: [['Your level', 'مستواك'], ['What can you do <em>today?</em>', 'ماذا تستطيع <em>اليوم؟</em>'], ['Pick a step on the path. You will see it, and we will book you exactly there.', 'اختر خطوة على المسار لتشاهدها، ونحجز لك عندها تمامًا.']],
  html: k => `<div class="se-p" role="group">${L.map((x, i) => `<button type="button" data-k="l" data-v="${i}" class="${k.st.l == i ? 'on' : ''}"><i>${i + 1}</i><span>${k.tx(x.n)}</span></button>`).join('')}</div>
   <div class="k-g"><div class="se-v k-st"><video id="seV" muted loop playsinline preload="none"></video><p class="k-cap"><b id="seG"></b><span id="seW"></span></p></div><div class="k-card">${k.lab(['Before every lesson', 'قبل كل حصة'])}<ul class="se-s">${S.map(s => `<li>${k.tx(s)}</li>`).join('')}</ul>${k.lab(['Who is riding?', 'من سيركب؟'])}${k.seg('who', [['me', ['Me', 'أنا']], ['kid', ['My child', 'طفلي']]])}<div id="seK" hidden><label><span>${k.tx(['Child\'s name', 'اسم الطفل'])}</span><input id="seN"></label><div class="k-row" style="margin-top:12px"><span>${k.tx(['Age', 'العمر'])}</span>${k.num('age', 5, 17)}</div></div>${k.form({ def: 2, times: ['16:00', '17:00', '18:00', '19:00', '20:00'], btn: ['Book this lesson', 'احجز هذه الحصة'] })}</div></div>`,
  draw: k => { const x = L[+k.st.l], v = k.$('#seV'); if (v.dataset.n !== x.v) { v.dataset.n = x.v; v.poster = `media/v/${x.v}.jpg`; v.src = `media/v/${x.v}.mp4`; v.play().catch(() => {}); } k.$('#seG').textContent = k.tx(x.g); k.$('#seW').textContent = k.tx(x.w); k.$('#seK').hidden = k.st.who !== 'kid'; k.$('.se-p').style.setProperty('--p', k.st.l / 4); },
  rec: k => ({ services: [k.st.who === 'kid' ? 'kids' : L[+k.st.l].id], level: k.st.l, rider: k.st.who === 'kid' ? k.$('#seN').value.trim() : k.$('#kN').value.trim(), age: k.st.who === 'kid' ? k.st.age : '' }),
  msg: k => k.tx([`Lesson for ${k.st.who === 'kid' ? 'my child (' + k.st.age + ')' : 'me'}. Level: ${L[+k.st.l].n[0]}`, `حصة ${k.st.who === 'kid' ? 'لطفلي (' + k.st.age + ' سنوات)' : 'لي'}. المستوى: ${L[+k.st.l].n[1]}`])
 });
})();
