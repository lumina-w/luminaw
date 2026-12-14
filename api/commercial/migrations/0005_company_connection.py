from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('commercial', '0004_whatsapp_bird_address'),
    ]

    operations = [
        migrations.CreateModel(
            name='CompanyConnection',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('provider', models.CharField(choices=[('gmail', 'Gmail'), ('drive', 'Google Drive')], max_length=5, unique=True)),
                ('account_email', models.EmailField(max_length=254)),
                ('drive_folder_id', models.CharField(blank=True, max_length=128)),
                ('paused', models.BooleanField(default=False)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
            ],
            options={
                'ordering': ['provider'],
                'constraints': [models.CheckConstraint(condition=models.Q(models.Q(('drive_folder_id', ''), ('provider', 'gmail')), models.Q(('provider', 'drive'), models.Q(('drive_folder_id', ''), _negated=True)), _connector='OR'), name='commercial_company_connection_provider_resource')],
            },
        ),
    ]
