'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DOCS_BASE_URL = 'https://na0aaooq.github.io/kotoba-uke-mimamori-for-x';
const SERVICE_PDF_PATH = 'assets/pdf/kotoba-uke-mimamori-introduction.pdf';
const STORE_LISTING_DRAFT_PATH = 'store-listing-draft.md';
const MANUAL_MODAL_SCRIPT_PATH = 'assets/js/manual-image-modal.js';
const THEME_SWITCHER_SCRIPT_PATH = 'assets/js/theme-switcher.js';
const CUSHION_GUIDANCE_DESIGN_PATH = 'design/cushion-guidance.md';
const DEVELOPMENT_ONLY_PACKAGE_ITEMS = Object.freeze([
  '.git',
  '.github',
  'node_modules',
  'tests',
  'docs',
  'design',
  'tools',
  'README.md',
  'AGENTS.md',
  'package.json',
  'package-lock.json',
  'biome.json',
  'LICENSE',
  'kotoba-uke-mimamori-icon.png',
  '.DS_Store'
]);
const CHROME_WEB_STORE_URL =
  'https://chromewebstore.google.com/detail/ofmmdbihaocmkboehlejndjagahcfpfm?utm_source=item-share-cb';
const GITHUB_REPOSITORY_URL = 'https://github.com/na0AaooQ/kotoba-uke-mimamori-for-x';
const JA_MANUAL_IMAGES = Object.freeze([
  './assets/img/manual/005_manual-popup-ja-off.jpeg',
  './assets/img/manual/011_manual-show-content-ja.png',
  './assets/img/manual/019_manual-add-extensions-ja.png',
  './assets/img/manual/020_manual-add-extensions-ja.png',
  './assets/img/manual/021_manual-add-extensions-ja.png',
  './assets/img/manual/022_manual-add-extensions-ja.png',
  './assets/img/manual/025_manual-add-extensions-ja.png',
  './assets/img/manual/028_manual-add-extensions-ja.png',
  './assets/img/manual/029_manual-popup-ja-off-auto.png',
  './assets/img/manual/030_manual-popup-ja-on-lang-select.png',
  './assets/img/manual/031_manual-popup-ja-on-ja.png',
  './assets/img/manual/032_manual-cushion-ja.png',
  './assets/img/manual/033_manual-collapsed-ja.png',
  './assets/img/manual/037_manual-option-ja.png',
  './assets/img/manual/039_manual-option-distance-terms-ja.png'
]);
const EN_MANUAL_IMAGES = Object.freeze([
  '../assets/img/manual/016_manual-show-content-en.png',
  '../assets/img/manual/019_manual-add-extensions-ja.png',
  '../assets/img/manual/020_manual-add-extensions-ja.png',
  '../assets/img/manual/021_manual-add-extensions-ja.png',
  '../assets/img/manual/022_manual-add-extensions-ja.png',
  '../assets/img/manual/025_manual-add-extensions-ja.png',
  '../assets/img/manual/028_manual-add-extensions-ja.png',
  '../assets/img/manual/029_manual-popup-ja-off-auto.png',
  '../assets/img/manual/034_manual-popup-ja-on-en.png',
  '../assets/img/manual/035_manual-cushion-en.png',
  '../assets/img/manual/036_manual-collapsed-en.png',
  '../assets/img/manual/038_manual-option-en.png',
  '../assets/img/manual/040_manual-option-distance-terms-en.png'
]);
const MANUAL_ASSET_FILES = Object.freeze([
  'assets/img/manual/001_manual-load-extension.jpeg',
  'assets/img/manual/002_manual-load-extension.png',
  'assets/img/manual/003_manual-load-extension.png',
  'assets/img/manual/004_manual-load-extension.png',
  'assets/img/manual/005_manual-popup-ja-off.jpeg',
  'assets/img/manual/007_manual-popup-ja-on.jpeg',
  'assets/img/manual/008_manual-popup-ja-on-more.png',
  'assets/img/manual/010_manual-collapsed-ja.png',
  'assets/img/manual/011_manual-show-content-ja.png',
  'assets/img/manual/014_manual-cushion-en.png',
  'assets/img/manual/016_manual-show-content-en.png',
  'assets/img/manual/017_manual-cushion-ja-bigsize.png',
  'assets/img/manual/018_manual-cushion-ja-bigsize.png',
  'assets/img/manual/019_manual-add-extensions-ja.png',
  'assets/img/manual/020_manual-add-extensions-ja.png',
  'assets/img/manual/021_manual-add-extensions-ja.png',
  'assets/img/manual/022_manual-add-extensions-ja.png',
  'assets/img/manual/025_manual-add-extensions-ja.png',
  'assets/img/manual/028_manual-add-extensions-ja.png',
  'assets/img/manual/029_manual-popup-ja-off-auto.png',
  'assets/img/manual/030_manual-popup-ja-on-lang-select.png',
  'assets/img/manual/031_manual-popup-ja-on-ja.png',
  'assets/img/manual/032_manual-cushion-ja.png',
  'assets/img/manual/033_manual-collapsed-ja.png',
  'assets/img/manual/034_manual-popup-ja-on-en.png',
  'assets/img/manual/035_manual-cushion-en.png',
  'assets/img/manual/036_manual-collapsed-en.png',
  'assets/img/manual/037_manual-option-ja.png',
  'assets/img/manual/038_manual-option-en.png',
  'assets/img/manual/039_manual-option-distance-terms-ja.png',
  'assets/img/manual/040_manual-option-distance-terms-en.png'
]);
const STEP8_MANUAL_ASSET_FILES = Object.freeze([
  'assets/img/manual/029_manual-popup-ja-off-auto.png',
  'assets/img/manual/030_manual-popup-ja-on-lang-select.png',
  'assets/img/manual/031_manual-popup-ja-on-ja.png',
  'assets/img/manual/032_manual-cushion-ja.png',
  'assets/img/manual/033_manual-collapsed-ja.png',
  'assets/img/manual/034_manual-popup-ja-on-en.png',
  'assets/img/manual/035_manual-cushion-en.png',
  'assets/img/manual/036_manual-collapsed-en.png',
  'assets/img/manual/037_manual-option-ja.png',
  'assets/img/manual/038_manual-option-en.png'
]);
const STORE_LISTING_SCREENSHOT_CANDIDATES = Object.freeze([
  'docs/assets/img/manual/017_manual-cushion-ja-bigsize.png',
  'docs/assets/img/manual/010_manual-collapsed-ja.png',
  'docs/assets/img/manual/007_manual-popup-ja-on.jpeg',
  'docs/assets/img/manual/008_manual-popup-ja-on-more.png',
  'docs/assets/img/manual/014_manual-cushion-en.png'
]);
const PAGE_PAIRS = Object.freeze([
  {
    name: 'about',
    jaPath: 'about.html',
    enPath: 'en/about.html',
    jaToEn: './en/about.html',
    enToJa: '../about.html'
  },
  {
    name: 'privacy',
    jaPath: 'privacy.html',
    enPath: 'en/privacy.html',
    jaToEn: './en/privacy.html',
    enToJa: '../privacy.html'
  },
  {
    name: 'manual',
    jaPath: 'manual.html',
    enPath: 'en/manual.html',
    jaToEn: './en/manual.html',
    enToJa: '../manual.html'
  },
  {
    name: 'disclaimer',
    jaPath: 'disclaimer.html',
    enPath: 'en/disclaimer.html',
    jaToEn: './en/disclaimer.html',
    enToJa: '../disclaimer.html'
  }
]);
const JAPANESE_PAGE_PATHS = Object.freeze([
  'about.html',
  'privacy.html',
  'disclaimer.html',
  'manual.html'
]);
const ENGLISH_PAGE_PATHS = Object.freeze([
  'en/about.html',
  'en/privacy.html',
  'en/disclaimer.html',
  'en/manual.html'
]);
const JAPANESE_DOCS_NAV_LINKS = Object.freeze([
  '<a href="./about.html" target="_blank" rel="noopener noreferrer">本拡張機能について</a>',
  '<a href="./privacy.html" target="_blank" rel="noopener noreferrer">プライバシーポリシー</a>',
  '<a href="./disclaimer.html" target="_blank" rel="noopener noreferrer">免責事項</a>',
  '<a href="./manual.html" target="_blank" rel="noopener noreferrer">拡張機能の使い方</a>',
  '<a href="./protect-your-heart.html" target="_blank" rel="noopener noreferrer">ことばうけみまもりで心を守る使い方</a>'
]);
const ENGLISH_DOCS_NAV_LINKS = Object.freeze([
  '<a href="./about.html" target="_blank" rel="noopener noreferrer">About this extension</a>',
  '<a href="./privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a>',
  '<a href="./disclaimer.html" target="_blank" rel="noopener noreferrer">Disclaimer</a>',
  '<a href="./manual.html" target="_blank" rel="noopener noreferrer">How to Use</a>',
  '<a href="./protect-your-heart.html" target="_blank" rel="noopener noreferrer">How to Protect Your Peace of Mind</a>'
]);
const PROTECT_YOUR_HEART_SECTION_IDS = Object.freeze([
  'when-cushion-appears',
  'deciding-whether-to-view',
  'choices-available-now',
  'repeated-contact',
  'x-safety-features',
  'hesitating-about-muting-or-blocking',
  'fear-or-immediate-danger',
  'extension-role',
  'x-help-and-related-pages'
]);
const X_HELP_URLS = Object.freeze([
  'https://help.x.com/ja/using-x/x-mute',
  'https://help.x.com/ja/using-x/blocking-and-unblocking-accounts',
  'https://help.x.com/ja/using-x/direct-messages',
  'https://help.x.com/ja/safety-and-security/report-a-post',
  'https://help.x.com/ja/rules-and-policies/x-report-violation',
  'https://help.x.com/ja/rules-and-policies/abusive-behavior',
  'https://help.x.com/ja/rules-and-policies/hateful-conduct-policy'
]);
const ENGLISH_X_HELP_URLS = Object.freeze([
  'https://help.x.com/en/using-x/x-mute',
  'https://help.x.com/using-twitter/blocking-and-unblocking-accounts',
  'https://help.x.com/en/using-x/direct-messages',
  'https://help.x.com/en/safety-and-security/report-a-post',
  'https://help.x.com/en/rules-and-policies/x-report-violation',
  'https://help.x.com/en/rules-and-policies/abusive-behavior',
  'https://help.x.com/en/rules-and-policies/hateful-conduct-policy'
]);

