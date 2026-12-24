import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.engine import URL

# فایل .env در ریشه پروژه (Digikala) است
load_dotenv(Path(__file__).resolve().parents[3] / ".env")

engine = create_engine(
    URL.create(
        "postgresql+psycopg2",
        username=os.environ["PG_USER"],
        password=os.environ["PG_PASSWORD"],
        host="127.0.0.1",
        port=5432,
        database="digikala",
    )
)


def write_chunk(df, table_name, engine, first_chunk):
    df.to_sql(
        table_name,
        engine,
        if_exists="replace" if first_chunk else "append",
        index=False,
        chunksize=1000,
    )