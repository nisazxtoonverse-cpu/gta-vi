const media = {
  hero: '/manus-storage/public/async-images/1ml4DLTgBcss69luSrcUXx/image-1.webp',
  map: '/manus-storage/public/async-images/1ml4DLTgBcss69luSrcUXx/image-2.webp',
  drive: '/manus-storage/public/async-images/1ml4DLTgBcss69luSrcUXx/image-3.webp'
};

const characters = [
  {
    id: 'lucia', name: 'Lucia Caminos', label: 'PROTAGONIST / CONFIRMED', color: '#f05a9d',
    art: `linear-gradient(120deg, rgba(240,90,157,.28), rgba(8,10,20,.15)), url('${media.hero}')`,
    intro: 'Lucia is one half of GTA VI’s central duo and the first protagonist officially revealed by Rockstar.',
    bio: 'Rockstar’s official material places Lucia and Jason in a criminal story that stretches across Leonida. Trailer 2 shows Lucia reuniting with Jason after leaving prison, but her full history and motivations remain for the game to reveal.',
    relation: 'Jason Duval — partner in a high-risk story',
    tags: ['Vice City', 'Leonida', 'Confirmed']
  },
  {
    id: 'jason', name: 'Jason Duval', label: 'PROTAGONIST / CONFIRMED', color: '#79dcdf',
    art: `linear-gradient(120deg, rgba(121,220,223,.24), rgba(8,10,20,.1)), url('${media.drive}')`,
    intro: 'Jason is Lucia’s partner and the second protagonist identified in Rockstar’s official story description.',
    bio: 'The official GTA VI site describes Jason and Lucia as relying on each other after an easy score goes wrong. Trailer 2 also identifies Jason by name and places him in Vice City and beyond.',
    relation: 'Lucia Caminos — partner in a criminal story',
    tags: ['Vice City', 'Leonida', 'Confirmed']
  }
];

const locations = [
  { id: 'vice-city', name: 'Vice City', category: 'Cities', environment: 'Urban / Coastal', blurb: 'The neon heart of Leonida and the city at the center of the official GTA VI story.', detail: 'Rockstar’s official site describes Vice City as the sunniest place in America with a darker side. This card keeps the description editorial and avoids claiming an unofficial map is complete.', art: `linear-gradient(130deg, rgba(240,90,157,.25), rgba(10,12,25,.1)), url('${media.hero}')`, tags: ['Urban', 'Coastal'] },
  { id: 'leonida-keys', name: 'Leonida Keys', category: 'Beaches', environment: 'Coastal / Tourist', blurb: 'A chain of islands included in the site’s fan-made regional index.', detail: 'The Keys are presented here as a location signal from the brief, not as a full official geography claim. Expect water, roads and resort-life energy in the editorial read.', art: 'linear-gradient(135deg, #e9a66f 0%, #f05a9d 42%, #122b40 100%)', tags: ['Coastal', 'Tourist'] },
  { id: 'port-gellhorn', name: 'Port Gellhorn', category: 'Cities', environment: 'Industrial / Coastal', blurb: 'A working waterfront name in the wider Leonida conversation.', detail: 'This entry is intentionally short: Rockstar has shown a state beyond Vice City, while exact location boundaries and gameplay details should be sourced from official updates.', art: 'linear-gradient(140deg, #19283a 0%, #dd846f 48%, #3b1a3c 100%)', tags: ['Urban', 'Coastal'] },
  { id: 'ambrosia', name: 'Ambrosia', category: 'Rural areas', environment: 'Rural / Highway', blurb: 'A rural-region marker for fans tracking the state beyond the city.', detail: 'Ambrosia is included as an editorial index point. Treat the name as a guide to watch, not as a promise about a complete in-game location list.', art: 'linear-gradient(160deg, #263c32 0%, #e28c67 48%, #11172b 100%)', tags: ['Rural', 'Highway'] },
  { id: 'grassrivers', name: 'Grassrivers', category: 'Natural environments', environment: 'Wetland / Rural', blurb: 'A natural-environment signal that keeps the guide pointed beyond urban blocks.', detail: 'The guide uses this name as a fan-made regional label. No exact boundaries, activities or mechanics are claimed until Rockstar makes them official.', art: 'linear-gradient(145deg, #142b35 0%, #4d9e88 44%, #d68172 100%)', tags: ['Natural', 'Rural'] },
  { id: 'mount-kalaga', name: 'Mount Kalaga National Park', category: 'Natural environments', environment: 'Mountain / Natural', blurb: 'A wide-open contrast to Vice City’s neon streets.', detail: 'This card keeps the focus on the contrast between city and nature. It does not imply a verified list of activities, wildlife or traversal systems.', art: 'linear-gradient(160deg, #182b49 0%, #7689ac 43%, #e79c77 100%)', tags: ['Natural', 'Tourist'] }
];

