#!/usr/bin/env bash
# Le Figaro Article API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./article.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/lefigaro/article" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.lefigaro.fr/international/italie-a-trieste-l-afflux-d-exiles-tempere-le-bilan-migratoire-du-gouvernement-meloni-20261228
