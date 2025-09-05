import json
from django.core.management.base import BaseCommand
from movies.models import Movie  # поменяй, если у тебя модель в другом app


class Command(BaseCommand):
    help = "Импорт фильмов из JSON в модель Movie"

    def add_arguments(self, parser):
        parser.add_argument("json_path", type=str, help="Путь к JSON файлу")

    def handle(self, *args, **options):
        json_path = options["json_path"]

        try:
            with open(json_path, "r", encoding="utf-8") as f:
                try:
                    # сначала пробуем считать как список/словарь
                    data = json.load(f)
                except json.JSONDecodeError:
                    # если не получилось — читаем построчно
                    f.seek(0)
                    data = [json.loads(line) for line in f if line.strip()]
        except Exception as e:
            self.stderr.write(self.style.ERROR(f"Ошибка чтения JSON: {e}"))
            return

        if isinstance(data, dict):
            data = [data]

        created, updated = 0, 0

        for item in data:
            obj, is_created = Movie.objects.update_or_create(
                content_id=item.get("contend_id") or item.get("content_id"),
                defaults={
                    "title": item.get("title", ""),
                    "image": item.get("image", ""),
                    "genres": item.get("genres", ""),
                    "original_language": item.get("original_language", ""),
                    "overview": item.get("overview", ""),
                    "popularity": item.get("popularity", 0.0),
                    "status": item.get("status", ""),
                    "vote_average": item.get("vote_average", 0.0),
                    "vote_count": item.get("vote_count", 0),
                    "type": item.get("type", ""),
                    "number_of_episodes": item.get("number_of_episodes", 0),
                    "number_of_seasons": item.get("number_of_seasons", 0),
                    "production_countries": item.get("production_countries", ""),
                    "production_companies": item.get("production_companies", ""),
                    "fun": item.get("fun", 0.0),
                    "sadness": item.get("sadness", 0.0),
                    "cosiness": item.get("cosiness", 0.0),
                    "drive": item.get("drive", 0.0),
                    "reflect": item.get("reflect", 0.0),
                    "off_head": item.get("off_head", 0.0),
                    "love": item.get("love", 0.0),
                    "to_be_alone": item.get("to_be_alone", 0.0),
                    "watching_alone": item.get("watching_alone", 0.0),
                    "watching_with_friends": item.get("watching_with_friends", 0.0),
                    "watching_with_family": item.get("watching_with_family", 0.0),
                },
            )
            if is_created:
                created += 1
            else:
                updated += 1

        self.stdout.write(self.style.SUCCESS(
            f"Импорт завершён! Добавлено: {created}, обновлено: {updated}"
        ))
