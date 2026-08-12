#!/bin/zsh
# OctoForty dev server — lancé par le LaunchAgent com.octoforty.dev
# Démarre `cargo tauri dev` (Vite HMR + fenêtre native) pour que la fenêtre
# reflète toujours le dernier code source.

export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.cargo/bin:$PATH"

cd "/Users/nicolassartral/nimrod/octoforty" || exit 1

exec cargo tauri dev
