// Le Figaro Article API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node article.mjs

const params = new URLSearchParams({
  "query": "https://www.lefigaro.fr/international/italie-a-trieste-l-afflux-d-exiles-tempere-le-bilan-migratoire-du-gouvernement-meloni-20261228",
});

const response = await fetch(`https://api.piloterr.com/v2/lefigaro/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
