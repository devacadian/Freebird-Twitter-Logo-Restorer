const TWITTER_BLUE = '#1DA1F2';
const TWITTER_FAVICON_URL = 'https://abs.twimg.com/favicons/twitter.ico';
const TITLE_SUFFIX_REGEX = / \/ X$/;

const X_LOGO_PATH = 'M21.742 21.75l-7.563-11.179 7.056-8.321h-2.456l-5.691 6.714-4.54-6.714H2.359l7.29 10.776L2.25 21.75h2.456l6.035-7.118 4.818 7.118h6.191-.008zM7.739 3.818L18.81 20.182h-2.447L5.29 3.818h2.447z';
const TWITTER_LOGO_PATH = 'M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z';

const X_HOME_PATH_PREFIX = 'M21.591 7.146L12.52 1.157';
const HOME_PATHS = {
  inactive: 'M12 9c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4zm0 6c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2zm0-13.304L.622 8.807l1.06 1.696L3 9.679V19.5C3 20.881 4.119 22 5.5 22h13c1.381 0 2.5-1.119 2.5-2.5V9.679l1.318.824 1.06-1.696L12 1.696zM19 19.5c0 .276-.224.5-.5.5h-13c-.276 0-.5-.224-.5-.5V8.429l7-4.375 7 4.375V19.5z',
  active: 'M12 1.696L.622 8.807l1.06 1.696L3 9.679V19.5C3 20.881 4.119 22 5.5 22h13c1.381 0 2.5-1.119 2.5-2.5V9.679l1.318.824 1.06-1.696L12 1.696zM12 16.5c-1.933 0-3.5-1.567-3.5-3.5s1.567-3.5 3.5-3.5 3.5 1.567 3.5 3.5-1.567 3.5-3.5 3.5z',
};

const NEWS_HEADLINE = 'div.text-subtext1.font-medium.text-primary.line-clamp-2';
const AUTHORED_TEXT = [
  NEWS_HEADLINE, 'blockquote', '[data-testid="tweetText"]', '[data-testid="messageEntry"]',
  '[data-testid="UserDescription"]', '[data-testid="User-Name"]',
  '[contenteditable]:not([contenteditable="false"])', '[role="textbox"]', 'textarea',
].join(', ');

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
    '[role="tab"]', '[role="menuitem"]', '[role="menuitemradio"]', '[role="menu"] button', '[role="tooltip"]',
    // The profile tab places its label immediately before the dropdown chevron.
    '[class*="/tab:"] > span:has(+ span svg[data-icon="icon-chevron-down-md"])',
    '[data-testid="empty_state_header_text"]', '[data-testid="empty_state_body_text"]',
    '[data-testid="retweetConfirm"]',
    '.public-DraftEditorPlaceholder-inner',
  ].join(', '),
  editors: 'textarea, input, [role="textbox"], [contenteditable], [data-placeholder]',
  singleTabLabel: 'span.flex.min-w-0.items-center[class~="transition-[translate]"] > span:only-child',
  profilePostCount: 'div.max-w-full.text-subtext2.font-normal.text-secondary',
  topicPostCount: 'div.line-clamp-1.text-secondary.font-normal:is(.text-subtext2, .text-subtext3)',
  showPostsLabel: 'div.max-w-full.text-body.font-normal.text-brand.text-center',
  emptyStateDescription: 'h2.text-headline1 + p.text-body',
  userText: [
    AUTHORED_TEXT, 'article', '[role="article"]', 'a[href*="/status/"]',
    '[data-testid="tweet"]', '[data-testid="card.wrapper"]',
  ].join(', '),
};

const LEGACY_COMPOSE_CONTROLS = '[data-testid="SideNav_NewTweet_Button"], [data-testid="tweetButtonInline"], [data-testid="tweetButton"]';
const NAVIGATION = ':is(nav, header, aside, [role="navigation"], [role="banner"])';
const COMPOSE_CANDIDATES = `${LEGACY_COMPOSE_CONTROLS}, a[href*="/compose/"], ${NAVIGATION} a[aria-label], button, [role="button"], [data-freebird-compose]`;
const COMPOSE_LABEL = /^\s*(?:Post|Tweet)(?: (?:all|now))?\s*$/;
const APP_ROUTES = new Set([
  'i', 'home', 'explore', 'search', 'notifications', 'messages', 'chat', 'calls', 'settings',
  'compose', 'bookmarks', 'communities', 'grok', 'jobs', 'login', 'signup', 'tos', 'privacy',
]);

