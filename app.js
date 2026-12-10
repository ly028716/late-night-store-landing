(() => {
  const ITCH_URL = 'https://itch.io';

  const I18N = {
    en: {
      navCast: 'Characters',
      navPlay: 'Play Web Demo',
      coverSub: 'Three nights behind the corner counter',
      s2Title: 'A cup of cocoa before closing',
      s2Body:
        'Old Zhang runs the register with tired eyes and a careful memory. Whether you hand over the warm cocoa or keep it on the counter changes how the third night remembers you.',
      s3Title: 'Rain against the glass, clues in the notebook',
      s3Body:
        'Review every conversation in the dialogue backlog and track unread items as regular customers step in from the storm. Small choices accumulate across three connected shifts.',
      s4Title: 'Three endings waiting at four a.m.',
      s4Body:
        'Officer Chen arrives with an unfinished case file just before dawn. Connect the evidence you gathered across all three nights to unlock one of three distinct epilogues.',
      s5Title: 'Clock in for your first shift in the browser',
      s5Body:
        'Play the complete three-night WebGL vertical slice right away with bilingual English and Chinese support, clue tracking, and branching outcomes.',
      ctaPlay: 'Play Web Demo',
      ctaCast: 'Meet the Cast',
      ctaStudio: 'About This Landing Page',
      playModalTitle: 'Play Midnight Shift (WebGL)',
      playModalLead:
        'Built in Unity WebGL as a focused three-night narrative vertical slice. Runs directly in desktop and mobile browsers with zero backend setup.',
      playFact1: 'Three connected nights with three unlockable endings',
      playFact2: 'Dialogue backlog, clue notebook, and bilingual EN / 中文 switch',
      playFact3: 'Build: WebPlaytest v0.1.4 (Unity WebGL)',
      playLaunchBtn: 'Open on itch.io',
      closeBtn: 'Back to Preview',
      playModalNote: 'Update ITCH_URL in app.js once your itch.io game page is published.',
      castModalTitle: 'Late-Night Regulars',
      castModalLead: 'Every visitor brings an unfinished story through the sliding glass doors.',
      castLaozhangName: 'Old Zhang',
      castLaozhangDesc:
        'Veteran shopkeeper who notices every missing item on the shelf and keeps hot cocoa ready for cold shifts.',
      castXiaoyaName: 'Xiaoya',
      castXiaoyaDesc:
        'A frequent midnight visitor carrying unspoken worries and a key clue to the second night.',
      castChenName: 'Officer Chen',
      castChenDesc:
        'Night patrol officer piecing together the truth behind the neighborhood case before dawn.',
      castStudentName: 'The Cram Student',
      castStudentDesc:
        'Stops by for late coffee and tests your empathy during busy midnight hours.',
      castDrunkName: 'The Late Commuter',
      castDrunkDesc:
        'A weary regular whose small talk hides details worth checking in your clue notebook.',
      studioModalTitle: '2.5D Parallax Game Landing Page',
      studioModalLead:
        'This microsite separates scene backgrounds, character cutouts, and foreground counters into depth planes driven by scroll and pointer motion, exported as a zero-build static bundle.',
      studioFact1: 'Pure HTML, CSS, and vanilla JS with WebP depth layers',
      studioFact2: 'Verified with multi-viewport Playwright pixel-contrast QA',
      studioFact3: 'Ready for instant deployment on Vercel or Cloudflare Pages',
    },
    zh: {
      navCast: '登场角色',
      navPlay: '立即试玩',
      coverSub: '暴雨三夜 · 便利店守夜值班实录',
      s2Title: '打烊前递出的那杯热可可',
      s2Body:
        '老张守着收银台，眼神疲惫却记性极好。在第一夜把热可可递出去还是留在柜台，会在第三夜的对话里悄然回响。',
      s3Title: '雨打玻璃门，线索记进笔记本',
      s3Body:
        '随时打开对话回看核对细节，留意背包与线索本的未读提示。暴雨夜推门而入的每位熟客，都把伏笔留在了三夜流转之中。',
      s4Title: '凌晨四点，通往三种结局的路口',
      s4Body:
        '天亮前陈警官带着悬案卷宗来到柜台。把前三夜收集到的证物与善意串联起来，揭开便利店背后的三种收尾。',
      s5Title: '推开玻璃门，在浏览器开始第一夜值班',
      s5Body:
        '完整三夜叙事 WebGL 试玩切片，支持中英双语实时切换、对话历史回看与多分支结局，打开网页即可试玩。',
      ctaPlay: '立即试玩 Web 版',
      ctaCast: '查看角色档案',
      ctaStudio: '关于本视差落地页',
      playModalTitle: '深夜便利店 Web 版 (WebGL 试玩)',
      playModalLead:
        '基于 Unity WebGL 打造的“三夜本地战役”独立叙事切片，无需登录与后端，打开浏览器即可体验。',
      playFact1: '三夜连续剧情与 3 种可解锁结局进度提示',
      playFact2: '内置对话历史回看、线索本未读标记与中英双语切换',
      playFact3: '当前构建版本：WebPlaytest v0.1.4',
      playLaunchBtn: '前往 itch.io 试玩',
      closeBtn: '返回页面',
      playModalNote: '正式发布到 itch.io 后，在 app.js 顶部替换 ITCH_URL 即可直达。',
      castModalTitle: '深夜推门而入的人',
      castModalLead: '玻璃门叮咚作响，每个人都在雨夜里带着未说完的故事。',
      castLaozhangName: '老张',
      castLaozhangDesc: '守着便利店的老店主，熟知货架上的每一处变化，总为夜班留着热可可。',
      castXiaoyaName: '小雅',
      castXiaoyaDesc: '深夜常客，话语背后藏着第二夜最关键的情感线索与心事。',
      castChenName: '陈警官',
      castChenDesc: '夜巡片警，赶在天亮前调查街区悬案，核对每条留下的细节。',
      castStudentName: '夜读学生',
      castStudentDesc: '半夜来买咖啡提神的学生，在忙碌的夜班间隙考验你的同理心。',
      castDrunkName: '加班归客',
      castDrunkDesc: '疲惫的深夜常客，看似随口的醉话里藏着值得记录的线索。',
      studioModalTitle: '2.5D 景深视差游戏官网',
      studioModalLead:
        '本页面将远景、角色中景与柜台近景拆分为真实透明深度平面，由滚动进度与指针微动协同驱动，输出零构建纯静态包。',
      studioFact1: '纯原生 HTML / CSS / JS 与轻量 WebP 分层素材',
      studioFact2: '通过多视口 Playwright 像素级对比度自动化自测',
      studioFact3: '可直接一键部署至 Vercel 或 Cloudflare Pages',
    },
  };

  const SCENES = [
    { start: 0.0, end: 0.20, wipeStart: 0.0, wipeEnd: 0.0 },
    { start: 0.14, end: 0.42, wipeStart: 0.14, wipeEnd: 0.20 },
    { start: 0.36, end: 0.66, wipeStart: 0.36, wipeEnd: 0.42 },
    { start: 0.60, end: 0.88, wipeStart: 0.60, wipeEnd: 0.66 },
    { start: 0.82, end: 1.01, wipeStart: 0.82, wipeEnd: 0.88 },
  ];

  const params = new URLSearchParams(window.location.search);
  const isScreenshot = params.get('screenshot') === '1';
  const forceReducedMotion =
    params.get('reducedMotion') === '1' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  const loaderEl = document.getElementById('stage-loader');
  const headerEl = document.getElementById('corner-header');
  const sceneEls = Array.from(document.querySelectorAll('.scene'));
  const itchLinkEl = document.getElementById('itch-launch-link');
  const langToggleEl = document.getElementById('lang-toggle');

  if (itchLinkEl) itchLinkEl.href = ITCH_URL;

  let currentLang = params.get('lang') === 'zh' ? 'zh' : 'en';
  let currentP = clamp01(parseFloat(params.get('p') ?? '0') || 0);
  let targetP = currentP;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (langToggleEl) {
      langToggleEl.textContent = lang === 'en' ? '中文' : 'EN';
    }
  }

  function setHeaderVisible(visible) {
    if (!headerEl) return;
    if (visible) {
      headerEl.classList.add('is-visible');
      headerEl.removeAttribute('inert');
      headerEl.setAttribute('aria-hidden', 'false');
    } else {
      headerEl.classList.remove('is-visible');
      headerEl.setAttribute('inert', '');
      headerEl.setAttribute('aria-hidden', 'true');
    }
  }

  function renderAtProgress(p) {
    setHeaderVisible(p > 0.03);

    sceneEls.forEach((sceneEl, index) => {
      const cfg = SCENES[index];
      const active = p >= cfg.start && p <= cfg.end;

      if (!active) {
        sceneEl.classList.remove('is-active');
        sceneEl.style.clipPath = '';
        return;
      }

      sceneEl.classList.add('is-active');
      sceneEl.style.zIndex = String(10 + index);

      // Strict one-way wipe transition on incoming scene
      if (index > 0 && p < cfg.wipeEnd) {
        const t = clamp01((p - cfg.wipeStart) / Math.max(0.001, cfg.wipeEnd - cfg.wipeStart));
        const rightInset = ((1 - t) * 100).toFixed(2);
        sceneEl.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
      } else {
        sceneEl.style.clipPath = 'none';
      }

      const localP = clamp01((p - cfg.start) / Math.max(0.001, cfg.end - cfg.start));
      const motionScale = forceReducedMotion ? 0 : 1;

      // Animate layers inside scene
      const layers = sceneEl.querySelectorAll('[data-speed]');
      layers.forEach((layer) => {
        const speed = parseFloat(layer.getAttribute('data-speed') || '1');
        const px = parseFloat(layer.getAttribute('data-px') || '0');
        const py = parseFloat(layer.getAttribute('data-py') || '0');

        const baseScale = layer.classList.contains('z-scene') ? 1.06 : 1.02;
        const zoomDelta = (localP - 0.5) * 0.05 * speed * motionScale;
        const driftY = (localP - 0.5) * -28 * speed * motionScale;
        const pointerOffsetX = smoothPointerX * px * motionScale;
        const pointerOffsetY = smoothPointerY * py * motionScale;

        if (layer.classList.contains('cover-title-wrap')) {
          const titleFade = clamp01(1 - localP * 1.9);
          const titleShiftY = localP * -90 * motionScale;
          layer.style.opacity = String(titleFade);
          layer.style.transform = `translate3d(calc(-50% + ${pointerOffsetX.toFixed(1)}px), calc(-50% + ${(titleShiftY + pointerOffsetY).toFixed(1)}px), 0)`;
        } else {
          layer.style.transform = `translate3d(${pointerOffsetX.toFixed(1)}px, ${(driftY + pointerOffsetY).toFixed(1)}px, 0) scale(${(baseScale + zoomDelta).toFixed(4)})`;
        }
      });

      // Beat copy visibility during scene rest window
      const copyEl = sceneEl.querySelector('.beat-copy');
      if (copyEl) {
        let copyAlpha = 1;
        if (index > 0 && p < cfg.wipeEnd) {
          copyAlpha = clamp01((p - cfg.wipeStart) / Math.max(0.001, cfg.wipeEnd - cfg.wipeStart));
        } else if (index < SCENES.length - 1 && p > cfg.end - 0.05) {
          copyAlpha = clamp01((cfg.end - p) / 0.05);
        }
        copyEl.style.opacity = String(copyAlpha);
      }
    });
  }

  function readScrollProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp01(window.scrollY / maxScroll);
  }

  function setupScrollAndPointer() {
    if (params.has('p')) {
      const pVal = clamp01(parseFloat(params.get('p') || '0') || 0);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, pVal * maxScroll);
      currentP = pVal;
      targetP = pVal;
      renderAtProgress(currentP);
      return;
    }

    window.addEventListener(
      'scroll',
      () => {
        targetP = readScrollProgress();
      },
      { passive: true }
    );

    if (!isCoarsePointer && !forceReducedMotion) {
      window.addEventListener(
        'pointermove',
        (e) => {
          pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        },
        { passive: true }
      );
    }
  }

  function tick() {
    if (isScreenshot || forceReducedMotion) {
      currentP = targetP;
      smoothPointerX = 0;
      smoothPointerY = 0;
    } else {
      currentP += (targetP - currentP) * 0.14;
      smoothPointerX += (pointerX - smoothPointerX) * 0.1;
      smoothPointerY += (pointerY - smoothPointerY) * 0.1;
    }
    renderAtProgress(currentP);
    requestAnimationFrame(tick);
  }

  function setupDialogs() {
    const playDialog = document.getElementById('play-dialog');
    const castDialog = document.getElementById('cast-dialog');
    const studioDialog = document.getElementById('studio-dialog');

    document.getElementById('open-play-top')?.addEventListener('click', () => playDialog?.showModal());
    document.getElementById('open-play-finale')?.addEventListener('click', () => playDialog?.showModal());
    document.getElementById('open-cast-top')?.addEventListener('click', () => castDialog?.showModal());
    document.getElementById('open-cast-finale')?.addEventListener('click', () => castDialog?.showModal());
    document.getElementById('open-studio-finale')?.addEventListener('click', () => studioDialog?.showModal());

    document.getElementById('brand-home')?.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: forceReducedMotion ? 'auto' : 'smooth' });
    });

    langToggleEl?.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'zh' : 'en');
    });

    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.closest('dialog')?.close();
      });
    });

    document.querySelectorAll('dialog.modal-dialog').forEach((dlg) => {
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close();
      });
    });
  }

  function collectQATextBoxes() {
    const boxes = [];
    const candidates = [
      ...document.querySelectorAll('.scene.is-active .cover-title'),
      ...document.querySelectorAll('.scene.is-active .cover-sub'),
      ...document.querySelectorAll('.scene.is-active .beat-heading'),
      ...document.querySelectorAll('.scene.is-active .beat-body'),
      ...document.querySelectorAll('.scene.is-active .finale-actions button'),
    ];
    if (headerEl?.classList.contains('is-visible')) {
      candidates.push(...headerEl.querySelectorAll('a, button'));
    }

    candidates.forEach((el) => {
      const style = window.getComputedStyle(el);
      if (style.visibility === 'hidden' || parseFloat(style.opacity) < 0.1) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 4 || rect.height < 4) return;
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const label = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
      boxes.push({
        label,
        color: style.color,
        fontSize: parseFloat(style.fontSize),
        fontWeight: style.fontWeight,
        x0: Math.max(0, Math.round(rect.left)),
        y0: Math.max(0, Math.round(rect.top)),
        x1: Math.min(window.innerWidth, Math.round(rect.right)),
        y1: Math.min(window.innerHeight, Math.round(rect.bottom)),
      });
    });

    window.__QA_TEXT_BOXES__ = boxes;
  }

  function waitForBeatZeroImages() {
    const imgs = Array.from(document.querySelectorAll('.scene[data-scene="0"] img'));
    const waits = imgs.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete && img.naturalWidth > 0) return resolve();
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        })
    );
    const timeout = new Promise((resolve) => setTimeout(resolve, 4500));
    return Promise.race([Promise.all(waits), timeout]);
  }

  async function boot() {
    applyLanguage(currentLang);
    setupDialogs();
    setupScrollAndPointer();
    renderAtProgress(currentP);

    if (isScreenshot) {
      if (loaderEl) loaderEl.style.display = 'none';
      const activeImgs = Array.from(document.querySelectorAll('.scene.is-active img'));
      await Promise.all(
        activeImgs.map(
          (img) =>
            new Promise((resolve) => {
              if (img.complete && img.naturalWidth > 0) return resolve();
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            })
        )
      );
      await document.fonts.ready;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          collectQATextBoxes();
          document.body.id = 'screenshot-ready';
        });
      });
    } else {
      await waitForBeatZeroImages();
      loaderEl?.classList.add('is-hidden');
      requestAnimationFrame(tick);
    }
  }

  boot();
})();
