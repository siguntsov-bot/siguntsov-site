(() => {
  const legacy = document.getElementById('legacy-routes');
  if (legacy && location.hash.startsWith('#page-')) {
    const route = JSON.parse(legacy.textContent)[location.hash.slice(6)];
    if (route) { location.replace(route); return; }
  }
  const input = document.getElementById('archive-query');
  if (!input) return;

  const rows = [...document.querySelectorAll('.table-row')];
  const count = document.getElementById('archive-count');
  const empty = document.getElementById('archive-empty');
  const roleSelect = document.getElementById('archive-role');
  const yearSelect = document.getElementById('archive-year');
  const placeSelect = document.getElementById('archive-place');
  const reset = document.getElementById('archive-reset');
  const language = document.documentElement.lang;
  const normalise = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase();
  const terms = {
    curator: /(curator|commissaire|куратор\w*|співкуратор\w*)/i,
    artist: /(artist|artiste|художник\w*|художниц\w*)/i,
    direction: /(art direction|art director|direction artistique|артдирекц\w*|артдиректор\w*)/i
  };
  const roleNames = language === 'uk'
    ? { curator: 'Куратор', artist: 'Художник', direction: 'Артдирекція' }
    : language === 'fr'
      ? { curator: 'Commissariat', artist: 'Artiste', direction: 'Direction artistique' }
      : { curator: 'Curator', artist: 'Artist', direction: 'Art direction' };
  const placeNames = {
    kyiv: ['Kyiv', 'Київ', 'Kyiv'],
    odesa: ['Odesa', 'Одеса', 'Odesa'],
    paris: ['Paris', 'Париж', 'Paris'],
    newyork: ['New York', 'Нью-Йорк', 'New York'],
    vilnius: ['Vilnius', 'Вільнюс', 'Vilnius'],
    rome: ['Rome', 'Рим', 'Rome'],
    venice: ['Venice', 'Венеція', 'Venise'],
    neustadt: ['Neustadt', 'Нойштадт', 'Neustadt'],
    switzerland: ['Switzerland', 'Швейцарія', 'Suisse'],
    france: ['France', 'Франція', 'France'],
    montenegro: ['Montenegro', 'Чорногорія', 'Monténégro'],
    ukraine: ['Ukraine', 'Україна', 'Ukraine']
  };
  const placeKeys = Object.keys(placeNames);
  const getPlace = row => {
    const parts = row.children[1].textContent.split('·').map(part => normalise(part.trim()));
    const tail = parts[parts.length - 1] || '';
    return placeKeys.find(key => placeNames[key].some(name => normalise(name) === tail)) || 'other';
  };
  const rolesFor = row => {
    const source = row.dataset.search || '';
    return Object.keys(terms).filter(key => terms[key].test(source));
  };
  const addOption = (select, value, label) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    select.append(option);
  };

  const roleNamesPresent = new Set(rows.flatMap(rolesFor));
  Object.keys(roleNames).filter(key => roleNamesPresent.has(key)).forEach(key => addOption(roleSelect, key, roleNames[key]));
  const years = new Set();
  rows.forEach(row => (row.children[2].textContent.match(/\d{4}/g) || []).forEach(year => years.add(year)));
  [...years].sort((a, b) => Number(b) - Number(a)).forEach(year => addOption(yearSelect, year, year));
  const places = new Set(rows.map(getPlace));
  placeKeys.filter(key => places.has(key)).forEach(key => addOption(placeSelect, key, placeNames[key][language === 'uk' ? 1 : language === 'fr' ? 2 : 0]));
  if (places.has('other')) addOption(placeSelect, 'other', language === 'uk' ? 'Інше / без місця' : language === 'fr' ? 'Autre / sans lieu' : 'Other / no place');

  const initial = new URLSearchParams(location.search);
  if (initial.has('q')) input.value = initial.get('q');
  [roleSelect, yearSelect, placeSelect].forEach(select => {
    const value = initial.get(select.id.replace('archive-', ''));
    if (value && [...select.options].some(option => option.value === value)) select.value = value;
  });
  const countLabel = visible => {
    const plural = new Intl.PluralRules(language).select(visible);
    const word = language === 'uk'
      ? ({ one: 'проєкт', few: 'проєкти', many: 'проєктів', other: 'проєкту' }[plural])
      : language === 'fr' ? (visible === 1 ? 'projet' : 'projets') : (visible === 1 ? 'project' : 'projects');
    return `${visible} ${word}`;
  };
  const updateAddress = () => {
    const address = new URL(location.href);
    const values = { q: input.value.trim(), role: roleSelect.value, year: yearSelect.value, place: placeSelect.value };
    Object.entries(values).forEach(([key, value]) => value ? address.searchParams.set(key, value) : address.searchParams.delete(key));
    history.replaceState(null, '', address.pathname + address.search + address.hash);
  };
  const filter = () => {
    const query = normalise(input.value).trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    rows.forEach(row => {
      const yearMatches = !yearSelect.value || (row.children[2].textContent.match(/\d{4}/g) || []).includes(yearSelect.value);
      const show = query.every(term => normalise(row.dataset.search).includes(term))
        && (!roleSelect.value || rolesFor(row).includes(roleSelect.value))
        && yearMatches
        && (!placeSelect.value || getPlace(row) === placeSelect.value);
      row.hidden = !show;
      if (show) visible++;
    });
    count.textContent = countLabel(visible);
    empty.hidden = visible !== 0;
    reset.hidden = !(input.value || roleSelect.value || yearSelect.value || placeSelect.value);
    updateAddress();
    dispatchEvent(new Event('portfolio:querychange'));
  };
  [input, roleSelect, yearSelect, placeSelect].forEach(control => control.addEventListener(control === input ? 'input' : 'change', filter));
  reset.addEventListener('click', () => {
    input.value = '';
    roleSelect.value = '';
    yearSelect.value = '';
    placeSelect.value = '';
    filter();
    input.focus();
  });
  filter();
})();
