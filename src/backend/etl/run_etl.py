import pandas as pd
from pathlib import Path

from .clean import clean_chunk
from .export import engine, write_chunk

# مسیر پوشه data (ساختار فعلی : Digikala/src/backend/etl/run_etl.py)
BASE_DIR = Path(__file__).resolve().parents[3]
DATA_DIR = BASE_DIR / "data"

CHUNK_SIZE = 100_000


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

        write_chunk(chunk, table_name, engine, first_chunk)

        first_chunk = False
        print(f"Processed: {total_before:,} | Output: {total_after:,}")

    print(f"Finished -> table '{table_name}'")
    print(f"Rows before: {total_before:,} | Rows after: {total_after:,}")


if __name__ == "__main__":
    csv_to_sql("digikala-products.csv", "products_clean", engine)
    csv_to_sql("digikala-comments.csv", "comments_clean", engine)