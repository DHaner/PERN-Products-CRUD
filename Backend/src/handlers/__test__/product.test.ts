import request from "supertest";
import app from "../../app";

describe("POST /api/products", () => {

    test("should display validation errors", async () => {
        const response = await request(app)
            .post("/api/products")
            .send({});
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('errors');
        expect(response.body.errors).toHaveLength(4);
    });

    test("It should validate that the price is greater than 0", async () => {
        const newProduct = {
            name: "Test Product",
            price: 0,
        };
        const response = await request(app)
            .post("/api/products")
            .send(newProduct);

        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('errors');
        expect(response.body.errors).toHaveLength(1);
    });

    test("It should create a new product", async () => {
        const newProduct = {
            name: "Test Product",
            price: 100,
        };
        const response = await request(app)
            .post("/api/products")
            .send(newProduct);

        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('data');

        expect(response.status).not.toBe(400);
        expect(response.status).not.toBe(200);

    });
});

describe("GET /api/products", () => {
    test("should check if api/products is working", async () => {
        const response = await request(app).get("/api/products");
        expect(response.statusCode).not.toBe(404);
    });
    test("It should return an array of products", async () => {
        const response = await request(app).get("/api/products");
        expect(response.statusCode).toBe(200);
        expect(response.headers['content-type']).toMatch(/json/);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data).toHaveLength(1);

        expect(response.statusCode).not.toBe(404);
        expect(response.body).not.toHaveProperty('errors');
    });
});

describe("GET /api/products/:id", () => {
    test("should return 404 for a non-existing product", async () => {
        const response = await request(app).get("/api/products/9999");
        expect(response.statusCode).toBe(404);
        expect(response.body).toHaveProperty('error');
        expect(response.body.error).toBe('Producto no encontrado');
    });

    test("It should return a product by ID", async () => {
        const response = await request(app).get("/api/products/1");
        expect(response.statusCode).toBe(200);
        expect(response.headers['content-type']).toMatch(/json/);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data).toHaveProperty('id');
        expect(response.body.data.id).toBe(1);
    });
});

describe("PUT /api/products/:id", () => {
    test("should check a valid ID in the URL", async () => {
        const response = await request(app).put("/api/products/not-a-number")
            .send({ name: "Updated Product", price: 150, availability: true });
        expect(response.statusCode).toBe(400);
    });

    test("should display validation errors", async () => {
        const response = await request(app)
            .put("/api/products/1")
            .send({ name: "" });
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('errors');
        expect(response.body.errors).toBeTruthy();
        expect(response.body.errors).toHaveLength(5);
    });

    test("should validate price is greater than 0", async () => {
        const response = await request(app)
            .put("/api/products/1")
            .send({ name: "Updated Product", price: -100, availability: true });
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('errors');
        expect(response.body.errors).toBeTruthy();
        expect(response.body.errors).toHaveLength(1);
    });

    test("should return 404 for a non-existing product", async () => {
        const response = await request(app)
            .put("/api/products/9999")
            .send({ name: "Updated Product", price: 150, availability: true });
        expect(response.statusCode).toBe(404);
        expect(response.body).toHaveProperty('error');
        expect(response.body.error).toBe('Producto no encontrado');
    });
    test("should update a product", async () => {
        const response = await request(app)
            .put("/api/products/1")
            .send({ name: "Updated Product", price: 150, availability: false });
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('data');
    });
});

describe("PATCH /api/products/:id", () => {
    test("should update the availability of a product", async () => {
        const response = await request(app).patch("/api/products/1");
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data.availability).toBe(true);
    });
    test("should return 404 for a non-existing product", async () => {
        const response = await request(app).patch("/api/products/9999");
        expect(response.statusCode).toBe(404);
        expect(response.body).toHaveProperty('error');
        expect(response.body.error).toBe('Producto no encontrado');
    });
});

describe("DELETE /api/products/:id", () => {
    test("should check a valid ID in the URL", async () => {
        const response = await request(app).delete("/api/products/not-a-number");
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('errors');
    });
    test("should return 404 for a non-existing product", async () => {
        const response = await request(app).delete("/api/products/9999");
        expect(response.statusCode).toBe(404);
        expect(response.body).toHaveProperty('error');
        expect(response.body.error).toBe('Producto no encontrado');
    });
    test("should delete a product", async () => {
        const response = await request(app).delete("/api/products/1");
        expect(response.statusCode).toBe(204);
        expect(response.body).toEqual({});
    });
});

