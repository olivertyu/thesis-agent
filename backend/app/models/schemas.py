from pydantic import BaseModel
from typing import List, Dict


class ReportResult(BaseModel):
    fileName: str
    company: str
    topic: int
    keywords: List[str]
    softwareTools: List[str]
    wordclouds: Dict[str, str]


class UploadResponse(BaseModel):
    results: List[ReportResult]