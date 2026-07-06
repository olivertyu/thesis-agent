import re


def clean_company_name(name: str):

    if not name:
        return None

    # normalize spaces
    name = re.sub(r"\s+", " ", name).strip()

    # stop extraction when academic/report keywords appear
    stop_keywords = [
        "technical report",
        "faculty",
        "department",
        "school of",
        "university",
        "college",
        "in partial fulfillment",
        "requirements",
        "submitted to",
        "presented to",
        "practicum"
    ]

    lowered = name.lower()

    for keyword in stop_keywords:

        idx = lowered.find(keyword)

        if idx != -1:
            name = name[:idx].strip(" -,:")
            break

    # remove excessive separators
    name = re.sub(r"[-]{2,}", "", name)

    # final cleanup
    name = name.strip(" -:|")

    # reject invalid
    invalid = [
        "",
        "tab 1",
        "tab1",
        "unknown",
        "n/a",
        "none"
    ]

    if name.lower() in invalid:
        return None

    # reject extremely short names
    if len(name) < 2:
        return None

    return name

import re


def extract_company_name(text: str):

    if not text:
        return "Unknown Company"

    normalized = re.sub(r"\s+", " ", text)

    patterns = [

        # Explicit labels
        r"Internship\s*:\s*([A-Za-z0-9&.,'()\- ]{2,100})",
        r"Company\s*:\s*([A-Za-z0-9&.,'()\- ]{2,100})",
        r"Organization\s*:\s*([A-Za-z0-9&.,'()\- ]{2,100})",
        r"OJT Company\s*:\s*([A-Za-z0-9&.,'()\- ]{2,100})",

        # Alternative labels
        r"Company Name\s*:\s*([A-Za-z0-9&.,'()\- ]{2,100})",
        r"Host Company\s*:\s*([A-Za-z0-9&.,'()\- ]{2,100})"
    ]

    for pattern in patterns:

        match = re.search(
            pattern,
            normalized[:5000],
            re.IGNORECASE
        )

        if match:

            candidate = match.group(1).strip()

            # Remove excessive spaces
            candidate = re.sub(r"\s+", " ", candidate)

            cleaned = clean_company_name(candidate)

            if cleaned:
                return cleaned

    return "Unknown Company"