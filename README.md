<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=lefigaro-scraper"><img src="images/banner.png" alt="Le Figaro Scraper API by Piloterr – scrape Le Figaro data as JSON" width="100%"></a>
</p>

# Le Figaro Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=lefigaro-scraper) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr Le Figaro Scraper API** lets you extract public data from Le Figaro as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **Le Figaro Article API** — Read a Le Figaro article from its URL: headline, byline, dates, section, image and paragraphs, for press monitoring or text analysis.
- **Le Figaro Search API** — Get Le Figaro story links and headlines from a keyword, a section URL or the front page, to follow French news and feed article extraction.

Use it for media monitoring, news aggregation, sentiment analysis, market intelligence or grounding LLM answers with fresh articles.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [Le Figaro Article API](#le-figaro-article-api) | `/v2/lefigaro/article` | 100 | Read a Le Figaro article from its URL |
| [Le Figaro Search API](#le-figaro-search-api) | `/v2/lefigaro/search` | 100 | Get Le Figaro story links and headlines from a keyword, a section URL or the front page, to follow French news and feed article extraction. |

## Table of contents

- [How it works](#how-it-works)
- [Le Figaro Article API](#le-figaro-article-api)
- [Le Figaro Search API](#le-figaro-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=lefigaro-scraper).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## Le Figaro Article API

Read a Le Figaro article from its URL: headline, byline, dates, section, image and paragraphs, for press monitoring or text analysis.

`GET | POST https://api.piloterr.com/v2/lefigaro/article` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | URL of an article on lefigaro.fr or one of its subdomains, such as a url returned by Le Figaro Search. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/lefigaro/article",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://www.lefigaro.fr/international/italie-a-trieste-l-afflux-d-exiles-tempere-le-bilan-migratoire-du-gouvernement-meloni-20261228",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type LeFigaroArticle = {
  url?: string;
  title?: string;
  authors?: string[];
  section?: string;
  image_url?: string;
  paragraphs?: string[];
  updated_at?: string;
  description?: string;
  published_at?: string;
};

const params = new URLSearchParams({
  "query": "https://www.lefigaro.fr/international/italie-a-trieste-l-afflux-d-exiles-tempere-le-bilan-migratoire-du-gouvernement-meloni-20261228",
});

const response = await fetch(`https://api.piloterr.com/v2/lefigaro/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as LeFigaroArticle;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/lefigaro/article
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://www.lefigaro.fr/international/italie-a-trieste-l-afflux-d-exiles-tempere-le-bilan-migratoire-du-gouvernement-meloni-20261228"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "url": "https://www.lefigaro.fr/international/italie-a-trieste-l-afflux-d-exiles-tempere-le-bilan-migratoire-du-gouvernement-meloni-20261228",
  "title": "Italie : à Trieste, l’afflux d’exilés tempère le bilan migratoire du gouvernement Meloni",
  "authors": [
    "example"
  ],
  "section": "International",
  "image_url": "https://i.f1g.fr/media/cms/1200x_cropupscale/2026/12/27/eb94228d23de6afaa2533abc109d0acd10ca183a4a7caf8df405309b9a7ba1bf.jpg",
  "paragraphs": [
    "Rubriques et services du Figaro",
    "Par Quentin Raverdy Envoyé spécial à Trieste"
  ],
  "updated_at": "2026-12-28T14:00:00+01:00",
  "description": "REPORTAGE - Rome se félicite d’avoir fortement limité les arrivées illégales sur son territoire. Mais sur cette étape de la « route des B…",
  "published_at": "2026-12-28T14:00:00+01:00"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `url` | string | URL of the article that was read. |
| `title` | string | Headline of the article. |
| `authors` | string[] | Names credited on the article, including news agencies. |
| `section` | string | Section of the newspaper, such as International. |
| `image_url` | string | URL of the main image. |
| `paragraphs` | string[] | Text of the page in reading order, one string per paragraph. |
| `updated_at` | string | Date and time of the last update, ISO 8601. |
| `description` | string | Standfirst published with the article. |
| `published_at` | string | Publication date and time, ISO 8601. |

## Le Figaro Search API

Get Le Figaro story links and headlines from a keyword, a section URL or the front page, to follow French news and feed article extraction.

`GET | POST https://api.piloterr.com/v2/lefigaro/search` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | — | A keyword for the search of Le Figaro, or the URL of a page on lefigaro.fr. Leave empty for the front page. |
| `page` | number | — | Page number, starting at 1. Front page and section results come 20 per page; it does not fetch further keyword results. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/lefigaro/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "climat",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type LeFigaroSearch = {
  results?: {
    url?: string;
    title?: string;
  }[];
  pagination?: {
    next?: unknown;
    page?: number;
    per_page?: number;
    total_pages?: number;
    total_results?: number;
  };
};

const params = new URLSearchParams({
  "query": "climat",
});

const response = await fetch(`https://api.piloterr.com/v2/lefigaro/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as LeFigaroSearch;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/lefigaro/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "climat"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "url": "https://immobilier.lefigaro.fr/article/a-paris-un-syndic-condamne-pour-avoir-ignore-pendant-pres-d-un-an-les-reclamations-d-un-couple-de-…",
      "title": "À Paris, un syndic condamné pour avoir ignoré pendant près d’un an les réclamations d’un couple de copropriétaires"
    },
    {
      "url": "https://immobilier.lefigaro.fr/article/ils-ont-casse-le-thermometre-pourquoi-les-dpe-de-classe-c-vont-devenir-la-norme-meme-sans-travaux-…",
      "title": "«Ils ont cassé le thermomètre» : pourquoi les DPE de classe C vont devenir la norme, même sans travaux dans les logements"
    }
  ],
  "pagination": {
    "next": null,
    "page": 1,
    "per_page": 20,
    "total_pages": 2,
    "total_results": 40
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] | Story links, each with title, url and, when the link carries a picture, image_url. |
| `results[].url` | string |  |
| `results[].title` | string |  |
| `pagination` | object | page, per_page (links returned), total_results, total_pages (both null for a keyword search) and next. |
| `pagination.next` | null |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | integer |  |
| `pagination.total_results` | integer |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Article | Search |
|---|---|---|
| cURL (Bash) | [`article`](examples/curl/article.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`article`](examples/php/article.php) | [`search`](examples/php/search.php) |
| C# | [`article`](examples/csharp/Article.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`article`](examples/go/article.go) | [`search`](examples/go/search.go) |
| Java | [`article`](examples/java/ArticleExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`article`](examples/ruby/article.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`article`](examples/nodejs/article.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Media monitoring** — Track mentions of your brand, competitors or topics as soon as stories are published.
- **News aggregation** — Build feeds and digests from front pages, sections and keyword searches.
- **NLP & sentiment analysis** — Run classification, entity extraction or sentiment models on clean article text.
- **Market intelligence** — Follow sector news for research, alerts and reports.
- **LLM grounding** — Feed AI agents and RAG pipelines with fresh, structured articles.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — Le Figaro plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=lefigaro-scraper).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape Le Figaro?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice. Article text is usually protected by copyright: monitoring headlines and links is common, but republishing full articles generally requires the publisher's permission.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/lefigaro/article` **100**, `/v2/lefigaro/search` **100**. See the [Piloterr website](https://www.piloterr.com?utm_source=github&utm_medium=referral&utm_campaign=lefigaro-scraper) for plans.

### What data does the Le Figaro API return?

Each endpoint returns structured JSON: **Le Figaro Article** — `url`, `title`, `authors`, `section`, `image_url`, `paragraphs`; **Le Figaro Search** — `results[]`, `results[].url`, `results[].title`, `pagination`, `pagination.next`, `pagination.page`.

### How do I paginate Le Figaro results?

Use the `page` parameter and keep requesting while the response indicates more results.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [20 Minutes Scraper API](https://github.com/piloterr/20minutes-scraper)
- [ABC News Australia Scraper API](https://github.com/piloterr/abcnetau-scraper)
- [Actu-Environnement Scraper API](https://github.com/piloterr/actuenvironnement-scraper)
- [Al Jazeera Scraper API](https://github.com/piloterr/aljazeera-scraper)
- [Al-Monitor Scraper API](https://github.com/piloterr/almonitor-scraper)
- [Ars Technica Scraper API](https://github.com/piloterr/arstechnica-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=lefigaro-scraper).
- 🔑 [Get your API key](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=lefigaro-scraper).

---

<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=lefigaro-scraper">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=lefigaro-scraper">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>Le Figaro is a trademark of its respective owner. This repository is not affiliated with or endorsed by Le Figaro. Examples are released under the MIT license.</sub>
