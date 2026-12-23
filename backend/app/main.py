import re
from pathlib import Path
from fastapi import Depends, FastAPI, Form
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import text
from sqlalchemy.orm import Session
from backend.app.db.session import get_db
from backend.app.models.content import ContentItem, Submission
ROOT = Path(__file__).resolve().parents[2]
app = FastAPI(title="Tryvance Systems API", version="0.2.0")
def valid_email(value: str) -> bool: return bool(re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", value))
@app.get("/api/v1/health")
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1")); return {"status":"ok","service":"tryvance-api","database":"connected"}
@app.get("/api/v1/content")
def content(kind: str | None = None, db: Session = Depends(get_db)):
    query = db.query(ContentItem).filter(ContentItem.status == "published")
    if kind: query = query.filter(ContentItem.kind == kind)
    return {"company":"Tryvance Systems","philosophy":["Idea","Build","Deploy"],"contact_configured":False,"items":[{"slug":x.slug,"title":x.title,"summary":x.summary} for x in query.all()]}
@app.post("/api/v1/contact")
def contact(name: str = Form(...), email: str = Form(...), message: str = Form(...), db: Session = Depends(get_db)):
    if not name.strip() or not valid_email(email) or len(message.strip()) < 10: return JSONResponse({"error":"Provide a name, valid email, and a message of at least 10 characters."},status_code=422)
    row=Submission(kind="contact",name=name.strip(),email=email.strip(),message=message.strip()); db.add(row); db.commit(); db.refresh(row)
    return {"reference":f"CNT-{row.id:06d}","message":"Your message was received."}
@app.post("/api/v1/inquiries")
def inquiry(name: str = Form(...), email: str = Form(...), company: str = Form(""), description: str = Form(...), db: Session = Depends(get_db)):
    if not name.strip() or not valid_email(email) or len(description.strip()) < 20: return JSONResponse({"error":"Provide a name, valid email, and project description of at least 20 characters."},status_code=422)
    row=Submission(kind="project_inquiry",name=name.strip(),email=email.strip(),message=f"Company: {company.strip()}\n{description.strip()}"); db.add(row); db.commit(); db.refresh(row)
    return {"reference":f"PRJ-{row.id:06d}","message":"Your project inquiry was received."}
@app.get("/", response_class=HTMLResponse)
def home(): return FileResponse(ROOT / "frontend" / "index.html")
app.mount("/assets", StaticFiles(directory=ROOT / "frontend" / "assets"), name="assets")
