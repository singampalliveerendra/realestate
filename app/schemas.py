from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str

class ProjectCreate(BaseModel):
    name: str
    location: str
    description: str


class PlotCreate(BaseModel):
    plot_number: str
    size: str
    price: str
    status: str
    model_path: str
    project_id: int


class PlotResponse(BaseModel):
    id: int
    plot_number: str
    size: str
    price: str
    status: str
    model_path: str

    class Config:
        orm_mode = True


class ProjectResponse(BaseModel):
    id: int
    name: str
    location: str
    description: str
    plots: list[PlotResponse] = []

    class Config:
        orm_mode = True
