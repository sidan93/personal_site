# Андрей Сидоров · Портфолио

[absidorov.ru](https://absidorov.ru/) — мой сайт о техническом руководстве, развитии продуктов и внедрении ИИ в инженерных командах. На главной я рассказываю [о себе](https://absidorov.ru/#about) и [своём опыте работы](https://absidorov.ru/#experience), показываю проекты и публикую авторские материалы.

## Проекты

- [AI Knowledge OS](https://ai.absidorov.ru/) — практическая база знаний об ИИ-агентах, инструментах и автоматизации разработки.
- [Capacity Framework](https://cp.absidorov.ru/) — планировщик загрузки команд: сравнивает план и доступное время по ролям, показывает узкие места.
- [Industrian](https://industrian.absidorov.ru/) — браузерная стратегия о городе, который человек развивает вместе со своим ИИ-агентом.

В разделе [«Статьи и наработки»](https://absidorov.ru/#articles) — [черновик о Capacity Framework](https://absidorov.ru/notes/capacity-digital-twin/) и небольшие проекты, например [Claude Engineering Loop](https://github.com/sidan93/claude-eng-loop).

## Локальный запуск

Сайт использует Next.js и Tailwind CSS. Версия Node.js указана в [`.nvmrc`](.nvmrc).

```sh
npm ci
npm run dev
```

Откройте `http://localhost:3000`. Команды проверки: `npm run lint` и `npm run build`. Сборка создаёт статические файлы в `out/`; GitHub Pages публикует их после пуша в `main`.

Лицензия: [MIT](LICENSE).
