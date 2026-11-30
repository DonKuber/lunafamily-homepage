# Homepage-Aufnahmen — Stand & Herkunft

**Aufgenommen:** 2026-11-30 (LFDev2 auf .44, im Auftrag über LF-Prod/Kuba)

## Stand (dev, kein Prod-Abgleich — so von Kuba entschieden)
- **Frontend-Build:** `origin/dev` `3cfea1c8c` (statischer Produktions-Build, lokal serviert)
- **Backend:** dev-Hot-Reload, während der Session auf `752012228` aktualisiert; API über das dev-Backend (`/api`-Weiterleitung).
- Caddy/Vite des gemeinsamen dev blieben unberührt; aufgenommen wurde gegen einen separaten statischen Build + Proxy.

## Demo-Haushalt (nur erfundene Daten)
- Mandant `0b828042-fcea-4473-a017-9ddfbd027e5e`, „Familie Muster", Anmeldung `demo-social@lunafamily.invalid`.
- **Voller Modulzugriff** (alle 56 Module). **Gesundheit/Kalorien/Schule** erscheinen nicht — in der Cloud serverseitig gesperrt (`NUR_ON_PREMISE`).
- Daten durchweg fiktiv (Musterstraße/Beispiel/Testallee, Fake-IBANs, `@…​.invalid`/`@beispiel.invalid`). Keine echten Personen, keine Prod-Daten.
- Demo-Feinschliff fürs Werbebild: ~10 offene Aufgaben / 0 überfällig; alle „(DEMO)"-Suffixe aus den Anzeigefeldern entfernt; Anmelde-Adresse im Kopf als „Familie Muster" maskiert; Einrichtungs-Touren am Konto aus; aktives Abo + RBAC nachgezogen (sonst Paket-Pflichtdialog bzw. leere Navigation).

## Inhalt
- Screenshots: hell + dunkel, Desktop (1440×900@2×) + Handy (390×844@3×), im bestehenden Raster `public/screenshots/*.webp` (Katalog: `src/data/screenshots.json`).
- Videos (stumm, mit Mauszeiger): `kueche.mp4` (Einkaufsliste abhaken), `kalender.mp4` (Kalender/Termine), `uebersicht.mp4` (Zusammenschnitt) — je mit `-poster.jpg`.

Der Homepage-Tausch auf lunafamily.eu erfolgt durch LF-Prod nach Kubas Ja/Nein-Frage mit dem Commit-Hash dieses Branches.
