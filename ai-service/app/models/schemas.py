from pydantic import BaseModel

class DraftRequest(BaseModel):
    submission_id: str
    module_id: str
    section_code: str
    target_market: str
    drug_name: str
    drug_class: str
    indication: str
