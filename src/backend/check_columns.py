import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from django.db import connection

for table_name in ["products_clean", "comments_clean"]:
    print(f"\n--- {table_name} ---")

    with connection.cursor() as cursor:
        cursor.execute("""
            SELECT
                COLUMN_NAME,
                DATA_TYPE
            FROM INFORMATION_SCHEMA.COLUMNS
            WHERE TABLE_NAME = %s
            ORDER BY ORDINAL_POSITION
        """, [table_name])

        for column in cursor.fetchall():
            print(column)