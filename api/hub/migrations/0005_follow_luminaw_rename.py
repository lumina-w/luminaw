from django.db import migrations

# Renamed on 2026-12-12, before repositories stored GitHub's id; without this
# the next refresh would add lumina-w/luminaw as a new row and leave the old
# one behind with its product.
RENAMES = {"lumina-w/luminaw-os-back": "lumina-w/luminaw"}


def follow_renames(apps, schema_editor):
    Repository = apps.get_model("hub", "Repository")
    for old, new in RENAMES.items():
        if Repository.objects.filter(full_name=new).exists():
            continue
        Repository.objects.filter(full_name=old).update(full_name=new, html_url=f"https://github.com/{new}")


class Migration(migrations.Migration):
    dependencies = [("hub", "0004_repository_github_id")]

    operations = [migrations.RunPython(follow_renames, migrations.RunPython.noop)]
