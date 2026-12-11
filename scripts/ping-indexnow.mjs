import { siteConfig, isConfiguredValue } from "../lib/siteConfig.js"

async function main() {
  const key = siteConfig.indexNowKey
  const siteUrl = siteConfig.url.replace(/\/$/, "")
  const host = new URL(siteUrl).host

  if (!isConfiguredValue(key)) {
    console.warn(
      "IndexNow skipped: set a real IndexNow key in lib/siteConfig.js (indexNowKey) and rename public/TODO-indexnow-key.txt to public/<your-key>.txt containing <your-key>."
    )
    process.exit(0)
  }

  const sitemapUrl = `${siteUrl}/sitemap.xml`
  console.log(`Fetching sitemap from ${sitemapUrl}...`)
  const sitemapRes = await fetch(sitemapUrl)
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch ${sitemapUrl}: HTTP ${sitemapRes.status}`)
  }
  const xml = await sitemapRes.text()
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) =>
    loc.replace(/&amp;/g, "&").trim()
  )

  if (urls.length === 0) {
    console.warn("No URLs found in sitemap.xml.")
    return
  }

  const payload = {
    host,
    key,
    keyLocation: `${siteUrl}/${key}.txt`,
    urlList: urls,
  }

  console.log(`Submitting ${urls.length} URLs to IndexNow...`)
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const body = await res.text().catch(() => "")
    throw new Error(`IndexNow submission failed (HTTP ${res.status}): ${body}`)
  }

  console.log(`IndexNow ping succeeded (HTTP ${res.status}) for ${urls.length} URLs.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