function runTests() {
  for (const page of PAGE_PAIRS) {
    testJapanesePageMetadataAndLanguageSwitcher(page);
    testEnglishPageMetadataAndLanguageSwitcher(page);
  }

  testDocsThemeSwitcher();
  testServicePdfLinks();
  testManualImagesAndAltText();
  testManualAssetsExist();
  testManualImageModal();
  testChromeWebStoreManual();
  testStep8ManualImageUpdates();
  testDisclaimers();
  testDocsNavigation();
  testGitHubRepositoryLinks();
  testStoreListingDraft();
  testManualSensitivityDescriptions();
  testUiLanguageDocumentation();
  testCushionGuidanceDocumentation();
  testReadmePackageListsMatchPackageScript();
  testDistanceTermsManualAndPrivacyDocumentation();
  testRuleBasedExplanation();
  testNotPurposeStatements();
  testDocsDoNotExposeInternalRuleIds();
  testProtectYourHeartGuide();
  testEnglishProtectYourHeartGuide();
  testDocumentLastUpdatedDates();
  testProtectYourHeartEntryLinks();
  testNavigationAccessibilityAndAboutV2();
  testDemoVideoDocumentation();
  testUsAvailabilityDocumentation();

  console.log('All docs tests passed.');
}

function testJapanesePageMetadataAndLanguageSwitcher(page) {
  const html = readDoc(page.jaPath);
  const canonicalUrl = `${DOCS_BASE_URL}/${page.jaPath}`;
  const englishUrl = `${DOCS_BASE_URL}/${page.enPath}`;

  assert.match(html, /<html lang="ja">/);
  assertIncludesMetadata(html, canonicalUrl, canonicalUrl, englishUrl);
  assertLanguageSwitcher(html, page.jaToEn, '日本語', 'English');
}

function testEnglishPageMetadataAndLanguageSwitcher(page) {
  const html = readDoc(page.enPath);
  const japaneseUrl = `${DOCS_BASE_URL}/${page.jaPath}`;
  const canonicalUrl = `${DOCS_BASE_URL}/${page.enPath}`;

  assert.match(html, /<html lang="en">/);
  assertIncludesMetadata(html, canonicalUrl, japaneseUrl, canonicalUrl);
  assertLanguageSwitcher(html, page.enToJa, 'English', '日本語');
}

function assertIncludesMetadata(html, canonicalUrl, japaneseUrl, englishUrl) {
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<meta\s+name="description"/);
  assert.ok(html.includes(`rel="canonical"`));
  assert.ok(html.includes(`href="${canonicalUrl}"`));
  assert.ok(html.includes(`hreflang="ja"`));
  assert.ok(html.includes(`href="${japaneseUrl}"`));
  assert.ok(html.includes(`hreflang="en"`));
  assert.ok(html.includes(`href="${englishUrl}"`));
}

function assertLanguageSwitcher(html, targetPath, selectedLabel, alternateLabel) {
  assert.ok(html.includes('class="language-switcher"'));
  assert.ok(html.includes('for="language-select"'));
  assert.ok(html.includes('id="language-select"'));
  assert.ok(html.includes('aria-label='));
  assert.ok(html.includes('onchange="if (this.value) window.location.href = this.value;"'));
  assert.ok(html.includes(`value="${targetPath}"`));
  assert.ok(html.includes(`selected>${selectedLabel}</option>`));
  assert.ok(html.includes(alternateLabel));
}

function testDocsThemeSwitcher() {
  for (const page of PAGE_PAIRS) {
    assertThemeToggle(readDoc(page.jaPath), `./${THEME_SWITCHER_SCRIPT_PATH}`, {
      ariaLabel: 'ダークモードに切り替える',
      label: '🌙 ダークモード'
    });
    assertThemeToggle(readDoc(page.enPath), `../${THEME_SWITCHER_SCRIPT_PATH}`, {
      ariaLabel: 'Switch to dark mode',
      label: '🌙 Dark mode'
    });
  }

  const sharedStyles = readDoc('assets/css/style.css');
  assert.ok(sharedStyles.includes(":root[data-theme='dark']"));
  assert.ok(sharedStyles.includes('@media (prefers-color-scheme: dark)'));
  assert.ok(sharedStyles.includes('.theme-switcher'));
  assert.ok(sharedStyles.includes('.quick-guide'));

  const jaPrivacy = readDoc('privacy.html');
  const enPrivacy = readDoc('en/privacy.html');
  assert.ok(jaPrivacy.includes('localStorage'));
  assert.ok(jaPrivacy.includes('Cookieやアクセス解析も使用しません'));
  assert.ok(jaPrivacy.includes('閲覧履歴、閲覧URL'));
  assert.ok(enPrivacy.includes('localStorage'));
  assert.match(enPrivacy, /theme feature does not use cookies or analytics/u);
  assert.match(enPrivacy, /browsing history,\s+pages or URLs viewed/u);
}

function assertThemeToggle(html, scriptPath, labels) {
  assert.ok(html.includes(`src="${scriptPath}"`));
  assert.ok(html.includes('class="page-preferences"'));
  assert.ok(html.includes('class="theme-switcher"'));
  assert.ok(html.includes('class="theme-switcher__button"'));
  assert.ok(html.includes('data-theme-toggle'));
  assert.ok(html.includes(`aria-label="${labels.ariaLabel}"`));
  assert.ok(html.includes(`>${labels.label}</button>`));
  assert.equal(html.includes('data-theme-select'), false);
  assert.ok(html.indexOf('class="theme-switcher"') < html.indexOf('class="language-switcher"'));
}

function testServicePdfLinks() {
  const jaAbout = readDoc('about.html');
  const jaPrivacy = readDoc('privacy.html');
  const enAbout = readDoc('en/about.html');
  const enPrivacy = readDoc('en/privacy.html');

  assertPdfLink(jaAbout, `./${SERVICE_PDF_PATH}`, 'サービス説明資料PDFを見る');
  assertPdfLink(jaPrivacy, `./${SERVICE_PDF_PATH}`, 'サービス説明資料PDFを見る');
  assertPdfLink(enAbout, `../${SERVICE_PDF_PATH}`, 'View the service introduction PDF');
  assertPdfLink(enPrivacy, `../${SERVICE_PDF_PATH}`, 'View the service introduction PDF');
}

function testGitHubRepositoryLinks() {
  for (const page of PAGE_PAIRS) {
    assertGitHubRepositoryLink(
      readDoc(page.jaPath),
      'ことばうけみまもりのGitHubリポジトリを表示する'
    );
    assertGitHubRepositoryLink(readDoc(page.enPath), 'View source code on GitHub');
  }

  const sharedStyles = readDoc('assets/css/style.css');
  assert.ok(sharedStyles.includes('.github-repository-link'));
}

function assertGitHubRepositoryLink(html, label) {
  assert.ok(html.includes('class="github-repository-link"'));
  assert.ok(
    html.includes(
      `<a href="${GITHUB_REPOSITORY_URL}" target="_blank" rel="noopener noreferrer">${label}</a>`
    )
  );
}

function testManualImagesAndAltText() {
  const jaManual = readDoc('manual.html');
  const enManual = readDoc('en/manual.html');

  for (const imageSrc of JA_MANUAL_IMAGES) {
    assertImageWithAlt(jaManual, imageSrc);
  }

  for (const imageSrc of EN_MANUAL_IMAGES) {
    assertImageWithAlt(enManual, imageSrc);
  }
}

function testManualAssetsExist() {
  const pdfPath = path.join(__dirname, '..', 'docs', SERVICE_PDF_PATH);
  assert.equal(fs.existsSync(pdfPath), true);

  for (const assetPath of MANUAL_ASSET_FILES) {
    const filePath = path.join(__dirname, '..', 'docs', assetPath);
    assert.equal(fs.existsSync(filePath), true);
    assert.ok(fs.statSync(filePath).size > 0);
  }

  for (const assetPath of STEP8_MANUAL_ASSET_FILES) {
    const filePath = path.join(__dirname, '..', 'docs', assetPath);

    assert.equal(path.extname(assetPath), '.png');
    assert.ok(fs.statSync(filePath).size > 0);
  }
}

