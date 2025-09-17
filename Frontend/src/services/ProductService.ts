import type { DraftProduct, Product } from "../types";

export async function addProduct(product: DraftProduct) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`;
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(product),
        });
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

export async function getProducts() {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`;
        const response = await fetch(url);
        const data = await response.json();
        const products = data.data as Product[];
        return products.sort((a, b) => a.name.localeCompare(b.name));

    } catch (error) {
        console.log(error);
    }
}

export async function getProductById(id: Product["id"]) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        const response = await fetch(url);
        const data = await response.json();
        return data.data as Product;
    } catch (error) {
        console.log(error);
    }
}

export async function updateProduct(id: Product["id"], product: DraftProduct) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        const response = await fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(product),
        });
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}
export async function updateProductAvailability(id: Product["id"]) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        const response = await fetch(url, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
        });
        const data = await response.json();
        console.log(data);
        return data;
        
    } catch (error) {
        console.log(error);
    }
}

export async function deleteProduct(id: Product["id"]) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        const response = await fetch(url, {
            method: "DELETE",
        });
        const text = await response.text();
        return text ? JSON.parse(text) : true;
    } catch (error) {
        console.log(error);
    }
}
