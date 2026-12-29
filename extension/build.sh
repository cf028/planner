#!/bin/sh
# Packs the extension into the zip that the site offers for download.
cd "$(dirname "$0")" && rm -f island-focus.zip && mkdir -p /tmp/ifx/island-focus && rm -rf /tmp/ifx/island-focus/* && cp -r manifest.json *.js *.html look.css art.png fonts icons /tmp/ifx/island-focus/ && (cd /tmp/ifx && zip -qrX "$OLDPWD/island-focus.zip" island-focus) && ls -l island-focus.zip