function testManualImageModal() {
  const jaManual = readDoc('manual.html');
  const enManual = readDoc('en/manual.html');
  const modalScript = readDoc(MANUAL_MODAL_SCRIPT_PATH);
  const sharedStyles = readDoc('assets/css/style.css');

  assert.ok(jaManual.includes(`<script src="./${MANUAL_MODAL_SCRIPT_PATH}"></script>`));
  assert.ok(enManual.includes(`<script src="../${MANUAL_MODAL_SCRIPT_PATH}"></script>`));

  assert.ok(modalScript.includes("document.querySelectorAll('.manual-figure img')"));
  assert.ok(modalScript.includes("document.createElement('dialog')"));
  assert.ok(modalScript.includes('dialog.showModal()'));
  assert.ok(modalScript.includes('dialog.close()'));
  assert.ok(modalScript.includes("closeButton.textContent = '×'"));
  assert.ok(modalScript.includes("dialog.addEventListener('click', closeModal)"));
  assert.ok(modalScript.includes("dialog.addEventListener('cancel'"));
  assert.ok(modalScript.includes("event.key !== 'Enter'"));
  assert.ok(modalScript.includes("event.key !== ' '"));
  assert.ok(modalScript.includes("event.key === 'Escape'"));

  assert.ok(sharedStyles.includes('.image-modal'));
  assert.ok(sharedStyles.includes('.image-modal::backdrop'));
  assert.ok(sharedStyles.includes('.image-modal__close'));
  assert.ok(sharedStyles.includes('.image-modal__image'));
}

function testChromeWebStoreManual() {
  const jaManual = readDoc('manual.html');
  const enManual = readDoc('en/manual.html');

  assert.ok(jaManual.includes(CHROME_WEB_STORE_URL));
  assert.ok(jaManual.includes('1. Chrome ウェブストアから拡張機能を追加する'));
  assert.ok(jaManual.includes('「Chrome に追加」'));
  assert.ok(jaManual.includes('「インストールに進む」'));
  assert.ok(jaManual.includes('「拡張機能を追加」'));
  assert.equal(jaManual.includes('公開前の手動確認版'), false);
  assert.equal(jaManual.includes('パッケージ化されていない拡張機能'), false);

  assert.ok(enManual.includes(CHROME_WEB_STORE_URL));
  assert.ok(enManual.includes('1. Add the extension from the Chrome Web Store'));
  assert.ok(enManual.includes('&quot;Add to Chrome&quot;'));
  assert.ok(enManual.includes('&quot;Continue to install&quot;'));
  assert.ok(enManual.includes('&quot;Add extension&quot;'));
  assert.equal(/pre-release/iu.test(enManual), false);
  assert.equal(/Load unpacked/iu.test(enManual), false);
  assert.equal(/Developer mode/iu.test(enManual), false);

  const jaStoreFigures = [
    ['./assets/img/manual/019_manual-add-extensions-ja.png', '「Chrome に追加」をクリックします。'],
    [
      './assets/img/manual/020_manual-add-extensions-ja.png',
      '「インストールに進む」をクリックします。'
    ],
    [
      './assets/img/manual/021_manual-add-extensions-ja.png',
      '「拡張機能を追加」をクリックします。'
    ],
    [
      './assets/img/manual/022_manual-add-extensions-ja.png',
      'ことばうけみまもりが追加されたことを確認します。'
    ],
    [
      './assets/img/manual/025_manual-add-extensions-ja.png',
      'ことばうけみまもりをピン留めします。'
    ],
    [
      './assets/img/manual/029_manual-popup-ja-off-auto.png',
      '初期状態のOFFと表示言語「自動」を確認します。'
    ],
    [
      './assets/img/manual/031_manual-popup-ja-on-ja.png',
      '表示言語「日本語」と必要な表示されやすさを選びます。'
    ],
    [
      './assets/img/manual/032_manual-cushion-ja.png',
      '表現の強さの目安と検知された表現の傾向を確認し、読むか、今は見ないかを選べます。'
    ],
    [
      './assets/img/manual/033_manual-collapsed-ja.png',
      '本文のぼかしを維持したまま、投稿から離れることや距離を取る方法を確認でき、必要ならあとから内容を表示できます。'
    ],
    [
      './assets/img/manual/028_manual-add-extensions-ja.png',
      '「内容を表示する」をクリックすると、投稿本文を確認できます。'
    ]
  ];
  const enStoreFigures = [
    ['../assets/img/manual/019_manual-add-extensions-ja.png', 'Click &quot;Add to Chrome&quot;.'],
    [
      '../assets/img/manual/020_manual-add-extensions-ja.png',
      'click &quot;Continue to install&quot;.'
    ],
    ['../assets/img/manual/021_manual-add-extensions-ja.png', 'click &quot;Add extension&quot;.'],
    [
      '../assets/img/manual/022_manual-add-extensions-ja.png',
      'Confirm that the extension was added to Chrome.'
    ],
    [
      '../assets/img/manual/025_manual-add-extensions-ja.png',
      'pin Kotoba Uke Mimamori to the toolbar.'
    ],
    [
      '../assets/img/manual/029_manual-popup-ja-off-auto.png',
      'review the initial OFF state and Auto display language.'
    ],
    [
      '../assets/img/manual/034_manual-popup-ja-on-en.png',
      'Turn the extension ON, select English, and choose the sensitivity you prefer.'
    ],
    [
      '../assets/img/manual/035_manual-cushion-en.png',
      'Confirm the guidance and choose whether to show the content or not read it now.'
    ],
    [
      '../assets/img/manual/036_manual-collapsed-en.png',
      'The post remains blurred while options for leaving the post or taking some distance are shown, and Show content remains available for later.'
    ],
    [
      '../assets/img/manual/028_manual-add-extensions-ja.png',
      'Choose &quot;Show content&quot; to view the post text.'
    ]
  ];

  assertStoreFigureOrderAndCaptions(jaManual, jaStoreFigures);
  assertStoreFigureOrderAndCaptions(enManual, enStoreFigures);
}

function testStep8ManualImageUpdates() {
  const jaManual = readDoc('manual.html');
  const enManual = readDoc('en/manual.html');
  const japaneseVersionNote =
    '※画面内のバージョン番号は画面撮影時点のものです。バージョン番号の違いは操作方法に影響ありません。';
  const englishVersionNote =
    'Note: The version number shown in screenshots reflects the version at the time of capture and does not affect these instructions.';
  const japaneseManualDate = '最終更新日：<time datetime="2026-12-14">2026年12月14日</time>';
  const englishManualDate = 'Last updated: <time datetime="2026-12-14">December 14, 2026</time>';

  assertOrderedIncludes(jaManual, [
    './assets/img/manual/029_manual-popup-ja-off-auto.png',
    './assets/img/manual/030_manual-popup-ja-on-lang-select.png',
    './assets/img/manual/031_manual-popup-ja-on-ja.png'
  ]);
  assertIncludesAll(jaManual, [
    './assets/img/manual/032_manual-cushion-ja.png',
    './assets/img/manual/033_manual-collapsed-ja.png',
    './assets/img/manual/037_manual-option-ja.png'
  ]);
  assertIncludesAll(enManual, [
    '../assets/img/manual/029_manual-popup-ja-off-auto.png',
    '../assets/img/manual/034_manual-popup-ja-on-en.png',
    '../assets/img/manual/035_manual-cushion-en.png',
    '../assets/img/manual/036_manual-collapsed-en.png',
    '../assets/img/manual/038_manual-option-en.png'
  ]);

  assert.equal(countOccurrences(jaManual, japaneseVersionNote), 1);
  assert.equal(countOccurrences(enManual, englishVersionNote), 1);
  assert.equal(countOccurrences(jaManual, japaneseManualDate), 1);
  assert.equal(countOccurrences(enManual, englishManualDate), 1);
  assert.ok(
    jaManual.includes(
      '<a href="https://na0aaooq.github.io/kotoba-uke-mimamori-for-x/protect-your-heart.html" target="_blank" rel="noopener noreferrer">心を守る使い方を見る</a>'
    )
  );
  assert.ok(
    enManual.includes(
      '<a href="https://na0aaooq.github.io/kotoba-uke-mimamori-for-x/en/protect-your-heart.html" target="_blank" rel="noopener noreferrer">Learn more about protecting your peace of mind</a>'
    )
  );
  assert.ok(enManual.includes('<h2>4. Review detailed settings</h2>'));
  assert.ok(enManual.includes('Select &quot;Open detailed settings&quot; in the popup'));
  assert.ok(
    enManual.includes(
      'The display language is shared by the popup, options page, and cushions on X.'
    )
  );

  assert.equal(jaManual.includes('017_manual-cushion-ja-bigsize.png'), false);
  assert.equal(jaManual.includes('018_manual-cushion-ja-bigsize.png'), false);

  assertManualImageSourcesExist(jaManual, 'manual.html');
  assertManualImageSourcesExist(enManual, 'en/manual.html');
}

