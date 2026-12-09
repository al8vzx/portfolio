/** by al8v.zx */

const themeToggleBtn = document.getElementById('theme-toggle');
const rootEl = document.documentElement;

function applyTheme(theme) {
  if (theme === 'dark') {
    rootEl.setAttribute('data-theme', 'dark');
    themeToggleBtn.textContent = 'LIGHT';
  } else {
    rootEl.removeAttribute('data-theme');
    themeToggleBtn.textContent = 'DARK';
  }
  localStorage.setItem('portfolio-theme', theme);
}

const savedTheme = localStorage.getItem('portfolio-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

themeToggleBtn.addEventListener('click', () => {
  const isDark = rootEl.getAttribute('data-theme') === 'dark';
  applyTheme(isDark ? 'light' : 'dark');
});

/* --- Аккуратная плашка связи --- */
function initFloatingContact() {
  const boxEl = document.getElementById('floating-box');
  const hideBtn = document.getElementById('floating-hide-btn');
  const showBtn = document.getElementById('floating-show-btn');
  if (!boxEl || !hideBtn || !showBtn) return;

  function setCollapsed(collapsed) {
    boxEl.classList.toggle('is-hidden', collapsed);
    showBtn.classList.toggle('is-hidden', !collapsed);
    sessionStorage.setItem('floating-contact-collapsed', collapsed ? '1' : '0');
  }

  setCollapsed(sessionStorage.getItem('floating-contact-collapsed') === '1');

  hideBtn.addEventListener('click', () => setCollapsed(true));
  showBtn.addEventListener('click', () => setCollapsed(false));
}

const seriesList = [
  {
    id: 'series-01',
    title: 'Спартакиада «ТехноСпорт»',
    genre: 'Automotive',
    location: 'Brest, BY',
    reverse: false,
    description: 'XXIV Республиканская спартакиада «ТехноСпорт» · 06.06.2026',
    frames: [
      { src: 'images/line.JPG', title: 'Спартакиада «ТехноСпорт» — 01', location: 'Brest, BY' },
      { src: 'images/stair.JPG', title: 'Спартакиада «ТехноСпорт» — 02', location: 'Brest, BY' },
      { src: 'images/infront2.JPG', title: 'Спартакиада «ТехноСпорт» — 03', location: 'Brest, BY' }
    ]
  },
  {
    id: 'series-02',
    title: 'DOSAAF CUP',
    genre: 'Reportage',
    location: 'Brest, BY',
    reverse: true,
    description: 'КУБОК ДОСААФ 28.08.26.',
    frames: [
      { src: 'images/cage1.JPG', title: 'DOSAAF — 01', location: 'Brest, BY' },
      { src: 'images/guys.JPG', title: 'DOSAAF — 02', location: 'Brest, BY' },
      { src: 'images/vanya.JPG', title: 'DOSAAF — 03', location: 'Brest, BY' },
      { src: 'images/incorner.JPG', title: 'DOSAAF — 04', location: 'Brest, BY' },
      { src: 'images/lider.JPG', title: 'DOSAAF — 05', location: 'Brest, BY' },
      { src: 'images/inrow.JPG', title: 'DOSAAF — 06', location: 'Brest, BY' },
      { src: 'images/meeting.JPG', title: 'DOSAAF — 07', location: 'Brest, BY' },
      { src: 'images/inclass.JPG', title: 'DOSAAF — 08', location: 'Brest, BY' },
      { src: 'images/portrait.JPG', title: 'DOSAAF — 09', location: 'Brest, BY' },
      { src: 'images/farewell.JPG', title: 'DOSAAF — 10', location: 'Brest, BY' }
    ]
  }
];

/**
 * Archive
 * category: 'automotive' | 'reportage' | 'travel'
 */
const archiveFolders = [
  {
    id: 'folder-lancia',
    title: 'LANCIA THEMA V6 // YOUNGTIMER',
    category: 'automotive',
    location: 'Brest, BY',
    date: 'Autumn 2026',
    cover: 'images/radiator.jpg',
    frames: [
      { src: 'images/lancialow.jpg', title: ' YOUNGTIMER — 01', location: 'Brest, BY' },
      { src: 'images/lancia3x4.jpg', title: 'YOUNGTIMER — 02', location: 'Brest, BY' },
      { src: 'images/lanciabfront.jpg', title: 'YOUNGTIMER — 03', location: 'Brest, BY' },
      { src: 'images/lancianme.jpg', title: 'YOUNGTIMER — 04', location: 'Brest, BY' }
    ]
  },
  {
    id: 'folder-slovenia',
    title: 'Triglavski National Park',
    category: 'travel',
    location: 'Radovljica, SL',
    date: 'Summer 2026',
    cover: 'images/mount.JPG',
    frames: [
      { src: 'images/wallpap.jpg', title: ' Slovenia — 01', location: 'Radovljica, SL' },
      { src: 'images/bridge.jpg', title: ' Slovenia — 02', location: 'Radovljica, SL' },
      { src: 'images/sky.jpg', title: ' Slovenia — 03', location: 'Radovljica, SL' },
      { src: 'images/shadows.jpg', title: ' Slovenia — 04', location: 'Radovljica, SL' },
      { src: 'images/dog.jpg', title: ' Slovenia — 05', location: 'Radovljica, SL' },
      { src: 'images/river.jpg', title: ' Slovenia — 06', location: 'Radovljica, SL' },
      { src: 'images/bohinj.jpg', title: ' Slovenia — 07', location: 'Radovljica, SL' }
    ]
  },
  {
    id: 'folder-dusk duo',
    title: 'DUSK DUO//M-RENT',
    category: 'automotive',
    location: 'Brest, BY',
    date: 'Autumn 2026',
    cover: 'images/dusk1.JPG',
    frames: [
      { src: 'images/1.jpg', title: ' DUSK DUO — 01', location: 'Brest, BY' },
      { src: 'images/2.jpg', title: ' DUSK DUO — 02', location: 'Brest, BY' },
      { src: 'images/3.jpg', title: ' DUSK DUO — 03', location: 'Brest, BY' },
      { src: 'images/4.jpg', title: ' DUSK DUO — 04', location: 'Brest, BY' },
      { src: 'images/5.jpg', title: ' DUSK DUO — 05', location: 'Brest, BY' }
    ]
  }
];

/**
 * 3. СТАТЬИ И ЗАМЕТКИ (видны всем посетителям сайта)
 * Сюда можно вставлять объекты, скопированные из редактора "+".
 */
const defaultArticles = [
  {
    id: 'note-dosaaf-farewell',
    title: 'Кубок ДОСААФ: прощание с эпохой',
    tag: 'Karting · Reportage',
    date: '2026',
    cover: 'images/cage1.JPG',
    linkedCollectionId: 'series-02',
    customFrames: [],
    paragraphs: [
      '28 августа. Кубок ДОСААФ. Гонка выдалась невероятной, но на этот раз дело вовсе не в самой борьбе на трассе. Этот день стал прощанием с картингом для многих моих друзей и пилотов. Целая эпоха.',
      'Эту атмосферу смены поколений и финала большой главы я и старался поймать в объектив.',
      'Спасибо за эти годы, что мы прошли вместе. Парни, вы легенды!'
    ]
  }
];

const LOCAL_ARTICLES_KEY = 'portfolio-custom-articles-v1';

function getStoredArticles() {
  try {
    const raw = localStorage.getItem(LOCAL_ARTICLES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function getAllArticles() {
  return [...getStoredArticles(), ...defaultArticles];
}

function findCollectionById(collectionId) {
  if (!collectionId) return null;
  const fromMain = seriesList.find(s => s.id === collectionId);
  if (fromMain) {
    return {
      title: fromMain.title,
      cover: fromMain.frames[0]?.src || '',
      frames: fromMain.frames.map(f => ({ ...f, series: fromMain.title }))
    };
  }
  const fromFolder = archiveFolders.find(f => f.id === collectionId);
  if (fromFolder) {
    return {
      title: fromFolder.title,
      cover: fromFolder.cover || fromFolder.frames[0]?.src || '',
      frames: fromFolder.frames.map(f => ({ ...f, series: fromFolder.title }))
    };
  }
  return null;
}

const foldersGridEl = document.getElementById('archive-folders');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightboxEl = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbLocation = document.getElementById('lb-location');
const lbCounter = document.getElementById('lb-counter');

let lightboxList = [];
let currentIndex = 0;

function renderSeriesAndIndex() {
  const seriesContainer = document.getElementById('series-container');
  const indexList = document.getElementById('index-list');
  const archivePageNum = document.getElementById('archive-page-num');
  const notesPageNum = document.getElementById('notes-page-num');
  if (!seriesContainer) return;

  seriesContainer.innerHTML = '';

  seriesList.forEach((series, idx) => {
    const pageNum = String(idx + 4).padStart(2, '0');
    const totalFrames = series.frames.length;

    const slidesHtml = series.frames.map((frame, fIdx) => `
      <div class="carousel-slide" data-series-idx="${idx}" data-frame-idx="${fIdx}">
        <img src="${frame.src}" alt="${frame.title}" loading="lazy" />
        <div class="carousel-frame-meta">
          <span class="carousel-frame-title">${frame.title}</span>
          <span class="carousel-frame-loc">${frame.location}</span>
        </div>
      </div>
    `).join('');

    const dotsHtml = series.frames.map((_, fIdx) => `
      <button type="button" class="carousel-dot ${fIdx === 0 ? 'active' : ''}" data-dot-idx="${fIdx}" aria-label="Кадр ${fIdx + 1}"></button>
    `).join('');

    const infoBlock = `
      <div class="project-info">
        <h2 class="section-title">${series.title}</h2>
        <p class="project-subtitle">${series.genre} &bull; ${series.location}</p>
        <p class="project-desc">${series.description}</p>
        <div class="series-actions">
          <button type="button" class="btn-open-series" data-open-series-idx="${idx}">
            Open Series (${totalFrames} frames) ↗
          </button>
          <span class="carousel-counter" id="carousel-counter-${idx}">01 / ${String(totalFrames).padStart(2, '0')}</span>
        </div>
      </div>
    `;

    const carouselBlock = `
      <div class="series-carousel" data-carousel-idx="${idx}" data-active-frame="0">
        <div class="carousel-dots">${dotsHtml}</div>
        <div class="carousel-track">${slidesHtml}</div>
        <div class="carousel-nav">
          <button type="button" class="carousel-btn carousel-prev" aria-label="Предыдущий кадр">&#8592;</button>
          <button type="button" class="carousel-btn carousel-next" aria-label="Следующий кадр">&#8594;</button>
        </div>
      </div>
    `;

    const slideEl = document.createElement('section');
    slideEl.className = 'slide slide-project';
    slideEl.id = series.id;
    slideEl.innerHTML = `
      <div class="container slide-inner">
        <div class="project-layout ${series.reverse ? 'reverse' : ''}">
          ${series.reverse ? carouselBlock + infoBlock : infoBlock + carouselBlock}
        </div>
        <div class="slide-footer">
          <span>SERIES / ${series.genre.toUpperCase()}</span>
          <span>PAGE ${pageNum}</span>
        </div>
      </div>
    `;
    seriesContainer.appendChild(slideEl);
  });

  if (archivePageNum) {
    archivePageNum.textContent = `PAGE ${String(seriesList.length + 4).padStart(2, '0')}`;
  }
  if (notesPageNum) {
    notesPageNum.textContent = `PAGE ${String(seriesList.length + 5).padStart(2, '0')}`;
  }

  document.querySelectorAll('.series-carousel').forEach(carousel => {
    const sIdx = Number(carousel.dataset.carouselIdx);
    const total = seriesList[sIdx]?.frames.length || 0;
    if (!total) return;

    const track = carousel.querySelector('.carousel-track');
    const dots = carousel.querySelectorAll('.carousel-dot');
    const counterEl = document.getElementById(`carousel-counter-${sIdx}`);
    let activeIdx = 0;

    function goToFrame(targetIdx) {
      activeIdx = (targetIdx + total) % total;
      carousel.dataset.activeFrame = String(activeIdx);
      track.style.transform = `translateX(-${activeIdx * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIdx));
      if (counterEl) {
        counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      }
    }

    carousel.querySelector('.carousel-prev')?.addEventListener('click', e => {
      e.stopPropagation();
      goToFrame(activeIdx - 1);
    });

    carousel.querySelector('.carousel-next')?.addEventListener('click', e => {
      e.stopPropagation();
      goToFrame(activeIdx + 1);
    });

    dots.forEach(dot => {
      dot.addEventListener('click', e => {
        e.stopPropagation();
        goToFrame(Number(dot.dataset.dotIdx));
      });
    });

    let startX = 0;
    carousel.addEventListener('touchstart', e => {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener('touchend', e => {
      const endX = e.changedTouches[0].screenX;
      if (startX - endX > 45) goToFrame(activeIdx + 1);
      if (endX - startX > 45) goToFrame(activeIdx - 1);
    }, { passive: true });

    carousel.querySelectorAll('.carousel-slide').forEach(slide => {
      slide.addEventListener('click', () => {
        lightboxList = seriesList[sIdx].frames.map(f => ({
          ...f,
          series: seriesList[sIdx].title
        }));
        openLightbox(activeIdx);
      });
    });
  });

  document.querySelectorAll('[data-open-series-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sIdx = Number(btn.dataset.openSeriesIdx);
      const targetSeries = seriesList[sIdx];
      if (!targetSeries || !targetSeries.frames.length) return;

      const carouselEl = document.querySelector(`.series-carousel[data-carousel-idx="${sIdx}"]`);
      const startFrame = Number(carouselEl?.dataset.activeFrame || 0);
      lightboxList = targetSeries.frames.map(f => ({
        ...f,
        series: targetSeries.title
      }));
      openLightbox(startFrame);
    });
  });

  if (indexList) {
    const indexItems = [
      { href: '#slide-03', name: 'About Me', tag: 'Brest, BY' },
      ...seriesList.map((s, i) => ({
        href: `#${s.id}`,
        name: `Series #0${i + 1} — ${s.title}`,
        tag: s.genre
      })),
      { href: '#slide-work', name: 'Series Folders Archive', tag: `${archiveFolders.length} Folders` },
      { href: '#slide-notes', name: 'Journal & Notes', tag: `${getAllArticles().length} Posts` },
      { href: '#slide-contact', name: 'Contact & Socials', tag: 'Get in touch' }
    ];

    indexList.innerHTML = indexItems.map((item, i) => `
      <a href="${item.href}" class="index-row">
        <span class="idx-num">${String(i + 1).padStart(2, '0')}.</span>
        <span class="idx-name">${item.name}</span>
        <span class="idx-tag">${item.tag}</span>
      </a>
    `).join('');
  }
}

function updateCounts() {
  document.getElementById('count-all').textContent = archiveFolders.length;
  document.getElementById('count-automotive').textContent = archiveFolders.filter(f => f.category === 'automotive').length;
  document.getElementById('count-reportage').textContent = archiveFolders.filter(f => f.category === 'reportage').length;
  document.getElementById('count-travel').textContent = archiveFolders.filter(f => f.category === 'travel').length;
}

function renderFolders(filter = 'all') {
  if (!foldersGridEl) return;
  foldersGridEl.innerHTML = '';

  const filtered = filter === 'all'
    ? archiveFolders
    : archiveFolders.filter(folder => folder.category === filter);

  if (!filtered.length) {
    foldersGridEl.innerHTML = '<div class="empty-archive">В этом жанре пока нет папок — выбери другой фильтр.</div>';
    return;
  }

  filtered.forEach(folder => {
    const card = document.createElement('article');
    card.className = 'folder-card';
    card.innerHTML = `
      <img src="${folder.cover}" alt="${folder.title}" loading="lazy" />
      <div class="folder-top">
        <span>${folder.category} &bull; ${folder.date}</span>
        <span class="folder-count">${folder.frames.length} frames</span>
      </div>
      <div class="folder-bottom">
        <div>
          <h3 class="folder-title">${folder.title}</h3>
          <p class="folder-meta">${folder.location}</p>
        </div>
        <span class="folder-open-label">Open Folder ↗</span>
      </div>
    `;

    card.addEventListener('click', () => {
      if (!folder.frames.length) return;
      lightboxList = folder.frames.map(frame => ({
        ...frame,
        series: folder.title
      }));
      openLightbox(0);
    });

    foldersGridEl.appendChild(card);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderFolders(btn.dataset.filter);
  });
});

/* --- JOURNAL & NOTES + EDITOR --- */
const articlesGridEl = document.getElementById('articles-grid');
const readerModal = document.getElementById('article-reader-modal');
const editorModal = document.getElementById('article-editor-modal');
const seriesSelectEl = document.getElementById('art-series-link');

function populateSeriesSelect() {
  if (!seriesSelectEl) return;
  seriesSelectEl.innerHTML = '<option value="">Без привязки</option>';

  seriesList.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `Серия: ${s.title}`;
    seriesSelectEl.appendChild(opt);
  });

  archiveFolders.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = `Папка: ${f.title}`;
    seriesSelectEl.appendChild(opt);
  });
}

