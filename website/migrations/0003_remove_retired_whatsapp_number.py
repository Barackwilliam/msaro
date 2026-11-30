"""Data migration: the second WhatsApp number (0795 852 413) is no longer in use.

Clears it from existing site settings so it disappears from the floating WhatsApp
menu. Only touches rows that still hold exactly that number; safe to run twice.
"""
from django.db import migrations

RETIRED_NUMBER = "255795852413"
RETIRED_DISPLAY = "0795 852 413"


def clear_retired_number(apps, schema_editor):
    SiteSettings = apps.get_model("website", "SiteSettings")
    for row in SiteSettings.objects.all():
        changed = {}
        if row.whatsapp2_number.replace(" ", "").lstrip("+") == RETIRED_NUMBER:
            changed["whatsapp2_number"] = ""
        if row.whatsapp2_display.strip() == RETIRED_DISPLAY or "795852413" in row.whatsapp2_display.replace(" ", ""):
            changed["whatsapp2_display"] = ""
        if changed:
            SiteSettings.objects.filter(pk=row.pk).update(**changed)


class Migration(migrations.Migration):

    dependencies = [("website", "0002_rename_to_mussa_guide")]

    operations = [migrations.RunPython(clear_retired_number, migrations.RunPython.noop)]