function testDisclaimers() {
  const jaDisclaimer = readDoc('disclaimer.html');
  const enDisclaimer = readDoc('en/disclaimer.html');

  assert.ok(jaDisclaimer.includes('最終更新日：<time datetime="2026-12-13">2026年12月13日</time>'));
  assert.equal(jaDisclaimer.includes('最終更新：2026年6月'), false);
  assert.ok(jaDisclaimer.includes('ブラウザ内の固定ルールによる判定'));
  assert.ok(jaDisclaimer.includes('正確性、完全性、有用性を保証するものではありません'));
  assert.ok(jaDisclaimer.includes('法令上責任を免れない場合を除きます'));
  assert.ok(jaDisclaimer.includes('X Corp.または関連会社が提供、承認、保証するものではありません'));

  assert.ok(
    enDisclaimer.includes('Last updated: <time datetime="2026-12-13">December 13, 2026</time>')
  );
  assert.equal(enDisclaimer.includes('Last updated: June 2026'), false);
  assert.ok(enDisclaimer.includes('fixed rule-based checks'));
  assert.ok(enDisclaimer.includes('does not guarantee the accuracy, completeness, or usefulness'));
  assert.ok(enDisclaimer.includes('except where liability cannot be'));
  assert.ok(enDisclaimer.includes('not provided, approved, or'));
}

function testDocsNavigation() {
  for (const page of PAGE_PAIRS) {
    assertOrderedIncludes(readDoc(page.jaPath), JAPANESE_DOCS_NAV_LINKS);
    assertOrderedIncludes(readDoc(page.enPath), ENGLISH_DOCS_NAV_LINKS);
  }

  assertOrderedIncludes(readDoc('protect-your-heart.html'), JAPANESE_DOCS_NAV_LINKS);
}

function testStoreListingDraft() {
  const draft = readDoc(STORE_LISTING_DRAFT_PATH);

  assert.ok(draft.includes('ことばうけみまもり｜Xことばに心のワンクッション'));
  assert.ok(draft.includes('Kotoba Uke Mimamori'));
  assert.ok(!draft.includes('THIS EXTENSION IS FOR BETA TESTING'));
  assert.ok(!draft.includes('BETA'));
  assert.ok(draft.includes('権限説明'));
  assert.ok(draft.includes('Permission explanation'));
  assert.ok(draft.includes('審査向け補足説明'));
  assert.ok(draft.includes('Review notes'));
  assert.ok(draft.includes('スクリーンショット候補'));
  assert.ok(draft.includes('storage'));
  assert.ok(draft.includes('enabled'));
  assert.ok(draft.includes('cushionSensitivity'));
  assert.ok(draft.includes('uiLanguage'));

  for (const screenshotPath of STORE_LISTING_SCREENSHOT_CANDIDATES) {
    assert.ok(draft.includes(screenshotPath));
  }
}

function testManualSensitivityDescriptions() {
  const jaManual = readDoc('manual.html');
  const enManual = readDoc('en/manual.html');

  assertOrderedIncludes(jaManual, [
    '「少なめ」「標準」「多め」からワンクッションの表示されやすさを選べます。',
    'class="manual-sensitivity-list"',
    '少なめ: 強い表現を中心に表示します。',
    '標準: 通常の設定です。',
    '多め: 少し軽めのリスク表現にも表示されやすくします。'
  ]);

  assertOrderedIncludes(enManual, [
    'You can choose the cushion display sensitivity from Low, Standard, or High.',
    'class="manual-sensitivity-list"',
    'Low: Shows cushions mainly for stronger expressions.',
    'Standard: The usual setting.',
    'High: Shows cushions more easily, including for slightly lighter risk expressions.'
  ]);
}

function testUiLanguageDocumentation() {
  const jaManual = readDoc('manual.html');
  const enManual = readDoc('en/manual.html');
  const jaPrivacy = readDoc('privacy.html');
  const enPrivacy = readDoc('en/privacy.html');

  assertIncludesAll(jaManual, [
    '「自動」「日本語」「English」から表示言語を選べます。',
    'ChromeのUI言語が日本語系の場合は日本語、それ以外は英語',
    'popup、オプション画面、X上のワンクッションUI',
    '「日本語」を選ぶとワンクッションUIも日本語',
    '「English」を選ぶとワンクッションUIも英語',
    'X上のワンクッションUIはXページを再読み込みした後に切り替わります。',
    '<code>uiLanguage</code>'
  ]);
  assertIncludesAll(enManual, [
    'You can choose Auto, 日本語, or English',
    'Chrome&apos;s UI language is Japanese',
    'popup, options page, and cushions shown on X',
    'Choosing\n              日本語 also shows cushions in Japanese',
    'choosing English shows them\n              in English',
    'use the new language after you reload the X page',
    '<code>uiLanguage</code>'
  ]);
  assertIncludesAll(jaPrivacy, [
    '<li>拡張機能を有効にするかどうかを示す <code>enabled</code></li>',
    '<li>ワンクッションの表示されやすさを示す <code>cushionSensitivity</code></li>',
    '<li>表示言語を示す <code>uiLanguage</code></li>',
    '<code>auto</code>、<code>ja</code>、<code>en</code>',
    '外部システムや外部サーバーへ送信しません。'
  ]);
  assertIncludesAll(enPrivacy, [
    '<li><code>enabled</code>, which indicates whether the extension is enabled</li>',
    '<li><code>cushionSensitivity</code>, which indicates how easily cushions are shown</li>',
    '<li><code>uiLanguage</code>, which indicates the display language</li>',
    '<code>auto</code>, <code>ja</code>, or <code>en</code>',
    'not sent to external systems or external servers'
  ]);
  assert.equal(jaPrivacy.includes('enabled と、ワンクッションの表示されやすさを示す'), false);
  assert.equal(
    enPrivacy.includes('The only saved settings are the extension ON/OFF setting and'),
    false
  );
}

function testCushionGuidanceDocumentation() {
  const jaManual = readDoc('manual.html');
  const enManual = readDoc('en/manual.html');
  const readme = readRepositoryFile('README.md');
  const agents = readRepositoryFile('AGENTS.md');
  const design = readRepositoryFile(CUSHION_GUIDANCE_DESIGN_PATH);

  assertIncludesAll(jaManual, [
    '表現の強さの目安',
    '検知された表現の傾向',
    '固定ルールによる補助的な情報',
    '身の安全に関わる可能性のある表現',
    '圧を感じる可能性のある表現',
    '判定結果はAIが文章の意味を理解して危険性を判断した結果ではありません',
    '投稿者の人格や悪意',
    '同じ本文に対する表現の強さの意味',
    'X（Twitter）の投稿本文を変更・削除するものではありません。'
  ]);
  assert.ok(
    jaManual.includes(
      '<a href="./protect-your-heart.html" target="_blank" rel="noopener noreferrer">'
    )
  );
  assert.equal(jaManual.includes('生の内部scoreは表示しません。'), false);

  assertIncludesAll(enManual, [
    'Expression intensity guide',
    'Detected language patterns',
    'based on fixed rules',
    'Language that may relate to personal safety',
    'Language that may feel pressuring',
    'not based on AI understanding the meaning of the post',
    'poster&apos;s personality or intent',
    'changing the cushion display sensitivity setting in Kotoba Uke Mimamori',
    'does not change or delete post text on X (Twitter).',
    '<h2 id="protect-your-heart-title">Protecting Your Peace of Mind</h2>',
    '<a href="./protect-your-heart.html" target="_blank" rel="noopener noreferrer">How to Protect Your Peace of Mind with Kotoba Uke Mimamori</a>'
  ]);
  assert.equal(enManual.includes('The underlying score is not shown.'), false);

  assertIncludesAll(readme, [
    '表現の強さの目安',
    '検知された表現の傾向',
    '生の数値 score を表示しません',
    '感度設定が変えるのは、ワンクッションを表示するかどうか',
    '[design/cushion-guidance.md](design/cushion-guidance.md)'
  ]);
  assert.equal(readme.includes('以下のような短い理由文だけを表示します。'), false);

  assertIncludesAll(agents, [
    '生の `score`',
    '生の内部カテゴリIDをユーザーへ表示しない。',
    'ホワイトリスト方式',
    '未知のキーは表示しない。',
    '「今は見ない」後',
    '危険度ゲージ',
    '引用する側の投稿と引用元投稿は独立した対象として扱い'
  ]);

  assertIncludesAll(design, [
    '## 生の数値 score を表示しない理由',
    '## 表現の強さの目安',
    '## 検知された表現の傾向',
    '## 感度設定と強さの目安の関係',
    '## AI判定ではないこと',
    '## 保存・外部送信をしない理由',
    '## 検討した代替案と見送り理由'
  ]);
}

function testReadmePackageListsMatchPackageScript() {
  const readme = readRepositoryFile('README.md');
  const packageListStart = readme.indexOf('一覧に以下が含まれていることを確認します。');
  const excludedListStart = readme.indexOf('一覧に以下が含まれていないことを確認します。');
  const excludedListEnd = readme.indexOf('\n\nZIP作成後', excludedListStart);

  assert.ok(packageListStart !== -1);
  assert.ok(excludedListStart > packageListStart);
  assert.ok(excludedListEnd > excludedListStart);

  const readmePackageItems = readMarkdownCodeList(
    readme.slice(packageListStart, excludedListStart)
  );
  const readmeExcludedItems = readMarkdownCodeList(
    readme.slice(excludedListStart, excludedListEnd)
  );
  const packageItems = readPackageItems();

  assert.deepEqual(readmePackageItems, packageItems);

  for (const developmentOnlyItem of DEVELOPMENT_ONLY_PACKAGE_ITEMS) {
    const normalizedItem = normalizePackageItem(developmentOnlyItem);

    assert.equal(readmeExcludedItems.has(normalizedItem), true);
    assert.equal(packageItems.has(normalizedItem), false);
  }
}