const vehicles = [
  { id: 'sports-car', name: 'Sports car / trailer-revealed', category: 'Sports Cars', blurb: 'A sleek performance car silhouette spotted in official material. No official model name or specification is claimed.', art: `linear-gradient(135deg, rgba(240,90,157,.3), rgba(7,9,20,.2)), url('${media.drive}')`, status: 'Seen in official footage' },
  { id: 'supercar', name: 'Supercar / trailer-revealed', category: 'Supercars', blurb: 'A high-performance profile for fans indexing the traffic and street-racing atmosphere.', art: 'linear-gradient(135deg, #ed826f, #241c42 52%, #10132a)', status: 'Editorial index' },
  { id: 'motorcycle', name: 'Motorcycle / trailer-revealed', category: 'Motorcycles', blurb: 'Two wheels, warm asphalt and a clear place in the state’s roadside visual language.', art: 'linear-gradient(145deg, #151727, #6c315f 48%, #eeb17d)', status: 'Seen in official footage' },
  { id: 'suv', name: 'SUV / trailer-revealed', category: 'SUVs', blurb: 'A practical silhouette for the roads beyond the city core.', art: 'linear-gradient(135deg, #6a86a2, #1c2637 57%, #c96f6b)', status: 'Seen in official footage' },
  { id: 'truck', name: 'Utility truck / index', category: 'Trucks', blurb: 'A broad category marker for workaday traffic and rural routes.', art: 'linear-gradient(150deg, #b28069, #293e4c 45%, #12182b)', status: 'Fan index — not official model name' },
  { id: 'boat', name: 'Boat / trailer-revealed', category: 'Boats', blurb: 'The waterline matters in a coastal state built around islands and inlets.', art: 'linear-gradient(160deg, #77cbd0, #23475e 52%, #f3a279)', status: 'Seen in official footage' },
  { id: 'aircraft', name: 'Aircraft / index', category: 'Aircraft', blurb: 'A travel category to watch as the wider Leonida geography comes into focus.', art: 'linear-gradient(135deg, #1b2540, #8d71ad 46%, #e69c76)', status: 'Fan index — specs unconfirmed' },
  { id: 'other', name: 'Everyday traffic', category: 'Other vehicles', blurb: 'The connective tissue of a living state: utility, leisure and everything between.', art: 'linear-gradient(135deg, #263b43, #a86873 52%, #181c31)', status: 'Editorial index' }
];

const weapons = [
  { id: 'pistol', name: 'Pistol', category: 'Sidearms', icon: '◒', description: 'A sidearm is visibly part of the official GTA VI action language. Exact model and specifications are not claimed.', status: 'Visible in official footage' },
  { id: 'shotgun', name: 'Shotgun', category: 'Long guns', icon: '╱', description: 'Long-gun silhouettes appear in promotional material; this entry avoids attaching an unverified model name.', status: 'Visible in official footage' },
  { id: 'rifle', name: 'Rifle', category: 'Long guns', icon: '⌁', description: 'A general rifle category for official-footage indexing, not a complete arsenal list.', status: 'General category / confirmed visual' },
  { id: 'melee', name: 'Melee weapon', category: 'Close range', icon: '✦', description: 'Close-range conflict is part of the franchise’s established language; the site does not invent a GTA VI weapon roster.', status: 'Category note / no model claim' }
];

const gallery = [
  { id: 'vice-city-blue-hour', title: 'Vice City / blue hour', category: 'Vice City', description: 'A generated editorial atmosphere for the neon state. Not an official screenshot.', art: `url('${media.hero}')` },
  { id: 'coastal-drive', title: 'Coastal drive', category: 'Vehicles', description: 'A generated fan-gallery frame for the state’s road-and-water rhythm.', art: `url('${media.drive}')` },
  { id: 'leonida-index', title: 'The Leonida index', category: 'Landscapes', description: 'An original illustrative map texture. Not the official in-game map.', art: `url('${media.map}')` },
  { id: 'neon-after-dark', title: 'Neon after dark', category: 'Vice City', description: 'Editorial color study inspired by Vice City nightlife.', art: 'linear-gradient(145deg, #211943, #f05a9d 43%, #f3a06e 72%, #10142b)' },
  { id: 'sunset-state', title: 'A state at sunset', category: 'Landscapes', description: 'Editorial landscape treatment for the Leonida field guide.', art: 'linear-gradient(135deg, #314668, #e87575 43%, #ffd08c 72%, #171b34)' },
  { id: 'official-archive', title: 'Official screenshot archive', category: 'Official Screenshots', description: 'Open Rockstar’s official GTA VI site for the launch gallery. This card is a link, not a rehosted screenshot.', art: 'linear-gradient(145deg, #162b3c, #79dcdf 42%, #9d80dc 74%, #22203b)', external: 'https://www.rockstargames.com/VI/launch-gallery' }
];

