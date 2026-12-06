# Fitness App – Mobilní aplikace (AP5PM)

Mobilní fitness aplikace pro sledování pohybových aktivit, tréninků a plnění denního kalorického cíle, vyvinutá pomocí frameworku **Ionic** (Angular standalone) a **Capacitor** pro platformu **Android**.

## Autor
* **Tomáš Přikryl**

---

## Hlavní funkce aplikace

* **Přehled (`Tab 1`)**
  * Zobrazení aktuálně spálených kalorií vůči nastavenému dennímu cíli, souhrn minut pohybu a kroků.
  * Rychlé spuštění tréninku.
  * Seznam uložených tréninků s možností otevřít detail aktivity (`ion-modal`) a trénink smazat.
* **Trénink & živé měření (`Tab 2`)**
  * **Živý režim (Live):** Stopky v reálném čase, měření ušlé vzdálenosti pomocí GPS (`@capacitor/geolocation`) s filtrováním GPS šumu a automatický výpočet odhadovaných spálených kalorií.
  * **Ruční zadání:** Možnost zpětně zapsat libovolný trénink (název, typ aktivity, délka v minutách, kalorie).
* **Statistiky & cíle (`Tab 3`)**
  * Vizuální ukazatel plnění denního kalorického cíle (`ion-progress-bar`).
  * Přehled celkových spálených kalorií, odtrénovaných minut, počtu tréninků a průměru kalorií na jeden trénink.
  * Nastavení a trvalé uložení vlastního denního cíle kalorií.
* **Perzistence dat a vzhled**
  * Veškeré tréninky i denní cíl jsou ukládány lokálně do zařízení pomocí `@capacitor/preferences`.
  * Aplikace využívá jednotný **černo-oranžový dark mode** a vlastní ikonu aplikace pro Android.

---

## Použité technologie

* **Ionic Framework** (`@ionic/angular/standalone`)
* **Angular** (Standalone komponenty, Signals, Computed)
* **TypeScript / SCSS**
* **Capacitor 8** (`@capacitor/core`, `@capacitor/android`)
  * `@capacitor/preferences` – lokální ukládání tréninků a uživatelského cíle
  * `@capacitor/geolocation` – nativní sledování GPS polohy a výpočet vzdálenosti (Haversineův vzorec)

---

## Struktura projektu

```text
src/
├── app/
│   ├── services/
│   │   └── workout.service.ts    # Správa stavu (Signals) a perzistence (Preferences)
│   ├── tabs/                     # Spodní navigační lišta (Přehled, Trénink, Statistiky)
│   ├── tab1/                     # Přehled dnešní aktivity, seznam a detail tréninku
│   ├── tab2/                     # Živé GPS měření a formulář pro ruční přidání tréninku
│   └── tab3/                     # Statistiky a nastavení denního cíle kalorií
└── theme/
    └── variables.scss            # Barevné schéma aplikace (černo-oranžový dark mode)
