// Keep the verified lower bound in the HTML if GitHub is unavailable.
async function refreshDownloads() {
  const total = document.getElementById("download-total");
  const files = new Set(["Reeved-Setup.msi", "Reeved.exe", "Reeved-Sync.apk"]);
  let count = 0;
  for (let page = 1; ; page++) {
    const response = await fetch(
      "https://api.github.com/repositories/1486791061/releases?per_page=100&page=" + page,
      { credentials: "omit", referrerPolicy: "no-referrer" }
    );
    if (!response.ok) return;
    const releases = await response.json();
    for (const release of releases) {
      const version = /^v(\d+)\.(\d+)\.\d+$/.exec(release.tag_name);
      if (!version || release.draft || release.prerelease) continue;
      const major = Number(version[1]), minor = Number(version[2]);
      if (major < 5 || (major === 5 && minor < 6)) continue;
      for (const asset of release.assets) {
        if (files.has(asset.name)) count += asset.download_count;
      }
    }
    if (releases.length < 100) break;
  }
  if (Number.isSafeInteger(count) && count >= parseInt(total.textContent, 10)) {
    total.textContent = count.toLocaleString("en-US");
  }
}

refreshDownloads().catch(() => {});
