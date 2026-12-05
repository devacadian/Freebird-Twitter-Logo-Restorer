const TWITTER_BLUE = '#1DA1F2';
const TWITTER_FAVICON_URL = 'https://abs.twimg.com/favicons/twitter.ico';
const UPDATE_DELAY_MS = 100;
const TITLE_SUFFIX_REGEX = / \/ X$/;

const X_LOGO_PATH = 'M21.742 21.75l-7.563-11.179 7.056-8.321h-2.456l-5.691 6.714-4.54-6.714H2.359l7.29 10.776L2.25 21.75h2.456l6.035-7.118 4.818 7.118h6.191-.008zM7.739 3.818L18.81 20.182h-2.447L5.29 3.818h2.447z';
const TWITTER_LOGO_PATH = 'M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z';

const X_HOME_PATH_PREFIX = 'M21.591 7.146L12.52 1.157';
const HOME_PATHS = {
  inactive: 'M12 9c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4zm0 6c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2zm0-13.304L.622 8.807l1.06 1.696L3 9.679V19.5C3 20.881 4.119 22 5.5 22h13c1.381 0 2.5-1.119 2.5-2.5V9.679l1.318.824 1.06-1.696L12 1.696zM19 19.5c0 .276-.224.5-.5.5h-13c-.276 0-.5-.224-.5-.5V8.429l7-4.375 7 4.375V19.5z',
  active: 'M12 1.696L.622 8.807l1.06 1.696L3 9.679V19.5C3 20.881 4.119 22 5.5 22h13c1.381 0 2.5-1.119 2.5-2.5V9.679l1.318.824 1.06-1.696L12 1.696zM12 16.5c-1.933 0-3.5-1.567-3.5-3.5s1.567-3.5 3.5-3.5 3.5 1.567 3.5 3.5-1.567 3.5-3.5 3.5z',
};

const SELECTORS = {
  xLogo: `a[aria-label="X"] svg[data-icon="icon-logo-x"] path, svg path[d="${X_LOGO_PATH}"]`,
  favicon: 'head link[rel~="icon" i]',
  homeIcon: [
    'a:is([aria-label="Home"], [href="/home"]) svg:is([data-icon="icon-home"], [data-icon="icon-home-fill"]) path',
    `svg path[d^="${X_HOME_PATH_PREFIX}"]`,
    // Legacy Home links can keep the restored path when the route changes.
    `svg:not([data-icon]) path:is([d="${HOME_PATHS.active}"], [d="${HOME_PATHS.inactive}"])`,
  ].join(', '),
  pillLabel: '[data-testid="pillLabel"]',
  emptyStateBodyText: '[data-testid="empty_state_body_text"]',
  hoverLabel: '[data-testid="HoverLabel"]',
  interfaceLabels: [
    '[role="tab"]', '[role="menuitem"]', '[role="menu"] button', '[role="tooltip"]',
    '[data-testid="empty_state_header_text"]', '[data-testid="empty_state_body_text"]',
    '[data-testid="retweetConfirm"]',
    '.public-DraftEditorPlaceholder-inner',
  ].join(', '),
  editors: 'textarea, input, [role="textbox"], [contenteditable], [data-placeholder]',
  userText: [
    'article', '[role="article"]', 'blockquote', 'a[href*="/status/"]',
    '[data-testid="tweet"]', '[data-testid="tweetText"]', '[data-testid="card.wrapper"]',
    '[data-testid="messageEntry"]', '[data-testid="UserDescription"]', '[data-testid="User-Name"]',
    '[contenteditable]:not([contenteditable="false"])', '[role="textbox"]', 'textarea',
  ].join(', '),
};

const LEGACY_COMPOSE_CONTROLS = '[data-testid="SideNav_NewTweet_Button"], [data-testid="tweetButtonInline"], [data-testid="tweetButton"]';
const NAVIGATION = ':is(nav, header, aside, [role="navigation"], [role="banner"])';
const COMPOSE_CANDIDATES = `${LEGACY_COMPOSE_CONTROLS}, a[href*="/compose/"], ${NAVIGATION} a[aria-label], button, [role="button"], [data-freebird-compose]`;
const COMPOSE_LABEL = /^\s*(?:Post|Tweet)(?: (?:all|now))?\s*$/;

