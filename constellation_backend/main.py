from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def greet(item_id):
    return{
        "msg":item_id
    }