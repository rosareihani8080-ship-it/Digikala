import pandas as pd
from pathlib import Path
from sqlalchemy import create_engine

# مسیر پوشه data (ساختار فعلی : Digikala/src/backend/etl/clean_csv.py)
BASE_DIR = Path(__file__).resolve().parents[3]
DATA_DIR = BASE_DIR / "data"

CHUNK_SIZE = 100_000

engine = create_engine(
    "mssql+pyodbc://@localhost/digikala"
    "?driver=ODBC+Driver+17+for+SQL+Server"
    "&trusted_connection=yes",
    fast_executemany=True,
)


def clean_chunk(
        df):
    # تمیز کردن اسم ستون‌ها
    df.columns = (
        df.columns
        .astype(str)
        .str.strip()
        .str.lower()
        .str.replace(" ", "_")
    )

    # تمیز کردن ستون‌های متنی
    for col in df.select_dtypes(include=["object", "string"]).columns:
        df[col] = (
            df[col]
            .astype("string")
            .str.strip()
            .replace("", pd.NA)
        )

    # حذف ردیف‌های کاملاً تکراری (فقط داخل هر چانک)
    return df.drop_duplicates()


def csv_to_sql(input_file, table_name, engine):
    input_path = DATA_DIR / input_file
    first_chunk = True
    total_before = 0
    total_after = 0

    print(f"\nProcessing: {input_file}")

    for chunk in pd.read_csv(input_path, chunksize=CHUNK_SIZE, low_memory=False):
        total_before += len(chunk)
        chunk = clean_chunk(chunk)
        total_after += len(chunk)

        chunk.to_sql(
            table_name,
            engine,
            if_exists="replace" if first_chunk else "append",
            index=False,
            chunksize=1000,
        )

        first_chunk = False
        print(f"Processed: {total_before:,} | Output: {total_after:,}")

    print(f"Finished -> table '{table_name}'")
    print(f"Rows before: {total_before:,} | Rows after: {total_after:,}")


if __name__ == "__main__":
    csv_to_sql("digikala-products.csv", "products_clean", engine)
    csv_to_sql("digikala-comments.csv", "comments_clean", engine)