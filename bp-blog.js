/* ==========================================================
   Besty Pro — Blog & articles (v1)
   Injecté via WP Headers and Footers > Footer
   ========================================================== */
(function () {
  'use strict';
  var d = document, b = d.body, W = window;
  if (!b) return;
  var cl = b.classList;
  var isSingle = cl.contains('single-post');
  var isBlog = cl.contains('blog');
  var isSearch = cl.contains('search');
  var isArch = cl.contains('archive') && !cl.contains('post-type-archive-product');
  if (!(isSingle || isBlog || isSearch || isArch)) return;

  var BLOG = '/la-veille/';
  var RDV = 'https://calendar.app.google/ZkYWciE1DNwyZPhv9';
  var ABOUT = '/mon-adn/';
  var AUTHOR = 'Emrik BIENDOU';
  var API = (d.querySelector('link[rel="https://api.w.org/"]') || {}).href || '/wp-json/';
  var reduce = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = W.matchMedia && W.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var ICON = {
    'marketing-digital-acquisition': '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
    'crm-marketing-automation': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    'data-performance': '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/><path d="M16 7h4v4"/>',
    'ia-automatisation': '<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8z"/><path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z"/>',
    'sites-web-seo-geo': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    'innovation-reglementation': '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'
  };
  var CATS = [
    ['marketing-digital-acquisition', 'Marketing digital & acquisition'],
    ['crm-marketing-automation', 'CRM & Marketing Automation'],
    ['data-performance', 'Data & performance'],
    ['ia-automatisation', 'IA & automatisation'],
    ['sites-web-seo-geo', 'Sites web & SEO/GEO'],
    ['innovation-reglementation', 'Innovation & réglementation']
  ];
  var CAT_NAME = {}; CATS.forEach(function (c) { CAT_NAME[c[0]] = c[1]; });

  function svg(p, s) { s = s || 24; return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var I_ARROW = '<path d="M5 12h14M13 6l6 6-6 6"/>';
  var I_CAL = '<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 3v3M16 3v3"/>';
  var I_CLOCK = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
  var I_SEARCH = '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>';
  var I_LIST = '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>';
  var I_DOWN = '<path d="M6 9l6 6 6-6"/>';
  var I_UP = '<path d="M12 19V5M5 12l7-7 7 7"/>';
  var I_LINK = '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>';
  var I_MAIL = '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/>';
  var I_IN = '<path d="M4 9h3.5v11H4zM5.75 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.3v1.6c.5-.9 1.7-1.9 3.6-1.9 3.6 0 4.1 2.3 4.1 5.4V20h-3.5v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10z" fill="currentColor" stroke="none"/>';
  var I_X = '<path d="M4 4l16 16M20 4L4 20" stroke-width="2"/>';
  var I_FB = '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z" fill="currentColor" stroke="none"/>';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function minutes(t) { return Math.max(1, Math.round(String(t).split(/\s+/).length / 220)); }
  function fmt(dt) { try { return dt.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } }
  function parseFr(s) { var m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s || ''); return m ? new Date(+m[3], m[2] - 1, +m[1]) : null; }
  function catOf(node) {
    var classes = (node.className || '').split(/\s+/), slug = null;
    classes.forEach(function (c) { var s = c.replace(/^category-/, ''); if (c.indexOf('category-') === 0 && CAT_NAME[s]) slug = s; });
    if (!slug) classes.forEach(function (c) { if (!slug && /^category-[a-z]/.test(c)) slug = c.slice(9); });
    return slug;
  }
  function toast(msg) {
    var t = d.querySelector('.bp-toast') || b.appendChild(el('div', 'bp-toast'));
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('is-on'); }, 2200);
  }
  var io = ('IntersectionObserver' in W) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
  function reveal(nodes, step) {
    Array.prototype.forEach.call(nodes, function (n, i) {
      if (reduce || !io) { n.classList.add('is-in'); return; }
      n.classList.add('bp-reveal');
      if (step) n.style.setProperty('--d', Math.min(i * step, 0.6) + 's');
      io.observe(n);
    });
  }
  function getJSON(path) { return fetch(API + path, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.json().then(function (j) { return { j: j, total: +r.headers.get('X-WP-Total') || 0 }; }) : null; }).catch(function () { return null; }); }
  function tilt(card) {
    if (!fine || reduce) return;
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', (x * 100) + '%'); card.style.setProperty('--my', (y * 100) + '%');
      card.style.transform = 'perspective(1000px) rotateX(' + ((0.5 - y) * 4).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 4).toFixed(2) + 'deg) translateY(-6px)';
    });
    card.addEventListener('pointerleave', function () { card.style.transform = ''; });
  }
  function cardHTML(o) {
    var slug = o.slug || '', name = o.cat || CAT_NAME[slug] || 'Article';
    var media = o.img
      ? '<img src="' + esc(o.img) + '"' + (o.srcset ? ' srcset="' + esc(o.srcset) + '" sizes="(min-width:900px) 50vw, 100vw"' : '') + ' alt="' + esc(o.alt || o.title) + '" loading="lazy" decoding="async">'
      : '<span class="bp-ph">' + svg(ICON[slug] || ICON.doc, 74) + '</span>';
    var isNew = o.date && (Date.now() - o.date.getTime()) < 14 * 864e5;
    return '<a class="bp-card__media" href="' + esc(o.url) + '" tabindex="-1" aria-hidden="true">' + media + '<span class="bp-badge">' + esc(name) + '</span></a>' +
      '<div class="bp-card__body"><div class="bp-card__meta">' +
      (isNew ? '<span class="bp-new">Nouveau</span>' : '') +
      (o.date ? '<span>' + svg(I_CAL, 15) + '<time>' + fmt(o.date) + '</time></span>' : '') +
      '<span class="bp-rt"' + (o.rt ? '' : ' hidden') + '>' + svg(I_CLOCK, 15) + '<span>' + (o.rt || '') + ' min de lecture</span></span></div>' +
      '<h2 class="bp-card__title"><a href="' + esc(o.url) + '">' + esc(o.title) + '</a></h2>' +
      (o.excerpt ? '<p class="bp-card__excerpt">' + esc(o.excerpt) + '</p>' : '') +
      '<span class="bp-card__more">Lire l’article ' + svg(I_ARROW, 18) + '</span></div>';
  }

  /* ================= Page blog & archives ================= */
  function initArchive() {
    var content = d.getElementById('content'), primary = d.getElementById('primary');
    if (!content || !primary) return;
    var current = cl.contains('category') ? catOf(b) : null;
    var archTitle = txt(d.querySelector('.ast-archive-title, .page-title'));
    var archDesc = txt(d.querySelector('.ast-archive-description p, .taxonomy-description'));
    var q = (new URLSearchParams(W.location.search)).get('s') || '';
    var eyebrow, title, sub;
    if (isBlog) {
      eyebrow = 'La veille Besty Pro';
      title = 'Décryptages <span class="bp-rotate"><b class="on">marketing</b><b>CRM</b><b>data</b><b>IA</b><b>SEO &amp; GEO</b><b>réglementation</b></span><br>pour les TPE &amp; PME';
      sub = 'Veille stratégique, cas concrets et méthodes actionnables en marketing digital, CRM, data et intelligence artificielle.';
    } else if (isSearch) {
      eyebrow = 'Recherche'; title = 'Résultats pour <em>« ' + esc(q) + ' »</em>'; sub = 'Les articles de la veille Besty Pro qui correspondent à votre recherche.';
    } else {
      eyebrow = current ? 'Catégorie' : 'Archives';
      title = '<em>' + esc(current && CAT_NAME[current] ? CAT_NAME[current] : archTitle.replace(/^(Catégorie|Category|Étiquette|Auteur)\s*:\s*/i, '')) + '</em>';
      sub = archDesc || 'Tous les articles de la veille Besty Pro sur cette thématique.';
    }
    var hero = el('section', 'bp-hero' + (current ? ' bp-c-' + current : ''));
    hero.innerHTML = '<div class="bp-hero__bg"><i></i><i></i><i></i></div><div class="bp-hero__grid"></div><div class="bp-hero__in">' +
      '<nav class="bp-crumbs" aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span>' + (isBlog ? '<span>La veille</span>' : '<a href="' + BLOG + '">La veille</a><span aria-hidden="true">/</span><span>' + (isSearch ? 'Recherche' : esc(current ? CAT_NAME[current] || archTitle : archTitle)) + '</span>') + '</nav>' +
      '<span class="bp-eyebrow"><span class="bp-dot"></span>' + eyebrow + '</span>' +
      '<h1 class="bp-hero__title">' + title + '</h1><p class="bp-hero__sub">' + esc(sub) + '</p>' +
      '<form class="bp-search" role="search" action="/" method="get">' + svg(I_SEARCH, 20) + '<input type="search" name="s" value="' + esc(q) + '" placeholder="Rechercher un sujet : CRM, Google Ads, IA…" aria-label="Rechercher un article"><button type="submit">Rechercher</button></form>' +
      '<div class="bp-hero__stats"></div></div>';
    var chips = el('nav', 'bp-chips'); chips.setAttribute('aria-label', 'Catégories');
    var ch = '<div class="bp-chips__in"><a class="bp-chip' + (isBlog ? ' is-active' : '') + '" href="' + BLOG + '" style="--bp-c:#1C0D0A">Tous</a>';
    CATS.forEach(function (c) { ch += '<a class="bp-chip bp-c-' + c[0] + (current === c[0] ? ' is-active' : '') + '" data-slug="' + c[0] + '" href="/category/' + c[0] + '/">' + esc(c[1]) + ' <small></small></a>'; });
    chips.innerHTML = ch + '</div>';
    content.insertBefore(chips, content.firstChild);
    content.insertBefore(hero, chips);
    var active = chips.querySelector('.is-active');
    if (active && active.scrollIntoView) { var inner = chips.firstChild; inner.scrollLeft = active.offsetLeft - 20; }

    // Compteurs par catégorie + total
    getJSON('wp/v2/categories?per_page=100&_fields=slug,count').then(function (r) {
      if (!r) return; var total = 0;
      r.j.forEach(function (c) { var a = chips.querySelector('[data-slug="' + c.slug + '"] small'); if (a) { a.textContent = c.count || ''; } });
      if (current) {
        var cc = (r.j.filter(function (c) { return c.slug === current; })[0] || {}).count || 0;
        hero.querySelector('.bp-hero__stats').innerHTML = '<span><strong>' + cc + '</strong>article' + (cc > 1 ? 's' : '') + ' dans cette thématique</span><span><strong>6</strong>thématiques au total</span>';
        return;
      }
      getJSON('wp/v2/posts?per_page=1&_fields=id').then(function (p) {
        total = p ? p.total : 0;
        hero.querySelector('.bp-hero__stats').innerHTML = (total ? '<span><strong>' + total + '</strong>article' + (total > 1 ? 's' : '') + ' publié' + (total > 1 ? 's' : '') + '</span>' : '') + '<span><strong>6</strong>thématiques</span><span><strong>100 %</strong>orienté TPE &amp; PME</span>';
      });
    });

    // Mots qui défilent dans le titre
    var rot = hero.querySelector('.bp-rotate');
    if (rot && !reduce) {
      var words = rot.querySelectorAll('b'), i = 0;
      setInterval(function () {
        var cur = words[i]; i = (i + 1) % words.length; var nx = words[i];
        cur.classList.remove('on'); cur.classList.add('out');
        nx.classList.remove('out'); nx.classList.add('on');
        setTimeout(function () { cur.classList.remove('out'); }, 700);
      }, 2400);
    }

    // Cartes
    var row = primary.querySelector('.ast-row');
    var arts = row ? row.querySelectorAll(':scope > article') : [];
    if (!arts.length) {
      var nr = primary.querySelector('.no-results') || primary.querySelector('main');
      var empty = el('div', 'bp-empty' + (current ? ' bp-c-' + current : ''),
        '<span class="bp-ph">' + svg(ICON[current] || ICON.doc, 44) + '</span><h2>Les premiers articles arrivent bientôt</h2><p>' +
        (isSearch ? 'Aucun article ne correspond à cette recherche. Essayez un autre mot-clé ou parcourez les thématiques.' : 'Cette thématique est en cours de rédaction. En attendant, découvrez les derniers décryptages de la veille.') +
        '</p><a class="bp-btn" href="' + BLOG + '">Voir tous les articles ' + svg(I_ARROW, 18) + '</a>');
      if (nr && nr.classList.contains('no-results')) nr.replaceWith(empty); else if (nr) nr.appendChild(empty);
      return;
    }
    var ids = [];
    Array.prototype.forEach.call(arts, function (a, idx) {
      var link = a.querySelector('.entry-title a') || a.querySelector('a[rel="bookmark"]');
      var img = a.querySelector('.post-thumb img, .ast-blog-featured-section img');
      var slug = catOf(a);
      var catLink = a.querySelector('.cat-links a, .ast-taxonomy-container a');
      var ex = txt(a.querySelector('.ast-excerpt-container')).replace(/\s*(Lire la suite|Read More).*$/i, '');
      var dateTxt = txt(a.querySelector('.posted-on .published, .posted-on'));
      var id = (a.id || '').replace('post-', ''); if (id) ids.push(id);
      var card = el('div', 'bp-card' + (slug ? ' bp-c-' + slug : '') + (isBlog && idx === 0 && !cl.contains('paged') ? ' bp-card--featured' : ''));
      card.dataset.id = id;
      card.innerHTML = cardHTML({
        url: link ? link.href : '#', title: link ? txt(link) : '', excerpt: ex.length > 260 ? ex.slice(0, 257).replace(/\s+\S*$/, '') + '…' : ex,
        img: img && (img.currentSrc || img.src), srcset: img && img.getAttribute('srcset'), alt: img && img.alt,
        slug: slug, cat: CAT_NAME[slug] || txt(catLink), date: parseFr(dateTxt)
      });
      card.addEventListener('click', function (e) { if (!e.target.closest('a')) { var l = card.querySelector('.bp-card__title a'); if (l) l.click(); } });
      a.innerHTML = ''; a.appendChild(card); a.classList.add('bp-ready');
      if (card.classList.contains('bp-card--featured')) a.classList.add('bp-feat');
      tilt(card);
    });
    reveal(Array.prototype.map.call(arts, function (a) { return a.firstChild; }), 0.08);
    var nores = el('p', 'bp-nores', 'Aucun article de cette page ne correspond. Appuyez sur Entrée pour chercher dans tout le blog.');
    row.appendChild(nores);

    // Temps de lecture
    if (ids.length) getJSON('wp/v2/posts?include=' + ids.join(',') + '&per_page=' + ids.length + '&_fields=id,content').then(function (r) {
      if (!r) return;
      r.j.forEach(function (p) {
        var c = row.querySelector('.bp-card[data-id="' + p.id + '"] .bp-rt'); if (!c) return;
        var tmp = el('div', null, p.content && p.content.rendered); c.querySelector('span').textContent = minutes(tmp.textContent) + ' min de lecture'; c.hidden = false;
      });
    });

    // Recherche instantanée
    var input = hero.querySelector('input');
    input.addEventListener('input', function () {
      var v = input.value.toLowerCase().trim(), shown = 0;
      Array.prototype.forEach.call(arts, function (a) { var ok = !v || a.textContent.toLowerCase().indexOf(v) > -1; a.style.display = ok ? '' : 'none'; if (ok) shown++; });
      nores.style.display = shown ? 'none' : 'block';
    });
  }

  /* ================= Article ================= */
  function initSingle() {
    var art = d.querySelector('article.post, article.type-post'); if (!art) return;
    var hdr = art.querySelector('.entry-header'), content = art.querySelector('.entry-content'), h1 = art.querySelector('.entry-title');
    if (!hdr || !content || !h1) return;
    var slug = catOf(art);
    var catA = hdr.querySelector('.ast-terms-link a, .cat-links a');
    var catName = CAT_NAME[slug] || txt(catA) || 'Article';
    var catHref = catA ? catA.href : BLOG;
    var meta = function (s) { var m = d.querySelector(s); return m ? m.getAttribute('content') : ''; };
    var pub = meta('meta[property="article:published_time"]'), mod = meta('meta[property="article:modified_time"]');
    var pubD = pub ? new Date(pub) : null, modD = mod ? new Date(mod) : null;
    var desc = meta('meta[name="description"]') || meta('meta[property="og:description"]');
    var thumb = art.querySelector('.post-thumb-img-content img, .ast-single-post-featured-section img');
    var rt = minutes(content.textContent);
    var title = txt(h1);
    var url = W.location.href.split('#')[0];

    // Barre de progression
    var bar = b.appendChild(el('div', 'bp-progress'));

    // Hero
    hdr.classList.add('bp-post-hero', 'bp-done');
    if (slug) hdr.classList.add('bp-c-' + slug);
    var top = '<nav class="bp-crumbs" aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><a href="' + BLOG + '">La veille</a><span aria-hidden="true">/</span><a href="' + esc(catHref) + '">' + esc(catName) + '</a></nav>' +
      '<a class="bp-badge" href="' + esc(catHref) + '">' + esc(catName) + '</a>';
    var after = (desc ? '<p class="bp-post-hero__excerpt">' + esc(desc) + '</p>' : '') +
      '<div class="bp-meta"><span class="bp-author-mini"><span class="bp-avatar">' + AUTHOR.charAt(0) + '</span>Par <strong>' + AUTHOR + '</strong></span>' +
      (pubD ? '<span>' + svg(I_CAL, 17) + '<time datetime="' + esc(pub) + '">' + fmt(pubD) + '</time></span>' : '') +
      '<span>' + svg(I_CLOCK, 17) + rt + ' min de lecture</span>' +
      (modD && pubD && modD - pubD > 864e5 ? '<span>Mis à jour le ' + fmt(modD) + '</span>' : '') + '</div>';
    hdr.innerHTML = top; hdr.appendChild(h1); hdr.insertAdjacentHTML('beforeend', after);
    if (thumb) {
      var fig = el('figure', 'bp-post-hero__img');
      fig.innerHTML = '<img src="' + esc(thumb.currentSrc || thumb.src) + '"' + (thumb.getAttribute('srcset') ? ' srcset="' + esc(thumb.getAttribute('srcset')) + '" sizes="(min-width:1100px) 1100px, 100vw"' : '') + ' alt="' + esc(thumb.alt || title) + '" fetchpriority="high">';
      hdr.appendChild(fig);
      requestAnimationFrame(function () { setTimeout(function () { fig.classList.add('is-in'); }, 60); });
    }

    // Mise en page 2 colonnes
    var layout = el('div', 'bp-layout' + (slug ? ' bp-c-' + slug : ''));
    var aside = el('aside', 'bp-aside'); aside.setAttribute('aria-label', 'Sommaire de l’article');
    var main = el('div', 'bp-main');
    content.parentNode.insertBefore(layout, content);
    layout.appendChild(aside); layout.appendChild(main); main.appendChild(content);

    // Sommaire
    var used = {};
    var heads = Array.prototype.filter.call(content.querySelectorAll('h2'), function (h) { return !h.closest('.bp-cta, .bp-keypoints, .bp-toc-m'); });
    heads.forEach(function (h) {
      if (!h.id) {
        var s = txt(h).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'section';
        while (used[s]) s += '-2'; used[s] = 1; h.id = s;
      }
    });
    function tocHTML() {
      return '<ol class="bp-toc__list">' + heads.map(function (h) { return '<li><a href="#' + h.id + '">' + esc(txt(h).replace(/^\d+\.\s*/, '')) + '</a></li>'; }).join('') + '</ol>';
    }
    var shareHTML = '<div class="bp-share"><span class="bp-share__label">Partager</span>' +
      '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url) + '" target="_blank" rel="noopener" aria-label="Partager sur LinkedIn">' + svg(I_IN, 17) + '</a>' +
      '<a href="https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title) + '" target="_blank" rel="noopener" aria-label="Partager sur X">' + svg(I_X, 15) + '</a>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '" target="_blank" rel="noopener" aria-label="Partager sur Facebook">' + svg(I_FB, 17) + '</a>' +
      '<a href="mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url) + '" aria-label="Envoyer par e-mail">' + svg(I_MAIL, 17) + '</a>' +
      '<button type="button" class="bp-copy" aria-label="Copier le lien">' + svg(I_LINK, 17) + '</button></div>';
    var tocLinks = [];
    if (heads.length >= 2) {
      aside.innerHTML = '<nav class="bp-toc"><p class="bp-toc__title">' + svg(I_LIST, 15) + 'Sommaire</p>' + tocHTML() + '</nav>';
      var m = el('details', 'bp-toc-m', '<summary><span>Sommaire · ' + heads.length + ' parties</span>' + svg(I_DOWN, 18) + '</summary><nav class="bp-toc">' + tocHTML() + '</nav>');
      var anchor = content.querySelector(':scope > .bp-keypoints') || content.querySelector(':scope > .bp-lead');
      if (anchor) anchor.after(m); else content.insertBefore(m, content.firstChild);
      m.addEventListener('click', function (e) { if (e.target.closest('a')) m.open = false; });
      tocLinks = aside.querySelectorAll('.bp-toc a');
    }
    aside.insertAdjacentHTML('beforeend', shareHTML + '<div class="bp-aside__box"><p>Un projet CRM, data ou IA&nbsp;? Parlons-en 30&nbsp;minutes.</p><a class="bp-btn" href="' + RDV + '" target="_blank" rel="noopener">Prendre RDV ' + svg(I_ARROW, 16) + '</a></div>');

    // Fin d'article : partage, auteur, à lire aussi
    main.insertAdjacentHTML('beforeend',
      '<div class="bp-endbar"><div class="bp-endbar__tags"><a class="bp-badge' + (slug ? ' bp-c-' + slug : '') + '" href="' + esc(catHref) + '">' + esc(catName) + '</a></div>' + shareHTML + '</div>' +
      '<section class="bp-author"><span class="bp-avatar">' + AUTHOR.charAt(0) + '</span><div><p class="bp-author__role">Écrit par</p><p class="bp-author__name">' + AUTHOR + '</p>' +
      '<p class="bp-author__bio">Consultant marketing digital, CRM, data &amp; IA. J’accompagne les TPE et PME pour structurer leur acquisition, leurs données clients et leurs automatisations, avec une approche concrète et mesurable.</p>' +
      '<div class="bp-author__links"><a class="bp-btn" href="' + RDV + '" target="_blank" rel="noopener">Prendre RDV ' + svg(I_ARROW, 16) + '</a><a class="bp-btn bp-btn--ghost" href="' + ABOUT + '">Découvrir mon parcours</a></div></div></section>');

    d.addEventListener('click', function (e) {
      var c = e.target.closest('.bp-copy'); if (!c) return;
      var done = function () { c.classList.add('is-ok'); toast('Lien copié ✓'); setTimeout(function () { c.classList.remove('is-ok'); }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { toast(url); }); else toast(url);
    });

    // FAQ en accordéon
    Array.prototype.forEach.call(content.querySelectorAll('.schema-faq-section'), function (s, i) {
      var q = s.querySelector('.schema-faq-question'), a = s.querySelector('.schema-faq-answer'); if (!q || !a) return;
      var wrap = el('div', 'bp-faq-a'), inner = el('div'); wrap.appendChild(inner); a.parentNode.insertBefore(wrap, a); inner.appendChild(a);
      q.setAttribute('role', 'button'); q.setAttribute('tabindex', '0');
      var set = function (o) { s.classList.toggle('is-open', o); q.setAttribute('aria-expanded', o ? 'true' : 'false'); };
      set(i === 0);
      q.addEventListener('click', function () { set(!s.classList.contains('is-open')); });
      q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); q.click(); } });
    });
    Array.prototype.forEach.call(content.querySelectorAll('ol.bp-flow > li'), function (li, i) { li.style.setProperty('--i', i); });

    // Animations d'apparition
    reveal(content.querySelectorAll(':scope > :is(.bp-keypoints, .bp-callout, .bp-compare, .wp-block-image, .bp-example, .bp-cta, .wp-block-yoast-faq-block)'), 0);
    reveal(content.querySelectorAll('.bp-step, .bp-checklist > li, .bp-takeaways > li, .bp-compare > .wp-block-column'), 0.08);
    reveal(main.querySelectorAll('.bp-endbar, .bp-author'), 0);

    // Retour en haut
    var totop = null;
    if (!d.getElementById('ast-scroll-top')) {
      totop = b.appendChild(el('button', 'bp-totop', '<svg width="50" height="50" viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="23" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2"/><circle class="bp-ring" cx="25" cy="25" r="23" fill="none" stroke="#FF6210" stroke-width="2.5" stroke-dasharray="144.5" stroke-dashoffset="144.5" transform="rotate(-90 25 25)"/></svg>' + svg(I_UP, 20)));
      totop.setAttribute('aria-label', 'Revenir en haut'); totop.type = 'button';
      totop.addEventListener('click', function () { W.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    }
    var ring = totop && totop.querySelector('.bp-ring');

    // Défilement : progression, sommaire actif, bouton
    var ticking = false;
    function onScroll() {
      ticking = false;
      var r = content.getBoundingClientRect(), vh = W.innerHeight;
      var p = Math.min(1, Math.max(0, (vh * 0.35 - r.top) / Math.max(1, r.height - vh * 0.5)));
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (ring) ring.style.strokeDashoffset = (144.5 * (1 - p)).toFixed(1);
      if (totop) totop.classList.toggle('is-on', W.scrollY > 600);
      if (tocLinks.length) {
        var act = 0; heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 160) act = i; });
        Array.prototype.forEach.call(tocLinks, function (a, i) { a.classList.toggle('is-active', i === act); });
      }
    }
    W.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    W.addEventListener('resize', onScroll); onScroll();

    // À lire aussi
    var pid = (art.id || '').replace('post-', '');
    getJSON('wp/v2/posts?per_page=6&exclude=' + pid + '&_embed=wp:featuredmedia,wp:term&_fields=id,link,title,excerpt,date,content,_links,_embedded').then(function (r) {
      if (!r || !r.j.length) return;
      var posts = r.j.map(function (p) {
        var terms = (p._embedded && p._embedded['wp:term'] && p._embedded['wp:term'][0]) || [];
        var cs = (terms.filter(function (t) { return CAT_NAME[t.slug]; })[0] || terms[0] || {}).slug;
        var fm = p._embedded && p._embedded['wp:featuredmedia'] && p._embedded['wp:featuredmedia'][0];
        var sz = fm && fm.media_details && fm.media_details.sizes;
        var tmp = el('div', null, p.excerpt && p.excerpt.rendered);
        var tc = el('div', null, p.content && p.content.rendered);
        return { url: p.link, title: el('div', null, p.title.rendered).textContent, excerpt: txt(tmp).replace(/\s*(Lire la suite|Read More).*$/i, ''), slug: cs, date: new Date(p.date),
          img: fm ? ((sz && (sz.medium_large || sz.large || sz.full) || {}).source_url || fm.source_url) : '', alt: fm && fm.alt_text, rt: minutes(tc.textContent), same: cs === slug };
      }).sort(function (a, b2) { return (b2.same - a.same) || (b2.date - a.date); }).slice(0, 3);
      var sec = el('section', 'bp-related');
      sec.innerHTML = '<div class="bp-related__head"><h2>À lire aussi</h2><a class="bp-btn bp-btn--ghost" href="' + BLOG + '">Toute la veille ' + svg(I_ARROW, 16) + '</a></div><div class="bp-related__grid"></div>';
      var grid = sec.querySelector('.bp-related__grid');
      posts.forEach(function (o) { var c = el('div', 'bp-card' + (o.slug ? ' bp-c-' + o.slug : ''), cardHTML(o)); c.addEventListener('click', function (e) { if (!e.target.closest('a')) c.querySelector('.bp-card__title a').click(); }); grid.appendChild(c); tilt(c); });
      main.appendChild(sec);
      reveal(grid.children, 0.1);
    });
  }

  function start() { try { if (isSingle) initSingle(); else initArchive(); } catch (e) { if (W.console) console.warn('[Besty Pro blog]', e); d.querySelectorAll('.ast-row > article').forEach(function (a) { a.classList.add('bp-ready'); }); var h = d.querySelector('.single-post .entry-header'); if (h) h.classList.add('bp-done'); } }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();
