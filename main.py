import os
from fastapi import FastAPI, UploadFile, File, HTTPException
from auditor_engine import GeminiSmartContractAuditor
from schemas import SmartContractAuditReport

# This file creates the API server that your future frontend will talk to.

app = FastAPI(title="Gemini Smart Contract Security Engine")

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # Allows your Next.js app
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
from fastapi.responses import RedirectResponse

@app.get("/", include_in_schema=False)
async def root_redirect():
    # Automatically send the user to the /docs dashboard
    return RedirectResponse(url="/docs")

auditor = GeminiSmartContractAuditor()

@app.post("/api/v1/analyze", response_model=SmartContractAuditReport)
async def analyze_solidity_file(file: UploadFile = File(...)):
    # 1. Reject non-solidity files
    if not file.filename.endswith('.sol'):
        raise HTTPException(status_code=400, detail="Invalid extension. Only .sol allowed.")

    # 2. Save the file temporarily so our engine can read it
    temp_file_path = f"target_{file.filename}"
    with open(temp_file_path, "wb") as buffer:
        buffer.write(await file.read())

    try:
        # 3. Pass file to the Slither + Gemini engine execution loop
        report = auditor.execute_audit(temp_file_path)
        report.contract_name = file.filename
        report.total_findings = len(report.findings)
        return report
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Auditing pipeline failure: {str(e)}")
        
    finally:
        # 4. Clean up the temporary file after auditing
        if os.path.exists(temp_file_path):
            os.remove(temp_file_path)

if __name__ == "__main__":
    import uvicorn
    # Start the server on port 8000
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)