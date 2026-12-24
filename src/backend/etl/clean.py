import pandas as pd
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