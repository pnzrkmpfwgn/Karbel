// Google Analytics 4. Does nothing unless a measurement ID (G-XXXXXXX) is set.
export function initAnalytics(id) {
  if (!id) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  // gtag.js requires the `arguments` object itself, not an array
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', id);
}
