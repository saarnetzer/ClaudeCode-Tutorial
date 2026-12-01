#!/usr/bin/env bash
# Appends ?v=<version> to the site's own scripts, stylesheet and search index,
# so a browser fetches fresh copies right after each deploy instead of serving
# cached ones for up to 10 minutes. Runs on the deploy copy only; main is untouched.
set -euo pipefail
v="${1:?usage: cache-bust.sh <version>}"

find . -name '*.html' -not -path './.git/*' -print0 |
  xargs -0 sed -i -E "s#(src|href)=\"((\.\./|/ClaudeCode-Tutorial/)?(app\.js|changelog\.js|style\.css))\"#\1=\"\2?v=${v}\"#g"

sed -i "s#fetch('search-index.json')#fetch('search-index.json?v=${v}')#" app.js
