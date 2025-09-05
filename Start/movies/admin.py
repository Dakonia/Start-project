from django.contrib import admin
from django.utils.html import format_html
from .models import Movie


@admin.register(Movie)
class MovieAdmin(admin.ModelAdmin):
    list_display = (
        "content_id",
        "title",
        "genres",
        "original_language",
        "vote_average",
        "popularity",
        "poster_preview",
    )
    list_filter = ("original_language", "genres", "type", "status")
    search_fields = ("title", "content_id", "genres", "production_countries", "production_companies")
    readonly_fields = ("poster_big",) 

    def poster_preview(self, obj):
        if obj.image:
            return format_html(
                '<img src="/media/{}" width="50" height="75" style="object-fit:cover;"/>',
                obj.image,
            )
        return "—"
    poster_preview.short_description = "Постер"

    def poster_big(self, obj):
        if obj.image:
            return format_html(
                '<img src="/media/{}" width="200" style="object-fit:cover; border:1px solid #ddd; border-radius:8px;"/>',
                obj.image,
            )
        return "Нет изображения"
    poster_big.short_description = "Полный постер"
