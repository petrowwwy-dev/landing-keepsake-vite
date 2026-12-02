# Keepsake — лабораторна робота №9

Перенесення лендінгу лабораторної №7 на Vite, Pug і SCSS.

Демо (після успішного розгортання): https://petrowwwy-dev.github.io/landing-keepsake-vite/

## Запуск

Потрібен Node.js 22 LTS (версія не нижче вимог Vite).

```sh
npm install
npm run dev
npm run build
npm run preview
npm run images
npm run format
npm run lint
```

## Архітектура

- layouts, pages — наслідування шаблонів Pug.
- components/sections — окремі секції.
- data, mixins — масиви даних, each, кнопки, картки та picture.
- styles/abstracts — токени, mq(), rem(); base і components — стилі.
- PostCSS / Autoprefixer — префікси для останніх двох версій Chrome, Firefox, Edge, Safari та iOS Safari.
- Sharp — генерація AVIF, WebP і JPEG; Prettier, Stylelint, Husky та lint-staged — контроль коду.

## Перевірки

Публікація налаштовується через GitHub Actions (Settings → Pages → GitHub Actions). Результати збірки, lint, W3C та порівняння розмірів ще потребують фактичної перевірки; показники не наведені без вимірювання.
