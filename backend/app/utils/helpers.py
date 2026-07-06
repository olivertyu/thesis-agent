import re


def clean_text(text: str) -> str:

    text = re.sub(r"<.*?>", "", text)

    text = re.sub(r"http\S+", "", text)

    text = re.sub(r"\d+", " ", text)

    text = re.sub(r"[^a-zA-Z\s]", " ", text)

    text = re.sub(r"\s+", " ", text)

    return text.strip().lower()