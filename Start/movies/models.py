from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

# Жанры на русском
GENRE_CHOICES = [
    ('crime', 'Криминал'),
    ('comedy', 'Комедия'),
    ('family', 'Семейный'),
    ('drama', 'Драма'),
    ('romance', 'Романтика'),
    ('melodrama', 'Мелодрама'),
    ('thriller', 'Триллер'),
    ('detective', 'Детектив'),
    ('biography', 'Биография'),
    ('fiction', 'Фантастика'),
    ('fantasy', 'Фэнтези'),
    ('adventure', 'Приключения'),
    ('mystery', 'Мистика'),
]

STATUS_CHOICES = [
    ('completed', 'Завершено'),
    ('release', 'Выпущено'),
    ('planned', 'В планах'),
]

TYPE_CHOICES = [
    ('film', 'Фильм'),
    ('series', 'Сериал'),
]

# валидаторы для диапазона 0-5
range_0_5 = [MinValueValidator(0.0), MaxValueValidator(5.0)]

class Movie(models.Model):
    content_id = models.IntegerField(unique=True, verbose_name="ID контента", blank=True, null=True)
    title = models.CharField(max_length=255, verbose_name="Название")

    image = models.ImageField(
        upload_to="data/images/",
        blank=True,
        null=True,
        verbose_name="Постер/Изображение"
    )

    genres = models.CharField(max_length=255, choices=GENRE_CHOICES, verbose_name="Жанры")
    original_language = models.CharField(max_length=20, verbose_name="Язык оригинала")
    overview = models.TextField(verbose_name="Описание")

    popularity = models.FloatField(verbose_name="Популярность")
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, verbose_name="Статус")
    vote_average = models.FloatField(verbose_name="Средняя оценка")
    vote_count = models.IntegerField(verbose_name="Количество голосов")
    type = models.CharField(max_length=50, choices=TYPE_CHOICES, verbose_name="Тип (фильм/сериал)")

    number_of_episodes = models.IntegerField(verbose_name="Количество эпизодов")
    number_of_seasons = models.IntegerField(verbose_name="Количество сезонов")

    production_countries = models.CharField(max_length=255, verbose_name="Страны производства")
    production_companies = models.CharField(max_length=255, verbose_name="Компании производства")

    # дополнительные "эмоции" с диапазоном 0-5
    fun = models.FloatField(verbose_name="Веселье", validators=range_0_5)
    sadness = models.FloatField(verbose_name="Грусть", validators=range_0_5)
    cosiness = models.FloatField(verbose_name="Уют", validators=range_0_5)
    drive = models.FloatField(verbose_name="Драйв", validators=range_0_5)
    reflect = models.FloatField(verbose_name="Размышления", validators=range_0_5)
    off_head = models.FloatField(verbose_name="Отключение от мыслей", validators=range_0_5)
    love = models.FloatField(verbose_name="Любовь", validators=range_0_5)
    to_be_alone = models.FloatField(verbose_name="Быть одному", validators=range_0_5)

    # поведение при просмотре с диапазоном 0-5
    watching_alone = models.FloatField(verbose_name="Смотрю один", validators=range_0_5)
    watching_with_friends = models.FloatField(verbose_name="Смотрю с друзьями", validators=range_0_5)
    watching_with_family = models.FloatField(verbose_name="Смотрю с семьей", validators=range_0_5)

    class Meta:
        verbose_name = "Фильм"
        verbose_name_plural = "Фильмы"

    def save(self, *args, **kwargs):
        if self.content_id is None:
            last_movie = Movie.objects.order_by('-content_id').first()
            self.content_id = last_movie.content_id + 1 if last_movie else 1
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} ({self.content_id})"
