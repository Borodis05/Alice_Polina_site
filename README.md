# Сайт ГУМРФ

Статический сайт на HTML, CSS и JavaScript. Исходные страницы и изображения находятся в `my-first-site/`.

## Запуск

Нужны Docker Engine и Docker Compose либо запущенный Docker Desktop.

```sh
docker compose up -d --build
```

Сайт доступен по адресу http://localhost:8080.

Чтобы выбрать другой порт, создайте в корне файл `.env` со строкой `PORT=8081` и повторите команду запуска.

## Управление

```sh
docker compose ps
docker compose logs -f web
docker compose down
```

После изменения файлов сайта повторите `docker compose up -d --build`.

Nginx раздаёт сайт на порту 80 внутри контейнера. Compose проверяет доступность главной страницы и перезапускает контейнер после сбоя или перезапуска Docker.
