(() => {
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const params = new URLSearchParams(location.search);
  try {
    const previous = JSON.parse(sessionStorage.getItem("bolt-attribution") || "{}");
    const values = { landing: location.pathname, referrer: document.referrer, ...previous };
    for (const key of keys) {
      if (params.has(key)) values[key] = params.get(key).slice(0, 240);
    }
    sessionStorage.setItem("bolt-attribution", JSON.stringify(values));
    for (const [key, value] of Object.entries(values)) {
      const input = document.querySelector(`input[type="hidden"][name="${key}"]`);
      if (input && !input.value) input.value = String(value).slice(0, 240);
    }
  } catch {
    // Attribution is optional when storage is disabled.
  }
})();
