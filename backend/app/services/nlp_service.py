from bertopic import BERTopic
from sentence_transformers import SentenceTransformer

from pathlib import Path
import re

BASE_DIR = Path(__file__).resolve().parent.parent.parent

MODEL_PATH = BASE_DIR / "model" / "bertopic_model"

# Load embedding model
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

# Load BERTopic model
topic_model = BERTopic.load(str(MODEL_PATH))


def analyze_document(text: str):

    if not text or len(text.strip()) < 20:
        return {
            "topic": -1,
            "keywords": []
        }

    try:

        safe_text = text[:5000]

        topics, probs = topic_model.transform([safe_text])

        topic_id = topics[0]

        topic_words = []

        topic_data = topic_model.get_topic(topic_id)

        if topic_data:

            topic_words = [
                word for word, score in topic_data[:10]
            ]

        return {
            "topic": int(topic_id),
            "keywords": topic_words
        }

    except Exception as e:

        print("BERTopic Error:", e)

        return {
            "topic": -1,
            "keywords": []
        }


def extract_software_section(text: str):

 
    pattern = r"2\.\s*Software(.*?)(?=\n\s*\d+\.\s*[A-Z]|$)"

    match = re.search(
        pattern,
        text,
        re.DOTALL | re.IGNORECASE
    )

    if match:
        return match.group(1)

    return text


def extract_software_tools(text: str):

    # Extract software section first
    software_text = extract_software_section(text)

    known_tools = {
        # Programming Languages
        "python": "Python",
        "java": "Java",
        "javascript": "JavaScript",
        "php": "PHP",

        # Frontend / Frameworks
        "react": "React",
        "vite": "Vite",
        "laravel": "Laravel",
        "fastapi": "FastAPI",
        "flask": "Flask",
        "nodejs": "NodeJS",

        # AI / ML
        "tensorflow": "TensorFlow",
        "pytorch": "PyTorch",
        "opencv": "OpenCV",

        # Databases / DevOps
        "mysql": "MySQL",
        "docker": "Docker",
        "git": "Git",
        "github": "GitHub",
        "firebase": "Firebase",

        # Design / Productivity
        "figma": "Figma",
        "canva": "Canva",
        "lucidchart": "LucidChart",
        "google workspace": "Google Workspace",
        "gmail": "Gmail",
        "google docs": "Google Docs",
        "google sheets": "Google Sheets",
        "google forms": "Google Forms",
        "rakuten viber": "Rakuten Viber",

        # Office / Analytics
        "excel": "Excel",
        "power bi": "Power BI",
        "tableau": "Tableau",

        # Operating Systems
        "windows": "Windows",
        "linux": "Linux",
        "ubuntu": "Ubuntu"
    }

    found = set()

    lower = software_text.lower()

    for tool_key, tool_name in known_tools.items():

        if tool_key in lower:
            found.add(tool_name)

    return sorted(list(found))