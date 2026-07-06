from fastapi import APIRouter, UploadFile, File

from app.services.pdf_service import extract_pdf_text
from app.services.company_service import extract_company_name
from app.services.nlp_service import (
    analyze_document,
    extract_software_tools
)
from app.services.wordcloud_service import (
    generate_all_wordclouds
)

router = APIRouter()


@router.post("/upload")
async def upload_reports(
    files: list[UploadFile] = File(...)
):

    results = []

    # keeps count per company
    company_counter = {}

    for file in files:

        try:

            content = await file.read()


            try:
                raw_text = extract_pdf_text(content)

            except Exception as e:
                print("PDF Extract Error:", e)
                raw_text = ""


            try:
                company = extract_company_name(raw_text)

            except Exception as e:
                print("Company Error:", e)
                company = "Unknown Company"


            try:
                analysis = analyze_document(raw_text)

            except Exception as e:
                print("Analysis Error:", e)

                analysis = {
                    "topic": -1,
                    "keywords": []
                }


            try:
                tools = extract_software_tools(raw_text)

            except Exception as e:
                print("Software Tool Error:", e)
                tools = []


            try:
                wordclouds = generate_all_wordclouds(content)

            except Exception as e:
                print("Wordcloud Error:", e)
                wordclouds = {}

            if company not in company_counter:
                company_counter[company] = 1
            else:
                company_counter[company] += 1

            anonymous_filename = (
                f"{company}_Report_"
                f"{company_counter[company]:03}.pdf"
            )


            results.append({
                "fileName": anonymous_filename,
                "company": company,
                "topic": analysis["topic"],
                "keywords": analysis["keywords"],
                "softwareTools": tools,
                "wordclouds": wordclouds
            })

        except Exception as e:

            print("UPLOAD LOOP ERROR:", e)

    return {
        "results": results
    }