const trailers = [
  { title: 'Trailer 1', date: 'DEC 04, 2023', description: 'The first official look at Vice City, Lucia and the world of Leonida.', link: 'https://www.youtube.com/watch?v=QdBZY2fkU-0', art: `linear-gradient(90deg, rgba(240,90,157,.14), rgba(9,11,22,.6)), url('${media.hero}')`, source: 'Rockstar Games / Official YouTube' },
  { title: 'Trailer 2', date: 'MAY 06, 2025', description: 'Explore Vice City and beyond as Jason and Lucia’s partnership takes shape.', link: 'https://www.youtube.com/watch?v=VQRLujxTm3c', art: `linear-gradient(90deg, rgba(121,220,223,.12), rgba(9,11,22,.62)), url('${media.drive}')`, source: 'Rockstar Games / Official YouTube' },
  { title: 'Launch Trailer', date: 'OCT 15, 2026', description: 'The official launch-era transmission for a game now available on current-generation consoles.', link: 'https://www.youtube.com/watch?v=rz1B4B2yBZY', art: 'linear-gradient(130deg, #1a2444, #ed7e75 51%, #f3bd88)', source: 'Rockstar Games / Official YouTube' }
];

const news = [
  { id: 'launch', category: 'Official Announcement', date: 'NOV 19, 2026', sort: '2026-11-19', title: 'Grand Theft Auto VI is now available', description: 'Rockstar’s official site lists GTA VI as now available for PlayStation 5 and Xbox Series X|S.', art: 'linear-gradient(135deg, #e78a79, #292044 56%, #0c1530)', source: 'https://www.rockstargames.com/newswire/article/39akk424a9oo53', sourceLabel: 'Read Rockstar announcement', confirmed: true },
  { id: 'launch-trailer', category: 'Trailers', date: 'OCT 15, 2026', sort: '2026-10-15', title: 'The launch trailer turns the signal on', description: 'The official launch trailer is now part of the archive, captured entirely in-game from a PlayStation 5.', art: 'linear-gradient(135deg, #1b3150, #f05a9d 47%, #edaa78)', source: 'https://www.rockstargames.com/newswire/article/517572321a549a/watch-the-grand-theft-auto-vi-launch-trailer', sourceLabel: 'Read Rockstar announcement', confirmed: true },
  { id: 'trailer-two', category: 'Official Announcement', date: 'MAY 06, 2025', sort: '2025-05-06', title: 'Trailer 2 expands the Leonida signal', description: 'Rockstar describes Jason and Lucia’s criminal story as stretching across the state of Leonida.', art: `linear-gradient(135deg, rgba(240,90,157,.3), #102139 58%), url('${media.drive}')`, source: 'https://www.rockstargames.com/newswire/article/3928aaa9471o3a/grand-theft-auto-vi-watch-trailer-2-now', sourceLabel: 'Read Rockstar announcement', confirmed: true },
  { id: 'trailer-one', category: 'Trailers', date: 'DEC 04, 2023', sort: '2023-12-04', title: 'Trailer 1 introduces the world', description: 'The first trailer established Vice City, Lucia and the sun-soaked tone of the state.', art: `linear-gradient(135deg, rgba(238,130,112,.24), #101728 58%), url('${media.hero}')`, source: 'https://www.youtube.com/watch?v=QdBZY2fkU-0', sourceLabel: 'Watch official video', confirmed: true },
  { id: 'official-site', category: 'Rockstar Games News', date: 'FIELD NOTE', sort: '2026-01-01', title: 'The official site is the source of record', description: 'When the guide says confirmed, the source trail points back to Rockstar’s GTA VI site or official Newswire.', art: 'linear-gradient(135deg, #1b2f4b, #5faeb4 50%, #e58c79)', source: 'https://www.rockstargames.com/VI', sourceLabel: 'Open official site', confirmed: true },
  { id: 'fan-theory', category: 'Community Discussion', date: 'FAN THEORY', sort: '2026-12-01', title: 'What might connect the regions?', description: 'Editorial prompt: a clearly labeled invitation to discuss how the state’s city, coast and rural spaces could connect.', art: 'linear-gradient(135deg, #271a3e, #f05a9d 48%, #83d8d2)', source: '#community', sourceLabel: 'Open community desk', confirmed: false }
];

const faqs = [
  { q: 'What is GTA VI?', a: 'Grand Theft Auto VI is Rockstar Games’ latest open-world crime story, set in the fictional state of Leonida and centered on Jason and Lucia. Rockstar’s official site currently lists the game as available on PlayStation 5 and Xbox Series X|S.' },
  { q: 'What is Vice City?', a: 'Vice City is a fictional Miami-inspired city and the main urban setting described by Rockstar for GTA VI. The official site calls it “the sunniest place in America” with a darker side.' },
  { q: 'Who are the main characters?', a: 'The two officially revealed protagonists are Lucia Caminos and Jason Duval. Rockstar’s story description says they are forced to rely on each other after an easy score goes wrong.' },
  { q: 'What is Leonida?', a: 'Leonida is the fictional state that contains Vice City and the wider story geography. Official material describes a criminal conspiracy stretching across the state.' },
  { q: 'Where can I find official trailers?', a: 'Use the trailer cards in this guide for direct links to Rockstar Games’ official YouTube uploads, or visit the official GTA VI site and Rockstar Newswire.' },
  { q: 'What platforms have been officially announced?', a: 'Rockstar’s official GTA VI site lists PlayStation 5 and Xbox Series X|S. This guide does not add platforms that Rockstar has not listed.' },
  { q: 'Where can I find Rockstar announcements?', a: 'The primary places are rockstargames.com/VI, Rockstar Newswire and Rockstar Games’ verified YouTube channel. Links in this site point to those official sources.' }
];

