// Keep the verified lower bound in the HTML if GitHub is unavailable.
async function refreshDownloads() {
  const total = document.getElementById("download-total");
  let count = 0;
  for (let page = 1; ; page++) {
    const response = await fetch(
      "https://api.github.com/repositories/1486791061/releases?per_page=100&page=" + page,
      { credentials: "omit", referrerPolicy: "no-referrer" }
    );
    if (!response.ok) return;
    const releases = await response.json();
    for (const release of releases) {
      if (release.draft) continue;
      for (const asset of release.assets) {
        // Include the original PulseSync releases and past Android package names.
        if (/^(Reeved|PulseSync)(-.*)?\.(msi|exe|apk)$/i.test(asset.name)) {
          count += asset.download_count;
        }
      }
    }
    if (releases.length < 100) break;
  }
  if (Number.isSafeInteger(count) && count >= parseInt(total.textContent, 10)) {
    total.textContent = count.toLocaleString("en-US");
  }
}

refreshDownloads().catch(() => {});
