from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/chart-data")
def get_chart_data():
    return {
        "uid_1": {
            "labels": ["Mon", "Tue", "Wed", "Thu", "Fri"],
            "values": [10, 20, 15, 30, 25]
        }
    }