function getArticleFrames(article) {
  const linked = findCollectionById(article.linkedCollectionId);
  const custom = (article.customFrames || []).map((src, idx) => ({
    src,
    title: `${article.title} — ${String(idx + 1).padStart(2, '0')}`,
    location: article.tag || 'Note',
    series: article.title
  }));

  if (linked && custom.length) {
    return { title: linked.title, frames: [...custom, ...linked.frames] };
  }
  if (custom.length) {
    return { title: article.title, frames: custom };
  }
  if (linked) {
    return { title: linked.title, frames: linked.frames };
  }
  return null;
}

function renderArticles() {
  if (!articlesGridEl) return;
  const all = getAllArticles();
  articlesGridEl.innerHTML = '';

  all.forEach(article => {
    const linked = findCollectionById(article.linkedCollectionId);
    const coverSrc = article.cover || article.customFrames?.[0] || linked?.cover || '';
    const excerpt = article.paragraphs?.[0] || '';

    const card = document.createElement('article');
    card.className = 'article-card';
    card.innerHTML = `
      ${coverSrc ? `<img class="article-card-bg" src="${coverSrc}" alt="${article.title}" loading="lazy" />` : ''}
      <div class="article-card-top">
        <span>${article.tag || 'Note'}</span>
        <span>${article.date || ''}</span>
      </div>
      <div class="article-card-bottom">
        <h3 class="article-card-title">${article.title}</h3>
        <p class="article-card-excerpt">${excerpt}</p>
        <span class="article-card-link">Открыть заметку ↗</span>
      </div>
    `;

    card.addEventListener('click', () => openArticleReader(article));
    articlesGridEl.appendChild(card);
  });
}

