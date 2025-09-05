from django.db.models import F, Value, FloatField, ExpressionWrapper, Sum
from django.db.models.functions import Abs
from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Movie
from .serializers import MovieSerializer

class MovieViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Movie.objects.all()
    serializer_class = MovieSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]

    filterset_fields = {
        "type": ["exact"],
        "status": ["exact"],
        "genres": ["exact", "icontains"],
    }

    search_fields = ["title", "genres", "production_countries", "production_companies"]

    def get_queryset(self):
        qs = Movie.objects.all()
        params = self.request.query_params

        # Эмоции и категории
        emotions = {
            "fun": params.get("fun"),
            "sadness": params.get("sadness"),
            "cosiness": params.get("cosiness"),
            "drive": params.get("drive"),
            "reflect": params.get("reflect"),
            "off_head": params.get("off_head"),
            "love": params.get("love"),
            "to_be_alone": params.get("to_be_alone"),
        }

        # Формируем аннотации для разницы
        total_diff_expressions = []
        for emo, val in emotions.items():
            if val is not None:
                try:
                    num_val = float(val)
                except ValueError:
                    continue
                expr = ExpressionWrapper(
                    Abs(F(emo) - Value(num_val)),
                    output_field=FloatField()
                )
                qs = qs.annotate(**{f"{emo}_diff": expr})
                total_diff_expressions.append(expr)

        # Суммируем все diff для общей "близости"
        if total_diff_expressions:
            total_diff = total_diff_expressions[0]
            for expr in total_diff_expressions[1:]:
                total_diff = total_diff + expr
            qs = qs.annotate(total_diff=total_diff).order_by("total_diff")

        # Фильтруем по формату
        movie_type = params.get("type")
        if movie_type in ["film", "series"]:
            qs = qs.filter(type=movie_type)

        # Фильтруем по поведению при просмотре
        if params.get("watching_alone") is not None:
            qs = qs.filter(watching_alone__gte=float(params.get("watching_alone")))
        if params.get("watching_with_friends") is not None:
            qs = qs.filter(watching_with_friends__gte=float(params.get("watching_with_friends")))
        if params.get("watching_with_family") is not None:
            qs = qs.filter(watching_with_family__gte=float(params.get("watching_with_family")))

        return qs
