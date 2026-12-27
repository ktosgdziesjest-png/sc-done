# Super Capibara

Platformówka 2D działająca **w 100% offline** (PWA oraz aplikacja Android na Capacitor).

## Zawartość gry

- **10 światów, 50 poziomów** — każdy świat ma własny klimat, muzykę, potwory, bossa oraz indywidualnie dopasowane drzwi kończące poziom:
  1. **Słoneczna Kraina** (1-1 – 1-5)
  2. **Złote Wydmy** (2-1 – 2-5)
  3. **Wulkaniczny Żar** (3-1 – 3-5)
  4. **Podniebna Cytadela** (4-1 – 4-5)
  5. **Mroczna Noc** (5-1 – 5-5)
  6. **Lodowa Kraina** (6-1 – 6-5) — Yeti, Lodowy Szlam, Śnieżna Sowa, Król Mrozu
  7. **Koralowa Głębia** (7-1 – 7-5) — Krab, Meduza, Rozdymka, Kraken
  8. **Fabryka Zębatek** (8-1 – 8-5) — Robot, Dron Zębatkowy, Działko Parowe, MegaBot
  9. **Kryształowe Jaskinie** (9-1 – 9-5) — Kryształowy Golem, Nietoperz Zarodnikowy, Pryzmatyczny Ognik, Królowa Kryształów
  10. **Kosmiczna Stacja** (10-1 – 10-5) — Kosmiczny Żel, UFO, Astro-Szlam, Gwiezdny Władca
- **Mapa progresywna** — plansze odblokowują się kolejno jako punkty na mapie każdego świata po przejściu poprzedniego poziomu.
- **Zabawne czapki z cegieł** — losowo po rozbiciu cegły wypada śmieszna czapka dla awatara, która znika z głowy po ukończeniu 3 poziomów.
- **20 postaci i skórek** (w tym jednorożec Tęcza, piesek Papi i kotek Leon) w komiksowo-realistycznej oprawie z cieniowaniem, puszystym futerkiem i animowanymi akcesoriami.
- **Tryb 1 gracza oraz 2 graczy Co-op** na jednym ekranie z ratowaniem z bańki.
- **12 unikalnych ścieżek dźwiękowych** generowanych lokalnie przez Web Audio API (bez plików zewnętrznych).
- **W pełni offline**: czcionki Fredoka i Nunito wbudowane są w pakiet aplikacji, a Service Worker (Workbox) zapisuje w pamięci wszystkie zasoby gry.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Testy, lint i build produkcyjny (offline PWA)

```bash
npm test
npm run lint
npm run build
```

Po zbudowaniu katalog `dist/` zawiera kompletną aplikację działającą bez dostępu do internetu.

## Budowa aplikacji Android (APK)

Projekt Android (Capacitor 8) znajduje się w katalogu `android/`. Szczegóły znajdziesz w [`ANDROID_BUILD.md`](./ANDROID_BUILD.md).

```bash
npm run android:sync
npm run android:open
```

Możesz też zbudować gotowy plik `.apk` automatycznie na GitHubie za pomocą dołączonego workflow `.github/workflows/android-apk.yml`.