function testDistanceTermsManualAndPrivacyDocumentation() {
  const jaManual = readDoc('manual.html');
  const enManual = readDoc('en/manual.html');
  const jaPrivacy = readDoc('privacy.html');
  const enPrivacy = readDoc('en/privacy.html');

  assertIncludesAll(jaManual, [
    '距離を置きたい言葉',
    '1件につき2〜50文字',
    '最大30件',
    '投稿本文・リプライ・引用ポスト・リポスト内に一致する文字列',
    '正規表現や意味の検索、AIによる言葉や類義語の判定',
    '固定ルールによるワンクッションを優先',
    '問題のある登録データを削除',
    '設定全体を初期化',
    'バージョンアップを続けます',
    '保存データを変更せず、そのまま保持',
    './assets/img/manual/039_manual-option-distance-terms-ja.png',
    '「距離を置きたい言葉」の設定で2〜50文字の入力案内、日本語と英語のサンプル4件、各項目のON/OFFと削除ボタンが表示されている画面',
    '表示言語にかかわらず、登録した言葉を含む投稿にワンクッションを表示できます。画像では日本語と英語の例を登録しています。'
  ]);
  assertIncludesAll(enManual, [
    "Words you'd like some distance from",
    'Each entry must be between 2 and 50 characters',
    'up to 30 words, short phrases, or hashtags',
    'post text, a reply, a quoted post, or a repost',
    'same text anywhere in the post content',
    'regular expressions, semantic search, or AI to interpret words or synonyms',
    'fixed-rule cushion takes priority',
    'deleting only the problem data',
    'resetting it',
    'continue to receive version updates',
    'saved data is left unchanged',
    '../assets/img/manual/040_manual-option-distance-terms-en.png',
    "The Words you'd like some distance from settings showing the 2-to-50-character input guidance, four Japanese and English sample entries, each entry's ON/OFF state, and Delete buttons",
    "Registered text can trigger a cushion regardless of the extension's display language. This example includes Japanese and English entries."
  ]);
  assertIncludesAll(jaPrivacy, [
    '<code>distanceTermsSettings</code>',
    'Chromeブラウザ内で完結します',
    'どの登録語がどの投稿に一致したかという利用履歴・一致結果は保存しません',
    '<li>機能全体のON/OFF</li>',
    '<li>各登録項目のON/OFF</li>',
    '登録件数',
    '利用者の精神状態を推定しません'
  ]);
  assertIncludesAll(enPrivacy, [
    '<code>distanceTermsSettings</code>',
    'entirely within the Chrome browser',
    'which registered entry matched which post',
    '<li>The entire feature&apos;s ON/OFF setting</li>',
    '<li>Each entry&apos;s ON/OFF setting</li>',
    'number of registered entries',
    'infer your mental state'
  ]);
}

function testRuleBasedExplanation() {
  const jaAbout = readDoc('about.html');
  const enAbout = readDoc('en/about.html');

  assert.ok(jaAbout.includes('標準の固定ルールによる判定は、日本語の表現を対象'));
  assert.ok(jaAbout.includes('外部AIサーバーへ送って解析するものではありません'));
  assert.ok(jaAbout.includes('判定は完全ではありません'));
  assert.ok(jaAbout.includes('投稿本文や判定結果を収集して、ルール改善に使うことはありません'));

  assert.ok(enAbout.includes('built-in fixed rules are designed to detect Japanese expressions'));
  assert.ok(enAbout.includes('external AI server'));
  assert.ok(enAbout.includes('This detection is not perfect'));
  assert.ok(enAbout.includes('Post text and detection results are not collected'));
}

function testNotPurposeStatements() {
  const jaDocs = `${readDoc('about.html')}\n${readDoc('privacy.html')}`;
  const enDocs = `${readDoc('en/about.html')}\n${readDoc('en/privacy.html')}`;

  assert.ok(jaDocs.includes('投稿者を評価'));
  assert.ok(jaDocs.includes('自動でブロックや通報を行うこと'));
  assert.ok(jaDocs.includes('アカウント単位で危険度を判定すること'));

  assert.ok(enDocs.includes('Judge the poster'));
  assert.ok(enDocs.includes('Automatically block or report'));
  assert.ok(enDocs.includes('Rate accounts'));
}

function testDocsDoNotExposeInternalRuleIds() {
  const allDocs = [
    ...PAGE_PAIRS.flatMap((page) => [page.jaPath, page.enPath]),
    'protect-your-heart.html',
    'en/protect-your-heart.html',
    STORE_LISTING_DRAFT_PATH
  ]
    .map(readDoc)
    .join('\n');
  const forbiddenInternalSnippets = [
    'existence_denial.strong_phrase',
    'personality_attack.strong_phrase',
    'severe_insult.strong_word',
    'direct_attack.second_person',
    'direct_attack.command',
    'threat_or_harm.harm_phrase',
    'doxxing_or_privacy_risk.privacy_phrase',
    'patterns: ['
  ];

  for (const snippet of forbiddenInternalSnippets) {
    assert.equal(allDocs.includes(snippet), false);
  }
}

function testProtectYourHeartGuide() {
  const html = readDoc('protect-your-heart.html');

  assert.match(html, /<html lang="ja">/);
  assert.ok(
    html.includes('<title>ことばうけみまもりで心を守る使い方 | ことばうけみまもり</title>')
  );
  assert.ok(html.includes('<h1>ことばうけみまもりで心を守る使い方</h1>'));
  assert.ok(html.includes('「今は見ない」「届いた言葉から少し距離を置く」という選択について'));
  assert.ok(html.includes('最終更新日：<time datetime="2026-12-13">2026年12月13日</time>'));
  assert.ok(html.includes('X公式ヘルプ確認日：<time datetime="2026-07-15">2026年7月15日</time>'));
  assert.equal((html.match(/<h1>/gu) ?? []).length, 1);
  assert.ok(html.includes('class="toc" aria-labelledby="protect-your-heart-toc-title"'));
  assert.ok(html.includes('<h2 id="protect-your-heart-toc-title">目次</h2>'));
  assert.ok(html.includes('<h2>10. おわりに</h2>'));
  assert.ok(html.includes('<script src="./assets/js/theme-switcher.js"></script>'));
  assert.ok(html.includes('<link rel="stylesheet" href="./assets/css/style.css">'));
  assertThemeToggle(html, `./${THEME_SWITCHER_SCRIPT_PATH}`, {
    ariaLabel: 'ダークモードに切り替える',
    label: '🌙 ダークモード'
  });
  assertIncludesMetadata(
    html,
    `${DOCS_BASE_URL}/protect-your-heart.html`,
    `${DOCS_BASE_URL}/protect-your-heart.html`,
    `${DOCS_BASE_URL}/en/protect-your-heart.html`
  );
  assertLanguageSwitcher(html, './en/protect-your-heart.html', '日本語', 'English');

  const quickGuide = getQuickGuide(html);
  assert.ok(quickGuide.includes('クイックガイド：ワンクッションが表示されたときにできること'));
  assert.equal(countOccurrences(quickGuide, '<li>'), 10);
  assert.ok(html.indexOf('class="quick-guide"') > html.indexOf('参考としてご覧ください。'));
  assert.ok(html.indexOf('class="quick-guide"') < html.indexOf('class="toc"'));

  for (const id of PROTECT_YOUR_HEART_SECTION_IDS) {
    assert.ok(html.includes(`href="#${id}"`));
    assert.ok(html.includes(`<section id="${id}">`));
  }

  for (const url of X_HELP_URLS) {
    assert.ok(html.includes(`href="${url}" target="_blank" rel="noopener noreferrer"`));
  }

  assertOrderedIncludes(html, [
    '<a href="./about.html" target="_blank" rel="noopener noreferrer">ことばうけみまもりについて</a>',
    '<a href="./manual.html" target="_blank" rel="noopener noreferrer">拡張機能の使い方</a>',
    '<a href="./privacy.html" target="_blank" rel="noopener noreferrer">プライバシーポリシーについて</a>',
    '<a href="./disclaimer.html" target="_blank" rel="noopener noreferrer">免責事項</a>'
  ]);

  assert.ok(
    html.includes(
      'href="https://words-watching-app.na0aaooq.com/consultation.html" target="_blank" rel="noopener noreferrer"'
    )
  );
}

