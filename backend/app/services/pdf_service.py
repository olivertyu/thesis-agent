import pdfplumber
from io import BytesIO


def extract_pdf_text(file_bytes: bytes):

    text = ""

    with pdfplumber.open(BytesIO(file_bytes)) as pdf:

        for page in pdf.pages[:15]:

            extracted = page.extract_text()

            if extracted:
                text += extracted + "\n"

    return text