🛡️ GeminiSec: AI Smart Contract Auditor

An elite, hybrid vulnerability detection engine for Solidity smart contracts, combining deterministic static analysis (Slither) with advanced LLM reasoning (Gemini 2.5 Flash).

⚡ Why This Exists

Most AI smart contract auditors are simple wrappers that pass raw text to an LLM, leading to massive hallucinations and missed vulnerabilities.

GeminiSec takes a hybrid approach:

Deterministic Parsing: Uses Slither to parse the Solidity Abstract Syntax Tree (AST), extracting a strict structural blueprint (functions, state variables, modifiers).

Context Enrichment: Injects this structured blueprint alongside the source code into the LLM context window.

Structured Reasoning: Forces the LLM (Gemini 2.5 Flash) to return strict, Pydantic-validated JSON to guarantee deterministic reporting without markdown hallucinations.

🏗️ Architecture & Tech Stack

Backend (The Intelligence Engine)

Python 3.9+

FastAPI: High-performance async REST API.

Slither: Native Solidity static analysis and AST extraction.

Google GenAI SDK: Interfacing with gemini-2.5-flash for rapid, cost-effective reasoning.

Pydantic: Enforcing strict JSON schemas for the AI output.

Frontend (The Interface)

Next.js (App Router): React framework for the dashboard.

Tailwind CSS: For the dark-mode, glassmorphism UI.

Lucide React: Iconography.

🚀 Getting Started

Prerequisites

You will need Python 3.9+, Node.js, and the Solidity Compiler installed on your machine.

1. Backend Setup

Open a terminal and set up your Python virtual environment:

# Clone the repository
git clone [https://github.com/YOUR-USERNAME/GeminiSec.git](https://github.com/YOUR-USERNAME/GeminiSec.git)
cd GeminiSec/backend

# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install fastapi uvicorn pydantic google-genai slither-analyzer python-multipart solc-select

# Set up the Solidity compiler for Slither
solc-select install 0.8.20
solc-select use 0.8.20

# Export your Gemini API key
export GEMINI_API_KEY="your_api_key_here"

# Start the server
python3 main.py



The API will be live at http://127.0.0.1:8000/docs

2. Frontend Setup

Open a new terminal window (do not use the Python venv):

cd GeminiSec/frontend

# Install dependencies
npm install

# Start the Next.js development server
npm run dev



The UI will be live at http://localhost:3000

🧪 Testing the Pipeline

Start both the backend and frontend servers.

Open http://localhost:3000 in your browser.

Upload a vulnerable smart contract (e.g., the provided VulnerableBank.sol file containing a Reentrancy exploit).

Click Launch Analysis Pipeline and watch the AI generate a structured security report complete with exact line numbers and remediation code.

⚠️ Disclaimer

GeminiSec is an experimental security tool. While it uses advanced heuristics and AI, it is not a replacement for a professional, manual smart contract audit. Do not deploy smart contracts to mainnet based solely on the output of this tool.

Built by Aniish