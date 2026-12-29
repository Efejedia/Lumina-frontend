/*!
 * Lumina embed loader
 * <script src="https://YOUR-LUMINA-HOST/embed.js" data-key="pk_live_xxx" defer></script>
 */
(function () {
  var script = document.currentScript;
  if (!script || document.getElementById('lumina-frame')) return;

  var host = script.getAttribute('data-host') || new URL(script.src).origin;
  var key = script.getAttribute('data-key') || '';

  var frame = document.createElement('iframe');
  frame.id = 'lumina-frame';
  frame.title = 'Lumina support chat';
  frame.src = host + '/embed' + (key ? '?key=' + encodeURIComponent(key) : '');
  frame.allow = 'microphone';
  frame.setAttribute('allowtransparency', 'true');

  var CLOSED = { width: '104px', height: '104px' };
  var OPEN = { width: 'min(440px, 100vw)', height: 'min(740px, 100vh)' };

  Object.assign(frame.style, {
    position: 'fixed',
    bottom: '0',
    right: '0',
    border: '0',
    background: 'transparent',
    colorScheme: 'normal',
    zIndex: '2147483000',
    width: CLOSED.width,
    height: CLOSED.height,
  });

  window.addEventListener('message', function (e) {
    if (e.source !== frame.contentWindow) return;
    var d = e.data || {};
    if (d.source !== 'lumina') return;
    var size = d.type === 'open' ? OPEN : CLOSED;
    frame.style.width = size.width;
    frame.style.height = size.height;
  });

  document.body.appendChild(frame);
})();