function testEnglishProtectYourHeartGuide() {
  const html = readDoc('en/protect-your-heart.html');

  assert.match(html, /<html lang="en">/);
  assert.ok(
    html.includes('<title>How to Protect Your Peace of Mind with Kotoba Uke Mimamori</title>')
  );
  assert.ok(html.includes('<h1>How to Protect Your Peace of Mind with Kotoba Uke Mimamori</h1>'));
  assert.ok(
    html.includes(
      'Choosing Not to Read Something Right Away, and Taking Some Distance from the Words You Receive'
    )
  );
  assert.ok(html.includes('Last updated: <time datetime="2026-12-13">December 13, 2026</time>'));
  assert.ok(
    html.includes('X Help Center checked on: <time datetime="2026-07-16">July 16, 2026</time>')
  );
  assert.equal((html.match(/<h1>/gu) ?? []).length, 1);
  assert.ok(html.includes('class="toc" aria-labelledby="protect-your-heart-toc-title"'));
  assert.ok(html.includes('<h2 id="protect-your-heart-toc-title">Table of Contents</h2>'));
  assert.ok(html.includes('<h2>10. Closing</h2>'));
  assert.ok(html.includes('<script src="../assets/js/theme-switcher.js"></script>'));
  assert.ok(html.includes('<link rel="stylesheet" href="../assets/css/style.css">'));
  assertThemeToggle(html, `../${THEME_SWITCHER_SCRIPT_PATH}`, {
    ariaLabel: 'Switch to dark mode',
    label: '🌙 Dark mode'
  });
  assertIncludesMetadata(
    html,
    `${DOCS_BASE_URL}/en/protect-your-heart.html`,
    `${DOCS_BASE_URL}/protect-your-heart.html`,
    `${DOCS_BASE_URL}/en/protect-your-heart.html`
  );
  assertLanguageSwitcher(html, '../protect-your-heart.html', 'English', '日本語');

  const quickGuide = getQuickGuide(html);
  assert.ok(quickGuide.includes('Quick Guide: What You Can Do When a Pause Appears'));
  assert.equal(countOccurrences(quickGuide, '<li>'), 10);

  for (const id of PROTECT_YOUR_HEART_SECTION_IDS) {
    assert.ok(html.includes(`href="#${id}"`));
    assert.ok(html.includes(`<section id="${id}">`));
  }

  for (const url of ENGLISH_X_HELP_URLS) {
    assert.ok(html.includes(`href="${url}" target="_blank" rel="noopener noreferrer"`));
  }

  assertOrderedIncludes(html, [
    '<a href="./about.html" target="_blank" rel="noopener noreferrer">About &apos;Kotoba Uke Mimamori&apos;</a>',
    '<a href="./manual.html" target="_blank" rel="noopener noreferrer">How to Use the Extension</a>',
    '<a href="./privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a>',
    '<a href="./disclaimer.html" target="_blank" rel="noopener noreferrer">Disclaimer</a>'
  ]);
  assert.equal(
    html.includes('https://words-watching-app.na0aaooq.com/en/consultation.html'),
    false
  );
  assert.equal(html.includes('support-resources'), false);
  assertOrderedIncludes(html, ENGLISH_DOCS_NAV_LINKS);
  assertGitHubRepositoryLink(html, 'View source code on GitHub');
}

function testDocumentLastUpdatedDates() {
  for (const pagePath of JAPANESE_PAGE_PATHS) {
    const html = readDoc(pagePath);
    const date = ['about.html', 'manual.html', 'privacy.html'].includes(pagePath)
      ? '最終更新日：<time datetime="2026-12-14">2026年12月14日</time>'
      : '最終更新日：<time datetime="2026-12-13">2026年12月13日</time>';

    assert.equal(countOccurrences(html, date), 1);
    assert.ok(html.indexOf(date) < html.indexOf('<main class="content-card">'));
  }

  for (const pagePath of ENGLISH_PAGE_PATHS) {
    const html = readDoc(pagePath);
    const date = ['en/about.html', 'en/manual.html', 'en/privacy.html'].includes(pagePath)
      ? 'Last updated: <time datetime="2026-12-14">December 14, 2026</time>'
      : 'Last updated: <time datetime="2026-12-13">December 13, 2026</time>';

    assert.equal(countOccurrences(html, date), 1);
    assert.ok(html.indexOf(date) < html.indexOf('<main class="content-card">'));
  }
}

function testProtectYourHeartEntryLinks() {
  for (const pagePath of JAPANESE_PAGE_PATHS) {
    const html = readDoc(pagePath);

    assert.ok(
      html.includes(
        '<a href="./protect-your-heart.html" target="_blank" rel="noopener noreferrer">ことばうけみまもりで心を守る使い方</a>'
      )
    );
  }

  for (const pagePath of ENGLISH_PAGE_PATHS) {
    assert.ok(
      readDoc(pagePath).includes(
        '<a href="./protect-your-heart.html" target="_blank" rel="noopener noreferrer">How to Protect Your Peace of Mind</a>'
      )
    );
  }
}

function testNavigationAccessibilityAndAboutV2() {
  const manualIds = [
    'store-install',
    'pin-extension',
    'popup-settings',
    'options',
    'cushion',
    'collapsed',
    'show-content',
    'troubleshooting',
    'values'
  ];
  const manualChildren = {
    options: ['distance-terms', 'distance-terms-recovery'],
    cushion: ['cushion-guidance']
  };

  for (const prefix of ['', 'en/']) {
    const protectChildren = {
      'repeated-contact': ['repeated-unwanted-dms'],
      'x-safety-features': ['mute', 'block', 'direct-messages', 'reporting'],
      'x-help-and-related-pages': [
        'visibility-and-contact',
        'reporting-and-x-rules',
        'related-pages',
        ...(prefix ? [] : ['support-resources'])
      ]
    };
    for (const [page, ids, children, tocId] of [
      ['manual.html', manualIds, manualChildren, 'manual-toc-title'],
      [
        'protect-your-heart.html',
        [...PROTECT_YOUR_HEART_SECTION_IDS, 'conclusion'],
        protectChildren,
        'protect-your-heart-toc-title'
      ]
    ]) {
      const html = readDoc(prefix + page);
      const toc = /<(?:section|nav) class="toc"[^>]*>[\s\S]*?<\/(?:section|nav)>/u.exec(html)?.[0];
      assert.ok(toc);
      const rows = [
        ...toc.matchAll(
          /<li>\s*<a href="#([^"]+)">([^<]+)<\/a>(?:\s*<ul class="toc-sublist">([\s\S]*?)<\/ul>)?\s*<\/li>/gu
        )
      ];
      if (page === 'manual.html') {
        assert.equal(rows.shift()?.[1], 'demo-video');
      }
      assert.deepEqual(
        rows.map((row) => row[1]),
        ids
      );
      for (const [index, row] of rows.entries()) {
        const id = row[1];
        const section = new RegExp(`<section id="${id}"[^>]*>([\\s\\S]*?)</section>`, 'u').exec(
          html
        )?.[1];
        assert.ok(section, `${page}: missing section ${id}`);
        assert.ok(section.includes(`<h2>${row[2]}</h2>`));
        assert.ok(row[2].startsWith(`${index + 1}. `));
        const actualChildren = [...(row[3] ?? '').matchAll(/<a href="#([^"]+)">([^<]+)<\/a>/gu)];
        assert.deepEqual(
          actualChildren.map((child) => child[1]),
          children[id] ?? []
        );
        for (const child of actualChildren) {
          assert.ok(section.includes(`<h3 id="${child[1]}">${child[2]}</h3>`));
        }
        if (id !== 'conclusion') {
          assert.match(
            section,
            new RegExp(`<p class="back-to-toc"><a href="#${tocId}">[^<]+</a></p>\\s*$`, 'u')
          );
        }
      }
      assert.equal(countOccurrences(html, `class="back-to-toc"`), 9);
      const allIds = [...html.matchAll(/\bid="([^"]+)"/gu)].map((match) => match[1]);
      assert.equal(new Set(allIds).size, allIds.length, `${prefix + page}: duplicate IDs`);
      for (const match of toc.matchAll(/href="#([^"]+)"/gu)) assert.ok(allIds.includes(match[1]));
      assert.equal(/<iframe\b|<video\b|<embed\b/iu.test(html), false);
      const scripts = [...html.matchAll(/<script\b[^>]*src="([^"]+)"/gu)].map((match) => match[1]);
      assert.deepEqual(
        scripts,
        page === 'manual.html'
          ? [
              `${prefix ? '../' : './'}assets/js/theme-switcher.js`,
              `${prefix ? '../' : './'}assets/js/demo-video.js`,
              `${prefix ? '../' : './'}assets/js/manual-image-modal.js`
            ]
          : [`${prefix ? '../' : './'}assets/js/theme-switcher.js`]
      );
      if (page === 'manual.html') {
        assert.ok(toc.includes('<a href="./protect-your-heart.html">'));
        assert.equal(
          fs.existsSync(path.join(__dirname, '..', 'docs', prefix, 'protect-your-heart.html')),
          true
        );
      } else {
        assert.ok(html.indexOf('class="quick-guide"') < html.indexOf('class="toc"'));
        assert.ok(html.includes('id="quick-guide-title"'));
        assert.ok(html.includes('id="conclusion"'));
      }
    }
    const about = readDoc(`${prefix}about.html`);
    const manual = readDoc(`${prefix}manual.html`);
    const privacy = readDoc(`${prefix}privacy.html`);
    assert.ok(about.includes('href="./manual.html#distance-terms"'));
    assert.ok(manual.includes('id="distance-terms"'));
    const features = /<section id="features">([\s\S]*?)<\/section>/u.exec(about)?.[1];
    const rules = /<section id="rules"[^>]*>([\s\S]*?)<\/section>/u.exec(about)?.[1];
    assert.ok(features);
    assert.ok(rules);
    const normalize = (value) => value.replace(/\s+/gu, ' ');
    if (prefix) {
      assertIncludesAll(normalize(features), [
        'When both the extension and the &quot;Words you&apos;d like some distance from&quot; feature are turned on, a cushion may appear before you read an eligible post that contains any of your enabled entries.',
        'This feature is not intended to judge whether the registered words are good or bad, or to judge the people who posted them.',
        'href="./manual.html#distance-terms"'
      ]);
      assertIncludesAll(normalize(rules), [
        'Separately from fixed rule-based detection, the &quot;Words you&apos;d like some distance from&quot; feature checks within your browser whether an eligible post contains any of your enabled entries.'
      ]);
      assert.equal(
        features.includes('A cushion is shown before reading posts that contain registered text.'),
        false
      );
    } else {
      assertIncludesAll(normalize(features), [
        '拡張機能と「距離を置きたい言葉」機能がONのとき、個別にONにした登録内容を含む判定対象の投稿には、読む前にワンクッションが表示される場合があります。',
        '登録した言葉や投稿者の善悪を判断するものではありません。',
        'href="./manual.html#distance-terms"'
      ]);
      assertIncludesAll(normalize(rules), [
        '「距離を置きたい言葉」機能では、固定ルールによる判定とは別に、個別にONにした登録内容が判定対象の投稿本文に含まれているかをブラウザ内で確認します。'
      ]);
      assert.equal(
        features.includes('登録した言葉を含む投稿には、読む前にワンクッションを表示します。'),
        false
      );
    }
    const privacyLabel = prefix ? 'Privacy Policy' : 'プライバシーポリシー';
    const privacySection = /<section id="privacy">[\s\S]*?<\/section>/u.exec(about)?.[0];
    assert.ok(
      privacySection?.includes(
        `<a href="./privacy.html" target="_blank" rel="noopener noreferrer">${privacyLabel}</a>`
      )
    );
    assert.ok(
      manual.includes(
        prefix
          ? 'When Kotoba Uke Mimamori is enabled, it can show a gentle cushion for posts'
          : '「ことばうけみまもり」を有効にすると、X（旧Twitter）上の心に負荷がかかる可能性のある投稿について、読むか、今は読まないかを選ぶためのワンクッションを表示できます。'
      )
    );
    assert.ok(privacy.includes('<html lang='));
    assert.equal(/<iframe\b|<video\b|<embed\b/iu.test(about), false);
    assert.deepEqual(
      [...about.matchAll(/<script\b[^>]*src="([^"]+)"/gu)].map((m) => m[1]),
      [
        `${prefix ? '../' : './'}assets/js/theme-switcher.js`,
        `${prefix ? '../' : './'}assets/js/demo-video.js`
      ]
    );
    if (prefix) {
      assertIncludesAll(about, [
        'id="protect-your-heart-title"',
        '<a href="./protect-your-heart.html">How to Protect Your Peace of Mind with Kotoba Uke Mimamori</a>',
        'fixed rule-based detection',
        'Registered words and match results are not sent to external servers',
        'post text remains blurred',
        'and their settings are stored within your browser'
      ]);
      assert.equal(about.includes('The only saved settings are'), false);
    } else {
      assertIncludesAll(about, [
        '固定ルールによる判定とは別に',
        '登録した言葉や一致結果を外部サーバーへ送信することはありません',
        '投稿本文のぼかしを維持',
        '登録した「距離を置きたい言葉」とその設定は、ブラウザ内に保存されます'
      ]);
      assert.equal(about.includes('現時点で保存する設定値は'), false);
    }
  }
}

