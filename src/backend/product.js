import api from "../config/api.js";

export async function getProducts() {
    try {
        const res = await api.get("/products");
        return res.data;
    } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
    }
}