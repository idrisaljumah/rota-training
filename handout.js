/* One page per role, built from the same steps as the on-screen tour. */
(function () {
  let lang = 'ar';
  let role = 'all';
  const nav = document.querySelector('nav');
  const main = document.querySelector('main');
  const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text || '' });
  const button = (label, onclick) => {
    const b = make('button', label);
    b.type = 'button';
    b.onclick = onclick;
    return b;
  };
  function draw() {
    const ar = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    nav.replaceChildren(
      button(ar ? 'English' : 'العربية', () => ((lang = ar ? 'en' : 'ar'), draw())),
      button(ar ? 'الكل' : 'All', () => ((role = 'all'), draw())),
      ...Object.entries(TOUR.roles).map(([k, v]) => button(v[lang], () => ((role = k), draw()))),
      button(ar ? '🖨️ طباعة' : '🖨️ Print', () => print())
    );
    main.replaceChildren(
      ...Object.entries(TOUR.roles)
        .filter(([k]) => role === 'all' || role === k)
        .map(([k, v]) => {
          const page = make('section');
          page.append(make('h1', `${ar ? 'جدول المناوبات الذكي' : 'Smart Duty Rota'} — ${v[lang]}`));
          for (const c of TOUR.chapters.filter((x) => x.role === k)) {
            const list = make('ol');
            for (const st of c.steps) {
              const li = make('li');
              li.append(make('b', `${st.title[lang]}: `), st.body[lang]);
              list.append(li);
            }
            page.append(make('h2', c.title[lang]), list);
          }
          return page;
        })
    );
  }
  draw();
})();