const EMPTY_STATE_MESSAGES = new Map([
  ['Save tweets for later', 'Bookmark tweets to easily find them again in the future.'],
  ['Like some tweets', 'Tap the heart on any tweet to show it some love. When you do, it’ll show up here.'],
  ['You haven’t retweeted yet', 'When you retweet, those tweets will show up here.'],
]);

const UI_LABELS = [
  ['div.x-middot-group.text-subtext2.text-secondary > span', 'Only on X · Trending', 'Only on Twitter · Trending'],
  ['h2.text-headline2.text-primary.max-w-full.truncate.font-bold:has(> span:only-child)', 'Post', 'Tweet'],
  ['span.ms-1.min-w-0.truncate', 'posted', 'tweeted'],
  [SELECTORS.singleTabLabel, 'Unsent posts', 'Unsent tweets'],
  [
    'p.max-w-full.text-body.font-normal.text-secondary.mb-6.text-pretty',
    'Not ready to post just yet? Save it to your drafts or schedule it for later.',
    'Not ready to tweet just yet? Save it to your drafts or schedule it for later.',
  ],
  ['h2[id^="base-ui-"].text-headline2, [role="dialog"] h2', 'Save post?', 'Save tweet?'],
  ['span.block.wrap-anywhere.whitespace-normal', 'Post directly to a Community', 'Tweet directly to a Community'],
  [
    'span[data-slot="xds-list-subtitle"]',
    'Your posts are shared with Community members and your followers.',
    'Your tweets are shared with Community members and your followers.',
  ],
];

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
  let pendingFrame = 0;
  function updateDecorations() {
    pendingFrame = 0;
    restorePageDecorations();
  }

  function update(roots) {
    if (!document.body) return;
    // Mutation observers run after a DOM commit, before the browser paints it.
    restoreComposeControls(roots);
    restoreSettingsLabels(roots);
    observer.takeRecords();
    if (document.hidden) {
      if (pendingFrame) cancelAnimationFrame(pendingFrame);
      updateDecorations();
    } else if (!pendingFrame) {
      pendingFrame = requestAnimationFrame(updateDecorations);
    }
  }

  const observer = new MutationObserver(records => {
    const changed = new Set();
    for (const { target, attributeName } of records) {
      let root = target.nodeType === Node.ELEMENT_NODE ? target : target.parentElement || document.documentElement;
      // A sibling becoming an editor can identify a form-less compose button.
      if (attributeName === 'role' || attributeName === 'contenteditable') root = root?.parentElement || root;
      if (root?.isConnected) changed.add(root);
    }
    // React often changes both a container and several descendants in one commit.
    for (const root of changed) {
      for (let parent = root.parentElement; parent; parent = parent.parentElement) {
        if (changed.has(parent)) {
          changed.delete(root);
          break;
        }
      }
    }
    if (changed.size) update(changed);
  });
  observer.observe(document, {
    childList: true,
    characterData: true,
    subtree: true,
    attributes: true,
    attributeFilter: [
      'aria-controls', 'aria-label', 'aria-labelledby', 'aria-modal', 'aria-placeholder', 'class', 'contenteditable',
      'd', 'data-icon', 'data-placeholder', 'data-slot', 'data-testid', 'fill', 'href', 'placeholder', 'rel', 'role', 'title',
    ],
  });
  const updateAll = () => update([document.documentElement]);
  window.addEventListener('popstate', updateAll);
  window.navigation?.addEventListener('currententrychange', updateAll);
  updateAll();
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