const state = {
  locationFilter: 'All', vehicleFilter: 'All', weaponFilter: 'All', galleryFilter: 'All', newsFilter: 'All',
  mapZoom: 1, newsVisible: 3, lightboxIndex: 0, filteredGallery: [...gallery]
};

const escapeHTML = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const unique = (values) => [...new Set(values)];
const cssArt = (art) => `style="--card-art:${art.replace(/"/g, '&quot;')}"`;

function renderCharacters(query = '') {
  const normalized = query.trim().toLowerCase();
  const items = characters.filter((item) => !normalized || `${item.name} ${item.intro}`.toLowerCase().includes(normalized));
  document.querySelector('#characterGrid').innerHTML = items.length ? items.map((item, index) => `
    <article class="character-card reveal visible" style="--card-color:${item.color};--card-art:${item.art.replace(/"/g, '&quot;')}">
      <div class="character-art"></div><span class="character-badge">0${index + 1} / ${item.label}</span>
      <div class="character-content"><p class="eyebrow">${item.label}</p><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.intro)}</p><button class="text-link" data-detail="character" data-id="${item.id}">View profile <span>↗</span></button></div>
    </article>`).join('') : '<div class="empty-state">No character signal found. Try Lucia or Jason.</div>';
}

function renderMapList(query = '') {
  const normalized = query.trim().toLowerCase();
  const items = locations.filter((item) => !normalized || `${item.name} ${item.category} ${item.environment}`.toLowerCase().includes(normalized));
  document.querySelector('#mapLocationList').innerHTML = items.map((item, index) => `<button class="map-list-item" data-map-location="${item.id}"><strong>${escapeHTML(item.name)}</strong><span>0${index + 1} / ${escapeHTML(item.environment)}</span></button>`).join('') || '<div class="empty-state" style="padding:20px">No location signal found.</div>';
}

function renderFilters(target, values, active, dataName) {
  const container = document.querySelector(target);
  if (!container) return;
  container.innerHTML = ['All', ...unique(values)].map((value) => `<button class="filter-chip ${active === value ? 'active' : ''}" data-filter-name="${dataName}" data-filter-value="${escapeHTML(value)}">${escapeHTML(value)}</button>`).join('');
}

function renderLocations() {
  const filtered = locations.filter((item) => state.locationFilter === 'All' || item.category === state.locationFilter);
  document.querySelector('#locationGrid').innerHTML = filtered.map((item, index) => `<article class="location-card reveal visible"><div class="location-image" ${cssArt(item.art)}><span class="card-index">0${index + 1} / LOCATION</span><span class="card-tag">${escapeHTML(item.category)}</span></div><div class="location-content"><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.blurb)}</p><div class="card-meta"><span>${escapeHTML(item.environment)}</span><button data-detail="location" data-id="${item.id}">View details →</button></div></div></article>`).join('') || '<div class="empty-state">No terrain in this category yet.</div>';
  renderFilters('#locationFilters', locations.map((item) => item.category), state.locationFilter, 'location');
}

function renderVehicles() {
  const query = document.querySelector('#vehicleSearch').value.trim().toLowerCase();
  let filtered = vehicles.filter((item) => (state.vehicleFilter === 'All' || item.category === state.vehicleFilter) && (!query || `${item.name} ${item.category} ${item.blurb}`.toLowerCase().includes(query)));
  const sort = document.querySelector('#vehicleSort').value;
  if (sort === 'az') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'category') filtered = [...filtered].sort((a, b) => a.category.localeCompare(b.category));
  document.querySelector('#vehicleGrid').innerHTML = filtered.map((item, index) => `<article class="vehicle-card reveal visible"><div class="vehicle-image" ${cssArt(item.art)}><span class="card-index">0${index + 1} / VEHICLE</span><span class="card-tag">${escapeHTML(item.category)}</span><button class="vehicle-view" data-vehicle-image="${item.id}" aria-label="Open full-size image for ${escapeHTML(item.name)}">View image ↗</button></div><div class="vehicle-content"><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.blurb)}</p><div class="card-meta"><span>${escapeHTML(item.status)}</span><button data-detail="vehicle" data-id="${item.id}">View →</button></div></div></article>`).join('') || '<div class="empty-state">No vehicle signal found. Try another category or keyword.</div>';
  renderFilters('#vehicleFilters', vehicles.map((item) => item.category), state.vehicleFilter, 'vehicle');
}

