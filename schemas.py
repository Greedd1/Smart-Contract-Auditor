from pydantic import BaseModel, Field
from typing import List

# This file forces Gemini to return perfect JSON instead of rambling text.

class Finding(BaseModel):
    vulnerability_name: str = Field(description="Standard vulnerability name (e.g., Reentrancy, Missing Access Control)")
    severity: str = Field(description="Critical, High, Medium, or Low")
    function_name: str = Field(description="The name of the contract function containing the flaw")
    line_start: int = Field(description="The approximate starting line number of the vulnerable block")
    description: str = Field(description="Deep, context-specific technical breakdown of the vector")
    remediation: str = Field(description="The exact mathematical or structural fix to secure the function")

class SmartContractAuditReport(BaseModel):
    contract_name: str
    compiler_version: str = Field(default="0.8.20", description="The assumed compiler version")
    total_findings: int
    findings: List[Finding]