function restoreComposeControls(roots) {
  const controls = new Set();
  for (const root of roots) {
    const owner = root.closest(COMPOSE_CANDIDATES);
    if (owner) controls.add(owner);
    root.querySelectorAll(COMPOSE_CANDIDATES).forEach(control => controls.add(control));
  }
  controls.forEach(control => {
    const isCompose = isComposeControl(control);
    const isReply = control.matches('button[data-slot="xds-button"].bg-btn-primary') &&
      control.textContent.trim() === 'Reply' && !control.closest(AUTHORED_TEXT);
    control.toggleAttribute('data-freebird-compose', isCompose || isReply);
    if (!isCompose) {
      return;
    }

    replaceLabelAttribute(control, 'aria-label', composeLabel);
    replaceLabelAttribute(control, 'title', composeLabel);
    replaceControlLabel(control, composeLabel);
  });
}

function modifyTextContent() {
  document.querySelectorAll(SELECTORS.showPostsLabel).forEach(label => {
    const text = label.textContent.trim();
    if (text.startsWith('Show ')) restorePostCount(label, text.slice('Show '.length));
  });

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

function restorePostCount(element, count, protectedText = SELECTORS.userText) {
  if (!/^\d+(?:[.,\s]\d+)*[KMB]?\s+posts?$/.test(count.trim()) || element.closest(protectedText)) return;

  // React may put the number and the noun in separate text nodes.
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let suffix;
  while (walker.nextNode()) {
    if (walker.currentNode.data.trim()) suffix = walker.currentNode;
  }
  if (suffix && !suffix.parentElement.closest(protectedText)) {
    const next = suffix.data.replace(/\bpost(s?)(\s*)$/, 'tweet$1$2');
    if (next !== suffix.data) suffix.data = next;
  }
}

function restoreProfileLabels() {
  const [, handle, section] = location.pathname.split('/');
  if (!/^[a-z0-9_]{1,15}$/i.test(handle) || APP_ROUTES.has(handle.toLowerCase()) || section === 'status') return;

  document.querySelectorAll(SELECTORS.singleTabLabel).forEach(label => {
    if (label.closest(SELECTORS.userText)) return;
    replaceControlLabel(label, text => text === 'Reposts' ? 'Retweets' : text);
  });

  document.querySelectorAll(SELECTORS.profilePostCount).forEach(count => {
    restorePostCount(count, count.textContent);
  });
}

function restoreEmptyStateMessages() {
  const twitterWording = text => text.replace(/\b(re)?post(s|ed)?\b/g, '$1tweet$2');
  const messageKey = element => twitterWording(element.textContent.trim()).replaceAll("'", '’');
  document.querySelectorAll(SELECTORS.emptyStateDescription).forEach(body => {
    if (body.closest(SELECTORS.userText)) return;
    const heading = body.previousElementSibling;
    if (EMPTY_STATE_MESSAGES.get(messageKey(heading)) !== messageKey(body)) return;
    replaceTextNodes(heading, twitterWording);
    replaceTextNodes(body, twitterWording);
  });
}

const SETTINGS_NOTIFICATION_DESCRIPTION = "when you turn on post notifications for an account, you'll know when they post, go live, and host a space.";
const SETTINGS_PRIVACY_LABELS = new Set([
  'protect your posts',
  'when selected, your posts and other account information are only visible to people who follow you.',
  'remove all location information attached to your posts',
  'if enabled, you will be able to attach location information to your posts.',
  'manage the information associated with your posts.',
  'mark media you post as having material that may be sensitive',
]);
const SETTINGS_LABELS = new Set([
  'post notifications', 'your posts', 'app and post languages', 'add location information to your posts',
  'privacy and safety · your posts', SETTINGS_NOTIFICATION_DESCRIPTION, ...SETTINGS_PRIVACY_LABELS,
]);

function settingsLabelKey(element) {
  // Search highlights may split the label. React may also restore just one of its words.
  return element.textContent.trim().toLowerCase().replace(/\s+/g, ' ').replace(/’/g, "'")
    .replace(/\s*·\s*/g, ' · ').replace(/\.\s*learn more$/, '.').replace(/\btweet(s?)\b/g, 'post$1');
}

// Match the brand in “Off-X” and “X’s”, preserving URLs, handles and longer words.
const SETTINGS_BRAND_TOKENS = /(?:https?:\/\/|www\.)[^\s]+|(?<![\p{L}\p{M}\p{N}_@#/.])X(?![\p{L}\p{M}\p{N}_@/]|\.[\p{L}\p{N}])/gu;

function settingsBrandText(value, context = value, start = 0) {
  if (!value.includes('X')) return value;
  const offsets = new Set();
  for (const token of context.matchAll(SETTINGS_BRAND_TOKENS)) {
    if (token[0] === 'X') offsets.add(token.index - start);
  }
  return value.replace(/X/g, (letter, index) => offsets.has(index) ? 'Twitter' : letter);
}

function restoreSettingsBrand(scope, protectedContent) {
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.data.includes('X') || node.parentElement.closest(protectedContent)) continue;

    // A search highlight may put X in its own span, even in the middle of a word.
    const label = node.parentElement.closest(
      'p, div, li, a, button, label, h1, h2, h3, h4, dt, dd, span.block, [data-slot="xds-list-title"], [data-slot="xds-list-subtitle"]'
    ) || node.parentElement;
    range.selectNodeContents(label);
    range.setEndBefore(node);
    const next = settingsBrandText(node.data, label.textContent, range.toString().length);
    if (node.data !== next) node.data = next;
  }

  for (const control of [scope, ...scope.querySelectorAll('[aria-label*="X"], [title*="X"], [placeholder*="X"]')]) {
    const owner = control.matches('input, textarea, [role="searchbox"], [role="textbox"]') ? control.parentElement : control;
    if (owner?.closest(protectedContent) || control.querySelector(NEWS_HEADLINE)) continue;
    replaceLabelAttribute(control, 'aria-label', settingsBrandText);
    replaceLabelAttribute(control, 'title', settingsBrandText);
    replaceLabelAttribute(control, 'placeholder', settingsBrandText);
  }
}

function findSettingsScopes(protectedContent) {
  // Settings search, its detail column and portaled dialogs can all be siblings.
  if (/^\/(?:i\/)?settings(?:\/|$)/.test(location.pathname)) return [document.body];
  const scopes = new Set();
  const dialog = 'dialog, [role="dialog"], [aria-modal="true"]';
  const panel = `${dialog}, [role="search"], [role="listbox"], [role="region"], [aria-label="Settings" i], [aria-label="Search settings" i]`;

  document.querySelectorAll(panel).forEach(region => {
    if (region.closest(protectedContent)) return;
    const namedBy = (region.getAttribute('aria-labelledby') || '').split(/\s+/)
      .map(id => document.getElementById(id)?.textContent || '').join(' ');
    const name = region.getAttribute('aria-label') || namedBy;
    const heading = region.querySelector('h1, h2, [role="heading"]');
    const settingsSearch = region.matches(`${dialog}, [role="search"]`) && region.querySelector('input, [role="searchbox"]') &&
      region.querySelector('a[href^="/settings/"], a[href^="/i/settings/"]');
    const privacyDialog = region.matches(dialog) && [...region.querySelectorAll(
      'span.max-w-full.text-body.font-medium.wrap-break-word, :is(div, span).max-w-full.text-subtext2.font-normal.text-secondary'
    )].some(label => !label.closest(protectedContent) && !label.querySelector(protectedContent) && SETTINGS_PRIVACY_LABELS.has(settingsLabelKey(label)));
    if (settingsSearch || privacyDialog || /\bsettings\b/i.test(name) || /^(?:search )?settings$/i.test(heading?.textContent.trim() || '') ||
        region.querySelector('input[placeholder*="settings" i], input[aria-label*="settings" i]')) {
      scopes.add(region);
    }
  });

  // The notification description also identifies settings dialogs opened over another page.
  document.querySelectorAll('div.text-body.text-secondary.wrap-break-word').forEach(description => {
    if (!description.closest(protectedContent) && settingsLabelKey(description) === SETTINGS_NOTIFICATION_DESCRIPTION) {
      scopes.add(description.closest(panel) || description);
    }
  });

  // Translation settings can open over a post without changing the page URL.
  document.querySelectorAll('p[data-slot="xds-modal-description"] a[href="/settings/languages"]').forEach(link => {
    const description = link.closest('p');
    if (!description.closest(protectedContent) && description.textContent.includes('Grok will automatically translate')) {
      scopes.add(description.closest(dialog) || description);
    }
  });

  for (const scope of [...scopes]) {
    for (const field of scope.querySelectorAll('input[aria-controls], [role="combobox"][aria-controls]')) {
      for (const id of field.getAttribute('aria-controls').split(/\s+/)) {
        const results = document.getElementById(id);
        if (results && !results.closest(protectedContent)) scopes.add(results);
      }
    }
  }
  return scopes;
}

let previousSettingsScopes = new Set();

function restoreSettingsLabels(roots) {
  const protectedContent = [
    SELECTORS.userText, 'input', '[role="searchbox"]', '[role="feed"]', '[data-testid="DMDrawer"]',
    '[data-testid="UserCell"]', '[data-testid="UserName"]', '[data-testid="SideNav_AccountSwitcher_Button"]',
    'a[href^="/settings/muted_keywords/"]', 'script', 'style', 'noscript', 'svg', 'code', 'pre', 'kbd', 'option',
    '[aria-label="Close" i]', '[aria-label="Dismiss" i]', '[aria-label="Clear" i]', 'a[aria-label="X"][href="/home"]',
  ].join(', ');
  const changedScopes = new Set();
  const scopes = new Set(findSettingsScopes(protectedContent));
  for (const scope of scopes) {
    // Some panels mount their identifying heading or search field after their labels.
    if (!previousSettingsScopes.has(scope)) {
      changedScopes.add(scope);
      continue;
    }
    for (const root of roots) {
      if (root.contains(scope)) {
        changedScopes.add(scope);
        break;
      }
      if (scope.contains(root)) {
        // Search highlights and help links can change inside an existing label.
        const label = root.closest('div, p, button, label, h1, h2, h3, li, [role="option"]');
        changedScopes.add(label && scope.contains(label) ? label : root);
      }
    }
  }
  previousSettingsScopes = scopes;
  for (const scope of changedScopes) {
    restoreSettingsBrand(scope, protectedContent);
    const labels = scope.querySelectorAll('div, span, p, a, button, label, h1, h2, h3, li, [role="option"]');
    for (const label of [scope, ...labels]) {
      if (!SETTINGS_LABELS.has(settingsLabelKey(label)) || label.closest(protectedContent) || label.querySelector(protectedContent)) continue;
      replaceTextNodes(label, text => text.replace(/\bPost(s?)\b/g, 'Tweet$1').replace(/\bpost(s?)\b/g, 'tweet$1'));
    }
  }
}

function restorePageDecorations() {
  replaceLogoAndFavicon();
  modifyTextContent();
  restoreProfileLabels();
  restoreEmptyStateMessages();
  const onExplore = /^\/explore(?:\/|$)/.test(location.pathname);
  document.querySelectorAll(SELECTORS.topicPostCount).forEach(row => {
    const parts = row.textContent.trim().split('·');
    const newsMetadata = parts.length === 3 && parts[1].trim() !== '' &&
      /^(?:just now|\d+\s*(?:[smhdwy]|mo|seconds?|minutes?|hours?|days?|weeks?|months?|years?)\s+ago)$/i.test(parts[0].trim());
    if (!onExplore && !newsMetadata) return;

    // A news card may itself be an article. Its headline identifies the adjacent UI count.
    const hasHeadline = newsMetadata && row.parentElement.querySelector(`:scope > ${NEWS_HEADLINE}`);
    restorePostCount(row, parts.at(-1), hasHeadline ? AUTHORED_TEXT : SELECTORS.userText);
  });
  for (const [selector, original, restored] of UI_LABELS) {
    document.querySelectorAll(selector).forEach(label => {
      if (label.closest(SELECTORS.userText) || label.textContent.trim() !== original) return;
      replaceControlLabel(label, () => restored);
    });
  }
}

init();
