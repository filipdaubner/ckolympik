#!/bin/bash
# Spustí náhľad webu na http://localhost:8080 (dvojklik na tento súbor)
cd "$(dirname "$0")"
(sleep 1; open "http://localhost:8080") &
python3 -m http.server 8080
