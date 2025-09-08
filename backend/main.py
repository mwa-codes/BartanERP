from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth, employee, inventory, manufacturing, vendor, customer, order, dashboard, product, inventory_transaction_router


app = FastAPI()

# Root endpoint with welcome message


@app.get("/")
def root():
    return {"message": "Welcome to BartanERP FastAPI backend! Visit /docs for API documentation."}


# Allow CORS for frontend (React dev server)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(employee.router)
app.include_router(inventory.router)
app.include_router(manufacturing.router)
app.include_router(vendor.router)
app.include_router(customer.router)
app.include_router(order.router)
app.include_router(product.router)
app.include_router(dashboard.router)
app.include_router(inventory_transaction_router)