function openArticleReader(article) {
  const attached = getArticleFrames(article);
  const coverSrc = article.cover || attached?.frames?.[0]?.src || '';

  document.getElementById('reader-meta').textContent = `${article.tag || 'Note'} • ${article.date || ''}`;
  document.getElementById('reader-title').textContent = article.title;

  const coverWrap = document.getElementById('reader-cover-wrap');
  const coverImg = document.getElementById('reader-cover');
  if (coverSrc) {
    coverImg.src = coverSrc;
    coverImg.alt = article.title;
    coverWrap.style.display = 'block';
  } else {
    coverWrap.style.display = 'none';
  }

  document.getElementById('reader-body').innerHTML = (article.paragraphs || [])
    .map(p => `<p>${p}</p>`)
    .join('');

  const actionsEl = document.getElementById('reader-actions');
  actionsEl.innerHTML = '';

  if (attached && attached.frames.length) {
    const viewSeriesBtn = document.createElement('button');
    viewSeriesBtn.type = 'button';
    viewSeriesBtn.className = 'btn-open-series';
    viewSeriesBtn.textContent = `Смотреть кадры (${attached.frames.length}) ↗`;
    viewSeriesBtn.addEventListener('click', () => {
      closeModals();
      lightboxList = attached.frames;
      openLightbox(0);
    });
    actionsEl.appendChild(viewSeriesBtn);
  }

  if (article.isLocal) {
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'filter-btn';
    delBtn.textContent = 'Удалить черновик';
    delBtn.addEventListener('click', () => {
      const updated = getStoredArticles().filter(a => a.id !== article.id);
      localStorage.setItem(LOCAL_ARTICLES_KEY, JSON.stringify(updated));
      closeModals();
      renderArticles();
      renderSeriesAndIndex();
    });
    actionsEl.appendChild(delBtn);
  }

  readerModal.classList.add('open');
  readerModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function openArticleEditor() {
  editorModal.classList.add('open');
  editorModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModals() {
  readerModal?.classList.remove('open');
  readerModal?.setAttribute('aria-hidden', 'true');
  editorModal?.classList.remove('open');
  editorModal?.setAttribute('aria-hidden', 'true');
  if (!lightboxEl.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

document.getElementById('open-editor-btn')?.addEventListener('click', openArticleEditor);
document.getElementById('close-reader-btn')?.addEventListener('click', closeModals);
document.getElementById('close-editor-btn')?.addEventListener('click', closeModals);

readerModal?.addEventListener('click', e => {
  if (e.target === readerModal) closeModals();
});
editorModal?.addEventListener('click', e => {
  if (e.target === editorModal) closeModals();
});

function buildArticleFromForm() {
  const title = document.getElementById('art-title').value.trim();
  const tag = document.getElementById('art-tag').value.trim() || 'Field Note';
  const linkedCollectionId = document.getElementById('art-series-link').value;
  const cover = document.getElementById('art-cover').value.trim();
  const customFramesRaw = document.getElementById('art-custom-frames').value.trim();
  const customFrames = customFramesRaw
    ? customFramesRaw.split(/\n+/).map(line => line.trim()).filter(Boolean)
    : [];
  const rawText = document.getElementById('art-content').value.trim();
  const paragraphs = rawText.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  const dateStr = new Date().toLocaleDateString('ru-RU');

  return {
    id: `note-${Date.now()}`,
    title,
    tag,
    date: dateStr,
    cover,
    linkedCollectionId,
    customFrames,
    paragraphs,
    isLocal: true
  };
}

document.getElementById('article-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const newArticle = buildArticleFromForm();
  const current = getStoredArticles();
  localStorage.setItem(LOCAL_ARTICLES_KEY, JSON.stringify([newArticle, ...current]));

  e.target.reset();
  closeModals();
  renderArticles();
  renderSeriesAndIndex();
});

document.getElementById('copy-article-json-btn')?.addEventListener('click', () => {
  const article = buildArticleFromForm();
  if (!article.title || !article.paragraphs.length) {
    document.getElementById('editor-status').textContent = 'Сначала заполни заголовок и текст заметки.';
    return;
  }
  const { isLocal, ...cleanObj } = article;
  const codeSnippet = JSON.stringify(cleanObj, null, 2) + ',';
  navigator.clipboard?.writeText(codeSnippet).then(() => {
    document.getElementById('editor-status').textContent = 'Код скопирован! Вставь его в defaultArticles в script.js.';
  });
});

/* --- LIGHTBOX --- */
function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightboxEl.classList.add('open');
  lightboxEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightboxEl.classList.remove('open');
  lightboxEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const item = lightboxList[currentIndex];
  if (!item) return;
  lbImg.src = item.src;
  lbImg.alt = item.title;
  lbTitle.textContent = item.title;
  lbLocation.textContent = item.series
    ? `${item.location} · ${item.series}`
    : item.location;
  lbCounter.textContent = `${currentIndex + 1} / ${lightboxList.length}`;
}

function showPrev() {
  currentIndex = (currentIndex - 1 + lightboxList.length) % lightboxList.length;
  updateLightbox();
}

function showNext() {
  currentIndex = (currentIndex + 1) % lightboxList.length;
  updateLightbox();
}

document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', showPrev);
document.getElementById('lb-next').addEventListener('click', showNext);

lightboxEl.addEventListener('click', e => {
  if (e.target === lightboxEl) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (lightboxEl.classList.contains('open')) closeLightbox();
    else closeModals();
  }
  if (!lightboxEl.classList.contains('open')) return;
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

let touchStartX = 0;
lightboxEl.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightboxEl.addEventListener('touchend', e => {
  const touchEndX = e.changedTouches[0].screenX;
  if (touchStartX - touchEndX > 50) showNext();
  if (touchEndX - touchStartX > 50) showPrev();
}, { passive: true });

initFloatingContact();
populateSeriesSelect();
renderSeriesAndIndex();
updateCounts();
renderFolders('all');
renderArticles();