function testDemoVideoDocumentation() {
  const videoPages = ['about.html', 'manual.html', 'en/about.html', 'en/manual.html'];
  const otherPages = [
    'privacy.html',
    'disclaimer.html',
    'protect-your-heart.html',
    'en/privacy.html',
    'en/disclaimer.html',
    'en/protect-your-heart.html'
  ];
  for (const page of [...videoPages, ...otherPages]) {
    const html = readDoc(page);
    const included = videoPages.includes(page);
    assert.equal(/<iframe\b|<video\b|<embed\b/iu.test(html), false, page);
    assert.equal(countOccurrences(html, 'id="demo-video"'), included ? 1 : 0, page);
    assert.equal(html.includes('assets/js/demo-video.js'), included, page);
    assert.equal(
      /(?:preconnect|dns-prefetch|preload|prefetch)[^>]*(?:youtube|google)/iu.test(html),
      false
    );
    assert.equal(/<img[^>]*(?:youtube|ytimg)/iu.test(html), false);
    if (!included) continue;
    const english = page.startsWith('en/');
    const tocId = page.includes('manual') ? 'manual-toc-title' : 'about-toc-title';
    assert.ok(html.indexOf('id="demo-video"') < html.indexOf('class="toc"'));
    assert.ok(html.includes(`href="#${tocId}"`));
    const heading = english ? 'Service Introduction Video' : 'サービス紹介動画';
    const description = english
      ? 'Watch this video to learn about the purpose and main features of Kotoba Uke Mimamori and see how the extension works.'
      : '「ことばうけみまもり」の目的や主な機能、実際の利用イメージを動画でご確認いただけます。';
    const videoSection = html.match(/<section id="demo-video"[^>]*>([\s\S]*?)<\/section>/u)?.[1];
    assert.ok(videoSection, page);
    assert.ok(videoSection.includes(`<h2 id="demo-video-title">${heading}</h2>`), page);
    assert.ok(videoSection.includes(`<p>${description}</p>`), page);
    const toc = html.match(/<section class="toc"[^>]*>([\s\S]*?)<\/section>/u)?.[1];
    assert.ok(toc?.includes(`<a href="#demo-video">${heading}</a>`), page);
    assert.ok(html.includes('data-video-show aria-describedby="demo-video-connection"'));
    assert.ok(html.includes('data-video-action hidden'));
    assert.ok(
      html.includes('https://youtu.be/EQ9FqL-3gOs" target="_blank" rel="noopener noreferrer"')
    );
    assert.ok(
      html.includes(
        './privacy.html#youtube-embedded-video" target="_blank" rel="noopener noreferrer"'
      )
    );
    assert.ok(html.includes(`https://policies.google.com/privacy?hl=${english ? 'en' : 'ja'}`));
    assert.ok(html.includes(english ? 'Agree and show video' : '同意して動画を表示する'));
  }
  for (const prefix of ['', 'en/']) {
    const html = readDoc(`${prefix}privacy.html`);
    assert.equal(countOccurrences(html, 'id="youtube-embedded-video"'), 1);
    const videoSection = /<h3 id="youtube-embedded-video">[\s\S]*?(?=<h3|<\/section>)/u.exec(
      html
    )?.[0];
    assert.ok(videoSection);
    const expected = prefix
      ? 'The About and How to Use pages of this public documentation website contain a service introduction video embedded using YouTube&apos;s Privacy Enhanced Mode.'
      : 'この公開資料Webサイトのサービス説明ページおよび操作マニュアルには、YouTubeのプライバシー強化モードを使用したサービス紹介動画を掲載しています。';
    const oldWording = prefix ? 'contain demo videos embedded' : '操作イメージ動画';
    assert.ok(videoSection.includes(expected));
    assert.equal(videoSection.includes(oldWording), false);
    assert.ok(html.includes('href="#youtube-embedded-video"'));
    assert.ok(html.includes('class="toc-sublist"'));
    assert.ok(html.includes('https://www.youtube.com/t/terms?hl='));
    assert.ok(html.includes('YouTube'));
  }
}

