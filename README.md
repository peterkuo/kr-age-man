# Korea Man-Nai & Legal Age Slider (`kr-age-man`)

Live tool: [https://peterkuo.github.io/kr-age-man/](https://peterkuo.github.io/kr-age-man/) · More tools: [TaiOne Web Apps](https://peterkuo.github.io/webApps/)

An instant, offline-ready slider comparing South Korea's **Man-Nai** (legal full age), **Yeon-Nai** (calendar-year age for alcohol/tobacco & military conscription), **traditional Korean age**, and **12-animal zodiac (60-year cycle)** — running 100% locally in your browser with zero uploads.

> **Region scope (`KR`):** Tailored to South Korean statutory age rules (Framework Act on Administration & Civil Act Man-Nai standardization effective June 28, 2023; Youth Protection Act; Military Service Act; Public Official Election Act). Provided for local reference only — not formal legal or administrative advice.

## Features

- **Instant Birth-Year Slider & Steppers:** Drag smoothly across `1920–present` or step year-by-year with zero layout jitter (`tabular-nums`).
- **Side-by-Side Comparison:** Compare **Man-Nai** (with exact birthday status and `D-day` countdown), **Yeon-Nai**, and **Traditional Korean Age** at a glance.
- **Korean Legal Thresholds:** Live eligibility status for Alcohol & Tobacco (`Yeon-Nai 19`), Military Physical Exam (`Yeon-Nai 19`), Voting & Driver's License (`Man-Nai 18+`), and Civil Act Majority (`Man-Nai 19`).
- **60-Year Cycle Zodiac:** Clean Korean seal badge with Heavenly Stems & Earthly Branches (`갑자`–`계해`) and Jan–Feb Lunar New Year reminder.
- **Share & Undo:** Copy/share a readable summary + deep link (`#birth=YYYY-MM-DD&ref=YYYY-MM-DD`), or reset with a 4-second Undo toast.

## Languages & Privacy

- **UI Languages (`KR` Region-Locked):** Supports Korean (`ko`) and English (`en`), with all other device locales safely falling back to English (`en`).
- **Privacy:** Calculations run entirely on your device. Only your chosen language and last input dates are stored in `localStorage` (no personal data leaves your device or enters URLs/analytics).
- **Page views:** On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under `/kr-age-man/` without URL parameters, fragments, or user input. Local previews and `offline.html` do not send analytics.

## Updates and Offline Use

- Browser tabs check for updates automatically on open.
- Installed home-screen apps update manually via **? → Check for updates and install**.
- Press `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a self-contained single-file `offline.html` that works offline with `file://`.

## Development

Requires Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and License

Written by **TaiOne**. Released under the [MIT License](LICENSE). · [Handoff](docs/HANDOFF.md)
