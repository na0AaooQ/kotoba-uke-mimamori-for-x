'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../docs/assets/js/demo-video.js'), 'utf8');

function setup(language = 'ja', options = {}) {
  let width = 560;
  let observer;
  const windowEvents = {};
  const document = { documentElement: { lang: language }, activeElement: null };
  class Element {
    constructor() {
      this.hidden = false;
      this.children = [];
      this.events = {};
      this.textContent = '';
    }
    addEventListener(type, callback) {
      this.events[type] = callback;
    }
    click() {
      this.events.click?.();
    }
    appendChild(child) {
      this.children.push(child);
      child.parent = this;
      if (options.failAppend) throw new Error('append failed');
    }
    remove() {
      if (this.parent)
        this.parent.children = this.parent.children.filter((child) => child !== this);
      this.parent = null;
    }
    focus() {
      document.activeElement = this;
    }
    getBoundingClientRect() {
      return { width };
    }
  }
  const stage = new Element();
  const placeholder = new Element();
  const action = new Element();
  const show = new Element();
  const controls = new Element();
  const hide = new Element();
  const message = new Element();
  const other = new Element();
  action.hidden = true;
  controls.hidden = true;
  const nodes = {
    '[data-video-stage]': stage,
    '[data-video-placeholder]': placeholder,
    '[data-video-action]': action,
    '[data-video-show]': show,
    '.demo-video__controls': controls,
    '[data-video-hide]': hide,
    '[data-video-message]': message
  };
  document.querySelector = () => ({ querySelector: (selector) => nodes[selector] });
  document.createElement = (tag) => {
    assert.equal(tag, 'iframe');
    if (options.failCreate) throw new Error('create failed');
    return new Element();
  };
  const window = {
    addEventListener: (type, callback) => {
      windowEvents[type] = callback;
    }
  };
  class ResizeObserver {
    constructor(callback) {
      observer = callback;
    }
    observe() {
      if (options.failObserver) throw new Error('observer failed');
    }
  }
  vm.runInNewContext(source, { document, window, ResizeObserver });
  return {
    stage,
    placeholder,
    action,
    show,
    controls,
    hide,
    message,
    other,
    document,
    resize(value) {
      width = value;
      observer?.();
      windowEvents.resize?.();
    },
    event(type, event = {}) {
      windowEvents[type]?.(event);
    }
  };
}

for (const language of ['ja', 'en']) {
  const ui = setup(language);
  assert.equal(ui.stage.children.length, 0);
  assert.equal(ui.action.hidden, false);
  ui.event('scroll');
  ui.event('mouseover');
  ui.event('hashchange');
  assert.equal(ui.stage.children.length, 0);
  ui.show.click();
  assert.equal(ui.stage.children.length, 1);
  const frame = ui.stage.children[0];
  assert.equal(
    frame.src,
    `https://www.youtube-nocookie.com/embed/EQ9FqL-3gOs?autoplay=0&controls=1&playsinline=1&hl=${language}`
  );
  assert.equal(
    frame.title,
    language === 'en'
      ? 'Kotoba Uke Mimamori Service Introduction Video'
      : 'ことばうけみまもりのサービス紹介動画'
  );
  assert.equal(frame.width, '560');
  assert.equal(frame.height, '315');
  assert.equal(frame.loading, 'eager');
  assert.equal(frame.referrerPolicy, 'strict-origin-when-cross-origin');
  assert.equal(frame.allow, 'encrypted-media; picture-in-picture; fullscreen');
  assert.equal(frame.allowFullscreen, true);
  assert.equal(ui.document.activeElement, ui.hide);
  assert.equal(ui.placeholder.hidden, true);
  assert.equal(ui.controls.hidden, false);
  ui.show.click();
  assert.equal(ui.stage.children.length, 1);
  ui.hide.click();
  assert.equal(ui.stage.children.length, 0);
  assert.equal(ui.placeholder.hidden, false);
  assert.equal(ui.controls.hidden, true);
  assert.equal(ui.document.activeElement, ui.show);
  ui.event('resize');
  assert.equal(ui.stage.children.length, 0);
  ui.show.click();
  assert.equal(ui.stage.children.length, 1);
  ui.other.focus();
  ui.resize(199);
  assert.equal(ui.stage.children.length, 0);
  assert.equal(ui.document.activeElement, ui.other);
  assert.equal(ui.message.hidden, false);
  ui.show.click();
  assert.equal(ui.stage.children.length, 0);
  ui.resize(200);
  assert.equal(ui.stage.children.length, 0);
  ui.show.click();
  assert.equal(ui.stage.children.length, 1);
  ui.resize(199);
  assert.equal(ui.document.activeElement, ui.show);
  ui.resize(560);
  ui.show.click();
  ui.other.focus();
  ui.event('pagehide');
  assert.equal(ui.stage.children.length, 0);
  assert.equal(ui.document.activeElement, ui.other);
  ui.show.click();
  ui.other.focus();
  ui.event('pageshow', { persisted: true });
  assert.equal(ui.stage.children.length, 0);
  assert.equal(ui.document.activeElement, ui.other);
}
for (const failure of ['failCreate', 'failAppend', 'failObserver']) {
  const ui = setup('ja', { [failure]: true });
  if (failure !== 'failObserver') ui.show.click();
  assert.equal(ui.stage.children.length, 0);
  assert.equal(ui.placeholder.hidden, false);
  assert.equal(ui.message.hidden, false);
  if (failure === 'failObserver') assert.equal(ui.action.hidden, true);
}
assert.doesNotMatch(
  source,
  /localStorage|sessionStorage|indexedDB|document\.cookie|fetch\s*\(|XMLHttpRequest|sendBeacon/u
);
console.log('All docs demo video tests passed.');