function testUsAvailabilityDocumentation() {
  for (const prefix of ['', 'en/']) {
    const en = prefix === 'en/';
    const about = readDoc(`${prefix}about.html`);
    const manual = readDoc(`${prefix}manual.html`);
    const privacy = readDoc(`${prefix}privacy.html`);
    const disclaimer = readDoc(`${prefix}disclaimer.html`);
    const protect = readDoc(`${prefix}protect-your-heart.html`);
    assertIncludesAll(
      about,
      en
        ? [
            'built-in fixed rules are designed to detect Japanese expressions',
            'changing the display language to English does not enable built-in detection of English expressions',
            'words, short phrases, or hashtags in English as well as Japanese',
            "Matching is performed regardless of the extension's display language"
          ]
        : [
            '標準の固定ルールによる判定は、日本語の表現を対象',
            '表示言語を英語に変更しても、標準の固定ルールが英語の表現に対応するわけではありません',
            '英語の言葉・短いフレーズ・ハッシュタグも登録できます',
            '表示言語にかかわらず、登録した文字列との一致を確認します'
          ]
    );
    assertIncludesAll(
      manual,
      en
        ? [
            'built-in fixed rules are designed to detect Japanese expressions',
            'Changing the display language does not change the language targeted by these rules',
            'words, short phrases, or hashtags in English as well as Japanese',
            'Existing entries cannot be edited directly',
            'delete the existing entry and then register the new text',
            "Text matching for “Words you'd like some distance from” does not use regular expressions, semantic search, or AI"
          ]
        : [
            '標準の固定ルールによる判定は日本語の表現を対象',
            '表示言語を変更しても判定対象言語は変わりません',
            '英語の言葉・短いフレーズ・ハッシュタグも登録できます',
            '登録済みの言葉を直接編集することはできません',
            '対象の言葉を削除してから、新しい言葉を登録',
            '「距離を置きたい言葉」の一致確認では、正規表現'
          ]
    );
    assertIncludesAll(
      disclaimer,
      en
        ? [
            'fixed rule-based checks and text matching',
            'built-in fixed rules are designed to detect Japanese expressions',
            'does not judge their meaning or harmfulness'
          ]
        : [
            '固定ルールによる判定や、利用者さまが登録した',
            '標準の固定ルールは日本語の表現を対象',
            '言葉の意味や危険性を判断するものではありません'
          ]
    );
    assertIncludesAll(
      protect,
      en
        ? [
            'fixed rules and text matching against your registered',
            'These checks are intended only as supportive measures',
            'If there is an immediate threat to your life or physical safety, contact your local emergency services.'
          ]
        : [
            '固定ルールによる判定や、利用者自身が登録した',
            'これらは補助的な判定であるため',
            '緊急の場合は110番',
            'https://words-watching-app.na0aaooq.com/consultation.html'
          ]
    );
    if (en) assert.equal(/call 110|consultation page|support-resources/iu.test(protect), false);
    const ids = [
      'limited-use',
      'github-pages',
      'youtube-embedded-video',
      'chrome-web-store-analytics'
    ];
    const toc = /<section class="toc"[\s\S]*?<\/section>/u.exec(privacy)?.[0];
    assert.ok(toc);
    for (const id of ids) {
      assert.equal(countOccurrences(privacy, `id="${id}"`), 1);
      assert.ok(toc.includes(`href="#${id}"`));
    }
    assertOrderedIncludes(
      privacy.slice(privacy.indexOf('<section id="network">')),
      ids.slice(1).map((id) => `id="${id}"`)
    );
    const tocRows = [
      ...toc.matchAll(
        /<li>\s*<a href="#([^"]+)">[^<]+<\/a>\s*<ul class="toc-sublist">([\s\S]*?)<\/ul>\s*<\/li>/gu
      )
    ];
    const childIds = (parent) => {
      const row = tocRows.find((match) => match[1] === parent);
      assert.ok(row, `Privacy contents missing child items for ${parent}`);
      return [...row[2].matchAll(/<a href="#([^"]+)">/gu)].map((match) => match[1]);
    };
    assert.deepEqual(childIds('no-action'), ['limited-use']);
    assert.deepEqual(childIds('network'), [
      'github-pages',
      'youtube-embedded-video',
      'chrome-web-store-analytics'
    ]);
    const analytics = /<h3 id="chrome-web-store-analytics">[\s\S]*?(?=<\/section>)/u.exec(
      privacy
    )?.[0];
    assert.ok(analytics);
    assertIncludesAll(
      analytics,
      en
        ? [
            'The developer does not use data from this GA4 property for advertising or ad personalization.',
            "X post text processed by the extension, detection results, registered “Words you'd like some distance from,” and match results are not sent to this GA4 property by the extension."
          ]
        : [
            '開発者は、このGA4のデータを広告配信や広告のパーソナライズの目的で利用していません。',
            '拡張機能本体が判定するXの投稿本文、判定結果、登録した「距離を置きたい言葉」、一致結果等を、このGA4へ送信することはありません。'
          ]
    );
    assertIncludesAll(
      privacy,
      en
        ? [
            "GitHub records and stores visitors' IP addresses for security purposes",
            'listing page views, traffic sources, and installations',
            'managed by Google',
            'access data is restricted',
            'reports that could identify individual users',
            'advertising or ad personalization',
            'do not add analytics functionality to the extension itself',
            'match results are not sent to this GA4 property',
            'including the <a href=',
            'Limited Use requirements'
          ]
        : [
            'セキュリティ上の目的で訪問者のIPアドレスが記録・保存',
            '掲載ページの閲覧、アクセス元、インストール等',
            'Googleによって管理',
            '設定変更やデータへのアクセスには制限',
            '個々の利用者様を識別するレポートへのアクセスも制限',
            '広告のパーソナライズの目的で利用していません',
            '拡張機能本体にアクセス解析機能を追加するものではありません',
            '一致結果等を、このGA4へ送信することはありません',
            '限定的な使用（Limited Use）'
          ]
    );
    const lang = en ? 'en' : 'ja';
    for (const url of [
      'https://developer.chrome.com/docs/webstore/program-policies/limited-use',
      'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection',
      'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
      `https://policies.google.com/privacy?hl=${lang}`,
      `https://developer.chrome.com/docs/webstore/google-analytics?hl=${lang}`,
      `https://support.google.com/analytics/answer/7667196?hl=${lang}`,
      `https://portfolio.na0aaooq.com/${en ? 'en/' : ''}privacy.html`
    ])
      assert.ok(privacy.includes(`href="${url}" target="_blank" rel="noopener noreferrer"`), url);
    const contact = `https://portfolio.na0aaooq.com/${en ? 'en/' : ''}contact.html`;
    assert.ok(privacy.includes(`href="${contact}"`));
    assert.ok(privacy.includes(`>${contact}</a>`));
  }
  assertIncludesAll(readDoc('store-listing-draft.md'), [
    '過去の掲載文案ドラフト',
    '現行バージョンの機能',
    '正本ではありません',
    'historical store listing draft',
    'original v1.0.0',
    'not the authoritative source'
  ]);
}

function getQuickGuide(html) {
  const quickGuide = /<section class="quick-guide"[\s\S]*?<\/section>/u.exec(html);

  assert.ok(quickGuide);
  return quickGuide[0];
}

function assertImageWithAlt(html, src) {
  const escapedSrc = escapeRegExp(src);
  const imagePattern = new RegExp(`<img\\s+[^>]*src="${escapedSrc}"[^>]*alt="[^"]+"`, 'u');

  assert.match(html, imagePattern);
}

function assertManualImageSourcesExist(html, manualPath) {
  const docsDirectory = path.join(__dirname, '..', 'docs');
  const manualDirectory = path.join(docsDirectory, path.dirname(manualPath));
  const imageSources = html.matchAll(/<img\s+[^>]*src="([^"]+)"/gu);

  for (const imageSource of imageSources) {
    const sourcePath = path.resolve(manualDirectory, imageSource[1]);

    assert.equal(fs.existsSync(sourcePath), true, `${manualPath} references a missing image`);
  }
}

function assertPdfLink(html, href, text) {
  const escapedHref = escapeRegExp(href);
  const escapedText = escapeRegExp(text);
  const linkPattern = new RegExp(
    `<a\\s+href="${escapedHref}"\\s+target="_blank"\\s+rel="noopener"\\s+class="header-link">${escapedText}</a>`,
    'u'
  );

  assert.match(html, linkPattern);
}

function assertOrderedIncludes(html, snippets) {
  let previousIndex = -1;

  for (const snippet of snippets) {
    const currentIndex = html.indexOf(snippet, previousIndex + 1);

    assert.ok(currentIndex > previousIndex);
    previousIndex = currentIndex;
  }
}

function assertIncludesAll(value, snippets) {
  for (const snippet of snippets) {
    assert.ok(value.includes(snippet));
  }
}

function assertStoreFigureOrderAndCaptions(html, figures) {
  let previousIndex = -1;

  for (const [src, captionSnippet] of figures) {
    const figurePattern = new RegExp(
      `<figure class="manual-figure">\\s*<img\\s+[^>]*src="${escapeRegExp(src)}"[^>]*>\\s*<figcaption>[^<]*${escapeRegExp(captionSnippet)}[^<]*</figcaption>`,
      'u'
    );
    const figureMatch = figurePattern.exec(html);

    assert.ok(figureMatch);
    assert.ok(figureMatch.index > previousIndex);
    previousIndex = figureMatch.index;
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
}

function countOccurrences(value, needle) {
  return value.split(needle).length - 1;
}

function readDoc(relativePath) {
  const filePath = path.join(__dirname, '..', 'docs', relativePath);

  assert.equal(fs.existsSync(filePath), true);

  return fs.readFileSync(filePath, 'utf8');
}

function readRepositoryFile(relativePath) {
  const filePath = path.join(__dirname, '..', relativePath);

  assert.equal(fs.existsSync(filePath), true);

  return fs.readFileSync(filePath, 'utf8');
}

function readPackageItems() {
  const packageScript = readRepositoryFile('tools/make_webstore_package.sh');
  const packageItemsBlock = /PACKAGE_ITEMS=\(\s*([\s\S]*?)\n\)/u.exec(packageScript);

  assert.ok(packageItemsBlock);
  return new Set(
    [...packageItemsBlock[1].matchAll(/^\s*"([^"]+)"\s*$/gmu)].map((match) =>
      normalizePackageItem(match[1])
    )
  );
}

function readMarkdownCodeList(value) {
  return new Set(
    [...value.matchAll(/^- `([^`]+)`\s*$/gmu)].map((match) => normalizePackageItem(match[1]))
  );
}

function normalizePackageItem(value) {
  return value.replace(/\/+$/u, '');
}

runTests();
