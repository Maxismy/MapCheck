(function () {
  // 1. Default to light mode unless user explicitly saved dark mode
  try {
    var savedTheme = window.localStorage.getItem('mapcheck_theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch {
    // Ignore storage errors
  }

  // 2. Strip extension-injected DOM attributes before React hydration (leave body's bis_register intact for the extension; <body suppressHydrationWarning> handles it)
  var ATTRS = ['bis_skin_checked'];
  var MAX_CLEANUPS = 4000;
  var cleanups = 0;

  function stripAttrs(root) {
    if (!root || !root.querySelectorAll) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var attr = ATTRS[i];
      var nodes = root.querySelectorAll('[' + attr + ']');
      for (var j = 0; j < nodes.length; j++) {
        nodes[j].removeAttribute(attr);
        cleanups++;
      }
    }
  }

  stripAttrs(document);

  if (typeof MutationObserver !== 'function') return;

  var observer = new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var m = mutations[i];
      if (m.type === 'attributes' && m.target && m.target.removeAttribute) {
        if (m.attributeName && m.target.hasAttribute(m.attributeName)) {
          m.target.removeAttribute(m.attributeName);
          cleanups++;
        }
      } else if (m.type === 'childList') {
        for (var j = 0; j < m.addedNodes.length; j++) {
          var node = m.addedNodes[j];
          if (node.nodeType === 1) {
            stripAttrs(node);
            for (var k = 0; k < ATTRS.length; k++) {
              if (node.hasAttribute(ATTRS[k])) {
                node.removeAttribute(ATTRS[k]);
                cleanups++;
              }
            }
          }
        }
      }
    }
    if (cleanups >= MAX_CLEANUPS) {
      observer.disconnect();
    }
  });

  observer.observe(document.documentElement, {
    attributes: true,
    childList: true,
    subtree: true,
    attributeFilter: ATTRS,
  });

  function scheduleDisconnect() {
    window.setTimeout(function () {
      observer.disconnect();
    }, 1500);
  }

  if (document.readyState === 'complete') {
    scheduleDisconnect();
  } else {
    window.addEventListener('load', scheduleDisconnect, { once: true });
  }
})();