function renderWeapons() {
  const query = document.querySelector('#weaponSearch').value.trim().toLowerCase();
  const filtered = weapons.filter((item) => (state.weaponFilter === 'All' || item.category === state.weaponFilter) && (!query || `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(query)));
  document.querySelector('#weaponList').innerHTML = filtered.map((item) => `<article class="weapon-item"><span class="weapon-icon">${item.icon}</span><div><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description)}</p><small>${escapeHTML(item.status)}</small></div></article>`).join('') || '<div class="empty-state" style="padding:22px">No equipment signal found.</div>';
  renderFilters('#weaponFilters', weapons.map((item) => item.category), state.weaponFilter, 'weapon');
}

function renderGallery() {
  state.filteredGallery = gallery.filter((item) => state.galleryFilter === 'All' || item.category === state.galleryFilter);
  document.querySelector('#galleryGrid').innerHTML = state.filteredGallery.map((item, index) => `<article class="gallery-item" data-gallery-index="${index}" tabindex="0" role="button" aria-label="Open ${escapeHTML(item.title)}"><div class="gallery-art" ${cssArt(item.art)}></div><div class="gallery-caption"><span>${escapeHTML(item.category)}</span><strong>${escapeHTML(item.title)}</strong></div></article>`).join('') || '<div class="empty-state">No gallery frames match this category.</div>';
  renderFilters('#galleryFilters', gallery.map((item) => item.category), state.galleryFilter, 'gallery');
}

function renderTrailers() {
  document.querySelector('#trailerGrid').innerHTML = trailers.map((item) => `<article class="trailer-card reveal visible"><div class="trailer-thumb" style="background-image:${item.art}"><a class="play-button" href="${item.link}" target="_blank" rel="noreferrer" aria-label="Open ${escapeHTML(item.title)}">▶</a></div><div class="trailer-copy"><p class="eyebrow">${escapeHTML(item.source)}</p><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><div class="card-meta"><span>${escapeHTML(item.date)}</span><a href="${item.link}" target="_blank" rel="noreferrer">Watch official video ↗</a></div></div></article>`).join('');
}

function getFilteredNews() {
  const query = document.querySelector('#newsSearch').value.trim().toLowerCase();
  let filtered = news.filter((item) => (state.newsFilter === 'All' || item.category === state.newsFilter) && (!query || `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(query)));
  if (document.querySelector('#newsSort').value === 'oldest') filtered = [...filtered].sort((a, b) => a.sort.localeCompare(b.sort));
  else filtered = [...filtered].sort((a, b) => b.sort.localeCompare(a.sort));
  return filtered;
}

function renderNews() {
  const filtered = getFilteredNews();
  const shown = filtered.slice(0, state.newsVisible);
  document.querySelector('#newsGrid').innerHTML = shown.map((item) => `<article class="news-card reveal visible"><div class="news-image" ${cssArt(item.art)}><span class="card-index">${item.confirmed ? 'CONFIRMED' : 'FAN THEORY'}</span><span class="card-tag">${escapeHTML(item.category)}</span></div><div class="news-content"><p class="eyebrow">${escapeHTML(item.date)} / ${item.confirmed ? 'ROCKSTAR SOURCE' : 'EDITORIAL'}</p><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><div class="card-meta"><span>${escapeHTML(item.category)}</span><button data-detail="news" data-id="${item.id}">Read more →</button></div></div></article>`).join('') || '<div class="empty-state">No dispatches match that search.</div>';
  const more = document.querySelector('#loadMoreNews');
  more.style.display = filtered.length > state.newsVisible ? 'flex' : 'none';
  renderFilters('#newsFilters', news.map((item) => item.category), state.newsFilter, 'news');
}

function renderFaq(query = '') {
  const normalized = query.trim().toLowerCase();
  const filtered = faqs.filter((item) => !normalized || `${item.q} ${item.a}`.toLowerCase().includes(normalized));
  document.querySelector('#faqList').innerHTML = filtered.map((item, index) => `<article class="faq-item ${index === 0 && !normalized ? 'open' : ''}"><button class="faq-question" aria-expanded="${index === 0 && !normalized ? 'true' : 'false'}"><span>${escapeHTML(item.q)}</span><span>+</span></button><div class="faq-answer"><div><p>${escapeHTML(item.a)}</p></div></div></article>`).join('') || '<div class="empty-state">No FAQ answer matches that search.</div>';
}

