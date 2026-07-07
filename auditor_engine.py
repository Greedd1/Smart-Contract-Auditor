import os
from google import genai
from google.genai import types
from schemas import SmartContractAuditReport
from slither.slither import Slither

class GeminiSmartContractAuditor:
    def __init__(self):
        # Initializes the unified Google GenAI client
        self.client = genai.Client("your api here")
        self.model_name = 'gemini-2.5-flash'

    def parse_contract_ast(self, file_path: str) -> dict:
        """
        Uses Slither natively inside Python to extract structural components of the code.
        Falls back to raw text if compilation fails.
        """
        with open(file_path, 'r') as f:
            source_code = f.read()
            
        parsed_structure = []
        try:
            slither = Slither(file_path)
            for contract in slither.contracts:
                parsed_structure.append({
                    "contract_name": contract.name,
                    "functions": [func.name for func in contract.functions_declared],
                    "state_variables": [var.name for var in contract.state_variables]
                })
        except Exception as e:
            print(f"Slither parsing warning: {e}")
            parsed_structure = "Failed to parse AST structure."

        return {
            "source_code": source_code, 
            "name": os.path.basename(file_path),
            "structure": parsed_structure
        }

    def execute_audit(self, file_path: str) -> SmartContractAuditReport:
        parsed_data = self.parse_contract_ast(file_path)
        
        prompt = f"""
        You are an elite Smart Contract Security Researcher. Analyze the following Solidity contract.
        Use the provided structural analysis (extracted via Slither) to cross-reference variable state modifications against external calls.
        
        Contract Name: {parsed_data['name']}
        Extracted Structure: {parsed_data['structure']}
        
        Source Code:
        {parsed_data['source_code']}
        """

        response = self.client.models.generate_content(
            model=self.model_name,
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=SmartContractAuditReport,
                temperature=0.1,  
            ),
        )

        report = SmartContractAuditReport.model_validate_json(response.text)
        return report