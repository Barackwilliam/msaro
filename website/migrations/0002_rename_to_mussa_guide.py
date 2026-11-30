"""Data migration: the company is now "Mussa Guide Tanzania" (mussaguidetanzania.com).

Updates text already saved in the database (site settings, SEO, page text, structured
data) so existing deployments don't keep showing the old name. Safe to run more than once.
"""
from django.db import migrations, models

REPLACEMENTS = [
    ("msaroguidetanzania", "mussaguidetanzania"),
    ("Msaro Guide", "Mussa Guide"),
    ("MSARO GUIDE", "MUSSA GUIDE"),
]
TEXT_FIELDS = (models.CharField, models.TextField)  # URLField/EmailField/SlugField are CharField subclasses


def _swap(value):
    for old, new in REPLACEMENTS:
        value = value.replace(old, new)
    return value


def rename_brand(apps, schema_editor):
    for model in apps.get_app_config("website").get_models():
        fields = [
            f.name for f in model._meta.get_fields()
            if isinstance(f, TEXT_FIELDS) and not f.primary_key and f.concrete
        ]
        if not fields:
            continue
        for row in model.objects.all().only("pk", *fields):
            changes = {}
            for name in fields:
                current = getattr(row, name)
                if isinstance(current, str):
                    updated = _swap(current)
                    if updated != current:
                        changes[name] = updated
            if changes:
                model.objects.filter(pk=row.pk).update(**changes)


class Migration(migrations.Migration):

    dependencies = [("website", "0001_initial")]

    operations = [migrations.RunPython(rename_brand, migrations.RunPython.noop)]
