from wordcloud import WordCloud, STOPWORDS
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import base64
from io import BytesIO
import re
from pathlib import Path
import spacy
nlp = spacy.load("en_core_web_sm")

BASE_DIR = Path(__file__).resolve().parent.parent.parent

STOPWORDS_FILE = BASE_DIR / "model" / "custom_stopwords.txt"

custom_stopwords = set(STOPWORDS)

# Default custom stopwords
custom_stopwords.update([
    "task",
    "tasks",
    "work",
    "company",
    "student",
    "internship",
    "intern",
    "using",
    "initial",
    "across",
    "system",
    "application",
    "project",
    "development"
])

if STOPWORDS_FILE.exists():

    with open(STOPWORDS_FILE, "r", encoding="utf-8") as f:

        for line in f:

            word = line.strip().lower()

            if word:
                custom_stopwords.add(word)


def clean_text(text: str) -> str:

    text = re.sub(r"<.*?>", "", text)

    text = re.sub(r"http\S+", "", text)

    text = re.sub(r"\d+", " ", text)

    text = re.sub(r"[^a-zA-Z\s]", " ", text)

    text = re.sub(r"\s+", " ", text)

    return text.strip().lower()


def preprocess_text(text: str):

    cleaned = clean_text(text)

    if not cleaned:
        return ""

    # limit size aggressively
    cleaned = cleaned[:50000]

    # fallback if spacy unavailable
    if nlp is None:
        return cleaned

    try:

        doc = nlp(cleaned)

        tokens = [
            token.lemma_.lower()
            for token in doc
            if token.is_alpha
            and token.lemma_.lower() not in custom_stopwords
            and len(token.lemma_) > 2
        ]

        return " ".join(tokens)

    except Exception as e:

        print("PREPROCESS ERROR:", e)

        return cleaned
    
import re
import pdfplumber
from io import BytesIO


def extract_sections(file_bytes):

    sections = {
        "Tasks Done": [],
        "Accomplishments": [],
        "Challenges Faced": [],
        "Learning Growth": []
    }

    current_section = None

    full_text = ""

    try:

        with pdfplumber.open(BytesIO(file_bytes)) as pdf:

            for page in pdf.pages[:15]:

                tables = page.extract_tables() or []

                for table in tables:

                    for row in table:

                        if not row:
                            continue

                        row_text = " ".join(
                            [str(cell) for cell in row if cell]
                        )

                        lower = row_text.lower()

                        # detect section headers
                        if "task list" in lower:

                            current_section = "Tasks Done"
                            continue

                        elif "main accomplishment" in lower:

                            current_section = "Accomplishments"
                            continue

                        elif "challenges faced" in lower:

                            current_section = "Challenges Faced"
                            continue

                        elif (
                            "learning / growth" in lower
                            or "learning growth" in lower
                        ):

                            current_section = "Learning Growth"
                            continue

                        # append content
                        if current_section:

                            cleaned = clean_text(row_text)

                            if cleaned:
                                sections[current_section].append(cleaned)


                try:
                    extracted_text = page.extract_text() or ""
                except Exception:
                    extracted_text = ""

                full_text += extracted_text + "\n"


        if all(len(v) == 0 for v in sections.values()):

            patterns = {

                "Tasks Done": [
                    r"1\.?\s*Task List(.*?)(?=2\.?\s*Main Accomplishment|4\.?\s*Learning|ASSESSMENT|$)"
                ],

                "Accomplishments": [
                    r"2\.?\s*Main Accomplishment\(s\)?(.*?)(?=3\.?\s*Challenges Faced|4\.?\s*Learning|ASSESSMENT|$)"
                ],

                "Challenges Faced": [
                    r"3\.?\s*Challenges Faced(.*?)(?=4\.?\s*Learning|ASSESSMENT|$)"
                ],

                "Learning Growth": [
                    r"4\.?\s*Learning\s*/?\s*Growth(.*?)(?=ASSESSMENT|$)"
                ]
            }

            for category, regex_list in patterns.items():

                extracted_text = ""

                for pattern in regex_list:

                    match = re.search(
                        pattern,
                        full_text,
                        re.DOTALL | re.IGNORECASE
                    )

                    if match:

                        extracted_text = match.group(1)
                        break

                if extracted_text:

                    cleaned = clean_text(extracted_text)

                    if cleaned:
                        sections[category].append(cleaned)

    except Exception as e:

        print("SECTION EXTRACTION ERROR:", e)

    return sections

def generate_wordcloud_base64(text):

    if not text or len(text.strip()) < 5:
        return ""

    processed_text = preprocess_text(text)

    if len(processed_text.split()) < 3:
        return ""

    try:

        wc = WordCloud(
            width=1200,
            height=600,
            background_color="white",
            stopwords=custom_stopwords,
            collocations=False
        ).generate(processed_text)

    except ValueError:

        return ""

    fig = plt.figure(figsize=(12, 6))

    plt.imshow(wc)

    plt.axis("off")

    buffer = BytesIO()

    plt.savefig(
        buffer,
        format="png",
        bbox_inches="tight"
    )

    plt.close(fig)
    plt.clf()

    buffer.seek(0)

    img_base64 = base64.b64encode(
        buffer.getvalue()
    ).decode("utf-8")

    buffer.close()

    return img_base64


def generate_all_wordclouds(file_bytes):

    sections = extract_sections(file_bytes)

    output = {}

    for category, section_list in sections.items():

        # Merge all extracted texts per section
        combined_text = " ".join(section_list)
   

        if combined_text and len(combined_text.strip()) > 20:

            output[category] = generate_wordcloud_base64(
                combined_text
            )

        else:

            output[category] = ""

    return output