const TEXT_REPLACEMENTS = new Map([
  ['Posts', 'Tweets'],
  ['Repost', 'Retweet'],
  ['View post engagements', 'View tweet engagements'],
  ['View post activity', 'View tweet activity'],
  ['Embed post', 'Embed tweet'],
  ['Earn from your posts', 'Earn from your tweets'],
  ['Live on X', 'Live on Twitter'],
  ['Sign in to X', 'Sign in to Twitter'],
  ['View post analytics', 'View tweet analytics'],
  ['You shared a post', 'You shared a tweet'],
  ['Post Analytics', 'Tweet Analytics'],
  ['Share post via …', 'Share tweet via …'],
  ['Share post via…', 'Share tweet via...'],
  ['Post engagements', 'Tweet engagements'],
  ['Post your reply', 'Tweet your reply'],
  ['Post Video', 'Tweet Video'],
  ['Welcome to X!', 'Welcome to Twitter!'],
  ['No Reposts yet', 'No Retweets yet'],
  ['Report post', 'Report tweet'],
  ['Not interested in this post', 'Not interested in this tweet'],
  ['Reposts', 'Retweets'],
  ['Save post', 'Save tweet'],
  ['These posts are protected', 'These tweets are protected'],
  ['Top posts by engagement', 'Top tweets by engagement'],
  ['Undo repost', 'Undo retweet'],
  ['X Rules', 'Twitter Rules'],
  [
    'Share someone else’s post on your timeline by reposting it. When you do, it’ll show up here.',
    'Share someone else’s tweet on your timeline by retweeting it. When you do, it’ll show up here.',
  ],
]);

function init() {
  restorePage();

  let updatePending = false;
  function scheduleUpdate() {
    if (updatePending) return;
    updatePending = true;
    setTimeout(() => {
      updatePending = false;
      restorePage();
    }, UPDATE_DELAY_MS);
  }

  const observer = new MutationObserver(scheduleUpdate);
  observer.observe(document.documentElement, {
    childList: true,
    characterData: true,
    subtree: true,
    attributes: true,
    attributeFilter: [
      'aria-label', 'aria-placeholder', 'class', 'contenteditable', 'd', 'data-icon',
      'data-placeholder', 'data-testid', 'fill', 'href', 'placeholder', 'rel', 'role', 'title',
    ],
  });
  window.addEventListener('popstate', scheduleUpdate);
  window.navigation?.addEventListener('currententrychange', scheduleUpdate);
}

function replaceLogoAndFavicon() {
  document.querySelectorAll(SELECTORS.xLogo).forEach(logo => {
    setIconAttribute(logo, 'd', TWITTER_LOGO_PATH);
    setIconAttribute(logo, 'fill', TWITTER_BLUE);
  });

  document.querySelectorAll(SELECTORS.favicon).forEach(favicon => {
    setIconAttribute(favicon, 'href', TWITTER_FAVICON_URL);
  });

  document.querySelectorAll(SELECTORS.homeIcon).forEach(updateHomeIconPath);
  updateTitle();
}

function setIconAttribute(element, attribute, value) {
  if (element.getAttribute(attribute) !== value) {
    element.setAttribute(attribute, value);
  }
}

function updateHomeIconPath(path) {
  const iconName = path.ownerSVGElement.getAttribute('data-icon');
  const active = iconName === 'icon-home-fill' ||
    (iconName !== 'icon-home' && window.location.pathname === '/home');
  setIconAttribute(path, 'd', active ? HOME_PATHS.active : HOME_PATHS.inactive);
}

function updateTitle() {
  const titleElement = document.querySelector('title');
  if (titleElement && TITLE_SUFFIX_REGEX.test(titleElement.textContent)) {
    titleElement.textContent = titleElement.textContent.replace(TITLE_SUFFIX_REGEX, ' / Twitter');
  }
}

function replaceTextNodes(element, getLabel) {
  // Edit individual text nodes so icons, nested spans and their handlers survive.
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const label = node.data.trim();
    const replacement = getLabel(label);
    if (replacement !== label && !node.parentElement.closest(SELECTORS.userText)) {
      node.data = node.data.replace(label, replacement);
    }
  }
}