function detailMarkup(type, item) {
  if (type === 'character') return `<div class="detail-hero" style="--card-gradient:linear-gradient(135deg,${item.color},#11162c 70%);--card-art:${item.art.replace(/"/g, '&quot;')}"><div class="detail-hero-art"></div><div class="detail-hero-copy"><p class="eyebrow">${escapeHTML(item.label)}</p><h2>${escapeHTML(item.name)}</h2><p>${escapeHTML(item.intro)}</p></div></div><div class="detail-body"><h3>Known biography</h3><p>${escapeHTML(item.bio)}</p><h3>Known relationship</h3><p>${escapeHTML(item.relation)}</p><div class="detail-tags">${item.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join('')}</div></div>`;
  if (type === 'location') return `<div class="detail-hero" style="--card-gradient:${item.art};--card-art:${item.art.replace(/"/g, '&quot;')}"><div class="detail-hero-art"></div><div class="detail-hero-copy"><p class="eyebrow">${escapeHTML(item.category)} / ${escapeHTML(item.environment)}</p><h2>${escapeHTML(item.name)}</h2><p>${escapeHTML(item.blurb)}</p></div></div><div class="detail-body"><h3>Field note</h3><p>${escapeHTML(item.detail)}</p><h3>Related locations</h3><p>${locations.filter((other) => other.id !== item.id).slice(0, 3).map((other) => other.name).join(' · ')}</p><div class="detail-tags">${item.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join('')}</div></div>`;
  if (type === 'vehicle') return `<div class="detail-hero" style="--card-gradient:${item.art};--card-art:${item.art.replace(/"/g, '&quot;')}"><div class="detail-hero-art"></div><div class="detail-hero-copy"><p class="eyebrow">${escapeHTML(item.category)} / VEHICLE INDEX</p><h2>${escapeHTML(item.name)}</h2><p>${escapeHTML(item.blurb)}</p></div></div><div class="detail-body"><h3>Verification status</h3><p>${escapeHTML(item.status)}. This fan index does not invent an official model name, performance specification or in-game availability.</p><div class="detail-tags"><span>${escapeHTML(item.category)}</span><span>Specs unconfirmed</span></div></div>`;
  if (type === 'news') return `<div class="detail-hero" style="--card-gradient:${item.art};--card-art:${item.art.replace(/"/g, '&quot;')}"><div class="detail-hero-art"></div><div class="detail-hero-copy"><p class="eyebrow">${escapeHTML(item.date)} / ${item.confirmed ? 'CONFIRMED' : 'FAN THEORY'}</p><h2>${escapeHTML(item.title)}</h2><p>${escapeHTML(item.category)}</p></div></div><div class="detail-body"><h3>Dispatch</h3><p>${escapeHTML(item.description)}</p><a class="button button-small button-outline" href="${item.source}" ${item.source.startsWith('http') ? 'target="_blank" rel="noreferrer"' : ''}>${escapeHTML(item.sourceLabel)} <span>↗</span></a></div>`;
}

function openDetail(type, id) {
  const collection = { character: characters, location: locations, vehicle: vehicles, news }[type];
  const item = collection.find((entry) => entry.id === id);
  if (!item) return;
  document.querySelector('#detailContent').innerHTML = detailMarkup(type, item);
  openModal('detailModal');
}

function openModal(id) { document.querySelector(`#${id}`).classList.add('open'); document.querySelector(`#${id}`).setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open'); }
function closeModal(id) { const modal = document.querySelector(`#${id}`); if (!modal) return; modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); if (!document.querySelector('.modal-shell.open')) document.body.classList.remove('modal-open'); }
function toast(message) { const element = document.querySelector('#toast'); element.textContent = message; element.classList.add('show'); window.clearTimeout(window.toastTimer); window.toastTimer = window.setTimeout(() => element.classList.remove('show'), 2800); }

function renderSearch(query = '') {
  const normalized = query.trim().toLowerCase();
  const suggestions = ['Lucia', 'Vice City', 'Trailer 2', 'Leonida Keys', 'sports car'];
  document.querySelector('#searchSuggestions').innerHTML = suggestions.map((term) => `<button class="suggestion-chip" data-search-term="${term}">${term}</button>`).join('');
  const groups = [
    ['Characters', characters, 'character', (item) => `${item.name} ${item.intro}`],
    ['Locations', locations, 'location', (item) => `${item.name} ${item.blurb}`],
    ['Vehicles', vehicles, 'vehicle', (item) => `${item.name} ${item.category} ${item.blurb}`],
    ['Gallery', gallery, 'gallery', (item) => `${item.title} ${item.category} ${item.description}`],
    ['News', news, 'news', (item) => `${item.title} ${item.description}`],
    ['Game information', [{ id: 'about', name: 'About GTA VI', intro: 'Confirmed setting, story and platform information.' }], 'section', (item) => `${item.name} ${item.intro}`]
  ];
  if (!normalized) { document.querySelector('#searchResults').innerHTML = '<div class="empty-state">Start typing to search the guide. Results cover characters, places, vehicles, gallery, news and game information.</div>'; return; }
  const results = groups.flatMap(([category, items, type, text]) => items.filter((item) => text(item).toLowerCase().includes(normalized)).slice(0, 4).map((item) => ({ category, type, item })));
  document.querySelector('#searchResults').innerHTML = results.length ? results.map(({ category, type, item }) => `<button class="search-result" data-result-type="${type}" data-result-id="${item.id}"><span><b>${escapeHTML(item.name || item.title)}</b><p>${escapeHTML((item.intro || item.blurb || item.description || '').slice(0, 105))}</p></span><span>${category} ↗</span></button>`).join('') : '<div class="empty-state">No signal found. Try a character, a location or “trailer”.</div>';
}

