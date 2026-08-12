import React from "react";
import ReactDOM from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import App from "./App";
import "./styles.css";

// Schema version : à incrémenter à chaque refonte du modèle de données
// localStorage. Si la version stockée diffère, on clear tout — l'utilisateur
// repart sur les INITIAL_NODES sans avoir à toucher à la console.
const SCHEMA_VERSION = "8";
const SCHEMA_KEY = "radar-schema-version";
if (localStorage.getItem(SCHEMA_KEY) !== SCHEMA_VERSION) {
  // Préserve uniquement les snapshots — l'historique survit aux migrations.
  const snapshots = localStorage.getItem("radar-week-snapshots-v2");
  localStorage.clear();
  if (snapshots) localStorage.setItem("radar-week-snapshots-v2", snapshots);
  localStorage.setItem(SCHEMA_KEY, SCHEMA_VERSION);
}

if (import.meta.env.DEV) {
  // Dev : nettoyer tout SW + caches issus d'un build/preview précédent
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((r) => r.unregister());
    });
  }
  if ("caches" in window) {
    caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
  }
} else {
  registerSW({ immediate: true });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