function replaceControlLabel(element, getLabel) {
  const label = element.textContent.trim();
  const replacement = getLabel(label);
  if (replacement !== label) {
    replaceTextNodes(element, text => text === label ? replacement : text);
  }
}

function replaceLabelAttribute(element, attribute, getLabel) {
  const value = element.getAttribute(attribute);
  if (value) {
    const replacement = getLabel(value);
    if (replacement !== value) element.setAttribute(attribute, replacement);
  }
}

function isComposeControl(control) {
  if (control.closest(SELECTORS.userText)) return false;
  if (control.matches(LEGACY_COMPOSE_CONTROLS)) {
    return true;
  }
  if (control.closest('[role="menu"], [role^="menuitem"], [role="tab"], [role="tablist"], [role="listbox"]')) {
    return false;
  }
  if (control.matches('a')) {
    const href = control.getAttribute('href');
    if (href && href !== '#') {
      return control.origin === location.origin && /^\/compose\/(?:post|tweet)\/?$/.test(control.pathname);
    }
    return !!control.closest(NAVIGATION) && COMPOSE_LABEL.test(control.getAttribute('aria-label') || '');
  }
  if (!control.matches('button:not([role]), [role="button"]')) {
    return false;
  }
  const named = COMPOSE_LABEL.test(control.getAttribute('aria-label') || '');
  if (!named && !COMPOSE_LABEL.test(control.textContent)) return false;
  if (!control.matches('button') && !named) return false;
  if (control.closest(`form, dialog, [role="dialog"], [data-testid="toolBar"], ${NAVIGATION}`)) return true;

  // A form-less submit button can sit beside its editor. Searching the whole feed
  // would also match clickable post previews elsewhere on the page.
  return control.matches('button') && !!control.parentElement?.querySelector(
    ':scope > textarea, :scope > [role="textbox"], :scope > [contenteditable="true"]'
  );
}

function composeLabel(text) {
  return COMPOSE_LABEL.test(text) ? text.replace('Post', 'Tweet') : text;
}

function restoreComposeControls() {
  document.querySelectorAll(COMPOSE_CANDIDATES).forEach(control => {
    const isCompose = isComposeControl(control);
    control.toggleAttribute('data-freebird-compose', isCompose);
    if (!isCompose) {
      return;
    }

    replaceLabelAttribute(control, 'aria-label', composeLabel);
    replaceLabelAttribute(control, 'title', composeLabel);
    replaceControlLabel(control, composeLabel);
  });
}

function modifyTextContent() {
  document.querySelectorAll(SELECTORS.interfaceLabels).forEach(element => {
    if (element.closest(SELECTORS.userText)) return;

    const getLabel = text => {
      if (text === 'Post' && element.matches('[role="tooltip"]')) return 'Tweet';
      return TEXT_REPLACEMENTS.get(text) ?? text;
    };
    replaceLabelAttribute(element, 'aria-label', getLabel);
    replaceControlLabel(element, getLabel);
  });

  document.querySelectorAll(SELECTORS.editors).forEach(editor => {
    for (const attribute of ['placeholder', 'data-placeholder', 'aria-placeholder', 'aria-label']) {
      const hint = editor.getAttribute(attribute);
      if (hint === 'Post your reply') editor.setAttribute(attribute, 'Tweet your reply');
    }
  });

  document.querySelectorAll(SELECTORS.hoverLabel).forEach(element => {
    replaceControlLabel(element, composeLabel);
  });
  document.querySelectorAll(SELECTORS.pillLabel).forEach(element => {
    // X places the activity verb after the account names in this notice.
    const suffix = element.lastChild;
    if (suffix?.nodeType === Node.TEXT_NODE && !element.closest(SELECTORS.userText)) {
      const next = suffix.data.replace(/\bposted(\s*)$/, 'tweeted$1');
      if (next !== suffix.data) suffix.data = next;
    }
  });
  document.querySelectorAll(SELECTORS.emptyStateBodyText).forEach(element => {
    replaceTextNodes(element, text => text.replace('X suspends', 'Twitter suspends').replace(/\bposts\b/g, 'tweets'));
  });
}

function restorePage() {
  replaceLogoAndFavicon();
  restoreComposeControls();
  modifyTextContent();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