function openLightboxItem(item) {
  if (item.external) { window.open(item.external, '_blank', 'noopener'); return; }
  const visual = document.querySelector('#lightboxImage');
  visual.style.backgroundImage = item.art;
  visual.setAttribute('aria-label', item.title);
  document.querySelector('#lightboxCategory').textContent = item.category;
  document.querySelector('#lightboxTitle').textContent = item.title;
  document.querySelector('#lightboxDescription').textContent = item.description;
  openModal('lightboxModal');
}

function openGallery(index) {
  const item = state.filteredGallery[index];
  if (!item) return;
  state.lightboxIndex = index;
  openLightboxItem(item);
}
function stepGallery(direction) { const next = (state.lightboxIndex + direction + state.filteredGallery.length) % state.filteredGallery.length; openGallery(next); }
function openVehicleImage(id) { const item = vehicles.find((entry) => entry.id === id); if (item) openLightboxItem({ title: item.name, category: item.category, description: item.blurb, art: item.art }); }

function openLegal(kind) {
  const copy = kind === 'privacy'
    ? { title: 'Privacy Policy', body: '<p>GTA VI WORLD is a static fan-made guide. This demo does not ask for accounts, payments or personal submissions. Theme preference is stored locally in your browser through localStorage.</p><p>External links, including official Rockstar and community destinations, are governed by their own privacy policies.</p>' }
    : { title: 'Terms and Conditions', body: '<p>This website is an unofficial editorial fan project. Content is provided for commentary and discovery, with confirmed information separated from fan-made labels and theory.</p><p>GTA VI WORLD is not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive. Official names, marks, videos and announcements belong to their respective owners.</p>' };
  document.querySelector('#legalTitle').textContent = copy.title;
  document.querySelector('#legalContent').innerHTML = copy.body;
  openModal('legalModal');
}

function updateMapZoom() { document.querySelector('#mapArt').style.transform = `scale(${state.mapZoom})`; document.querySelector('#zoomValue').textContent = `${Math.round(state.mapZoom * 100)}%`; }
function focusLocation(id) { const item = locations.find((entry) => entry.id === id); if (!item) return; document.querySelectorAll('.map-pin').forEach((pin) => pin.classList.toggle('active', pin.dataset.location === id)); document.querySelectorAll('.map-list-item').forEach((pin) => pin.classList.toggle('active', pin.dataset.mapLocation === id)); toast(`${item.name}: ${item.environment}`); }

function initEvents() {
  const mobileToggle = document.querySelector('#mobileMenuToggle');
  mobileToggle.addEventListener('click', () => { const nav = document.querySelector('#primaryNav'); const open = nav.classList.toggle('open'); mobileToggle.setAttribute('aria-expanded', String(open)); });
  document.querySelectorAll('.primary-nav a').forEach((link) => link.addEventListener('click', () => { document.querySelector('#primaryNav').classList.remove('open'); mobileToggle.setAttribute('aria-expanded', 'false'); }));
  document.querySelector('#themeToggle').addEventListener('click', () => { const next = document.body.dataset.theme === 'dark' ? 'light' : 'dark'; document.body.dataset.theme = next; localStorage.setItem('gtavi-theme', next); document.querySelector('.theme-label').textContent = next === 'dark' ? 'Light' : 'Dark'; document.querySelector('.theme-icon').textContent = next === 'dark' ? '☼' : '◐'; });
  document.querySelector('#openSearch').addEventListener('click', () => { openModal('searchModal'); document.querySelector('#globalSearch').focus(); renderSearch(document.querySelector('#globalSearch').value); });
  document.querySelector('#footerSearch').addEventListener('click', () => { openModal('searchModal'); document.querySelector('#globalSearch').focus(); });
  document.querySelector('#globalSearch').addEventListener('input', (event) => renderSearch(event.target.value));
  document.querySelector('#clearGlobalSearch').addEventListener('click', () => { document.querySelector('#globalSearch').value = ''; renderSearch(''); document.querySelector('#globalSearch').focus(); });
  document.querySelector('#characterSearch').addEventListener('input', (event) => renderCharacters(event.target.value));
  document.querySelector('#locationSearch').addEventListener('input', (event) => renderMapList(event.target.value));
  document.querySelector('#vehicleSearch').addEventListener('input', renderVehicles);
  document.querySelector('#vehicleSort').addEventListener('change', renderVehicles);
  document.querySelector('#weaponSearch').addEventListener('input', renderWeapons);
  document.querySelector('#newsSearch').addEventListener('input', () => { state.newsVisible = 3; renderNews(); });
  document.querySelector('#newsSort').addEventListener('change', renderNews);
  document.querySelector('#faqSearch').addEventListener('input', (event) => renderFaq(event.target.value));
  document.querySelector('#zoomIn').addEventListener('click', () => { state.mapZoom = Math.min(1.8, state.mapZoom + .1); updateMapZoom(); });
  document.querySelector('#zoomOut').addEventListener('click', () => { state.mapZoom = Math.max(.8, state.mapZoom - .1); updateMapZoom(); });
  document.querySelector('#resetMap').addEventListener('click', () => { state.mapZoom = 1; updateMapZoom(); });
  document.querySelector('#loadMoreNews').addEventListener('click', () => { state.newsVisible += 3; renderNews(); });
  document.querySelector('#lightboxPrev').addEventListener('click', () => stepGallery(-1));
  document.querySelector('#lightboxNext').addEventListener('click', () => stepGallery(1));
  document.addEventListener('click', (event) => {
    const close = event.target.closest('[data-close]'); if (close) closeModal(close.dataset.close);
    const detail = event.target.closest('[data-detail]'); if (detail) openDetail(detail.dataset.detail, detail.dataset.id);
    const vehicleImage = event.target.closest('[data-vehicle-image]'); if (vehicleImage) openVehicleImage(vehicleImage.dataset.vehicleImage);
    const filter = event.target.closest('[data-filter-name]'); if (filter) { const name = filter.dataset.filterName; state[`${name}Filter`] = filter.dataset.filterValue; ({ location: renderLocations, vehicle: renderVehicles, weapon: renderWeapons, gallery: renderGallery, news: renderNews }[name])(); }
    const pin = event.target.closest('[data-location]'); if (pin) focusLocation(pin.dataset.location);
    const listItem = event.target.closest('[data-map-location]'); if (listItem) focusLocation(listItem.dataset.mapLocation);
    const galleryItem = event.target.closest('[data-gallery-index]'); if (galleryItem) openGallery(Number(galleryItem.dataset.galleryIndex));
    const suggestion = event.target.closest('[data-search-term]'); if (suggestion) { document.querySelector('#globalSearch').value = suggestion.dataset.searchTerm; renderSearch(suggestion.dataset.searchTerm); }
    const result = event.target.closest('[data-result-type]'); if (result) { closeModal('searchModal'); if (result.dataset.resultType === 'section') { window.location.hash = result.dataset.resultId; } else if (result.dataset.resultType === 'gallery') { state.galleryFilter = 'All'; renderGallery(); openGallery(gallery.findIndex((item) => item.id === result.dataset.resultId)); } else openDetail(result.dataset.resultType, result.dataset.resultId); }
    const legal = event.target.closest('[data-legal]'); if (legal) { event.preventDefault(); openLegal(legal.dataset.legal); }
    const faqQuestion = event.target.closest('.faq-question'); if (faqQuestion) { const item = faqQuestion.closest('.faq-item'); const open = item.classList.toggle('open'); faqQuestion.setAttribute('aria-expanded', String(open)); }
    const external = event.target.closest('[data-external]'); if (external) window.open(external.dataset.external, '_blank', 'noopener');
  });
  document.addEventListener('keydown', (event) => { const galleryItem = event.target.closest('[data-gallery-index]'); if (galleryItem && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openGallery(Number(galleryItem.dataset.galleryIndex)); } if (event.key === 'Escape') document.querySelectorAll('.modal-shell.open').forEach((modal) => closeModal(modal.id)); if (event.key === 'ArrowRight' && document.querySelector('#lightboxModal').classList.contains('open')) stepGallery(1); if (event.key === 'ArrowLeft' && document.querySelector('#lightboxModal').classList.contains('open')) stepGallery(-1); });
}

function initObservers() {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  const sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) document.querySelectorAll('[data-nav]').forEach((link) => link.classList.toggle('active', link.dataset.nav === entry.target.dataset.section)); }), { rootMargin: '-30% 0px -58% 0px', threshold: 0 });
  document.querySelectorAll('main > section[data-section]').forEach((section) => sectionObserver.observe(section));
  window.addEventListener('scroll', () => document.querySelector('.site-header').classList.toggle('scrolled', window.scrollY > 18), { passive: true });
}

function init() {
  const savedTheme = localStorage.getItem('gtavi-theme');
  if (savedTheme === 'light') { document.body.dataset.theme = 'light'; document.querySelector('.theme-label').textContent = 'Dark'; document.querySelector('.theme-icon').textContent = '◐'; }
  renderCharacters(); renderMapList(); renderLocations(); renderVehicles(); renderWeapons(); renderGallery(); renderTrailers(); renderNews(); renderFaq(); initEvents(); initObservers();
  window.setTimeout(() => document.querySelector('#pageLoader').classList.add('is-hidden'), 650);
  if (window.location.hash && document.querySelector(window.location.hash)) window.setTimeout(() => document.querySelector(window.location.hash).scrollIntoView(), 720);
}

document.addEventListener('DOMContentLoaded', init);
