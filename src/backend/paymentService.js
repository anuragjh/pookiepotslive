import api from "../config/api.js";

export async function checkEmail(email) {
    try {
        const res = await api.post(
            "/api/auth/check-email",
            null,
            {
                params: { email }
            }
        );

        return res.data.allowed;
    } catch (error) {
        console.error(
            "Error checking email:",
            error.response?.data || error.message
        );
        throw error;
    }
}

export async function createOrder(payload) {
    try {
        const res = await api.post(
            "/payment/create-order",
            payload
        );

        return res.data;
    } catch (error) {
        console.error(
            "Error creating order:",
            error.response?.data || error.message
        );
        throw error;
    }
}

export async function verifyPayment(payload) {
    try {
        const res = await api.post(
            "/payment/verify",
            payload
        );

        return res.data;
    } catch (error) {
        console.error(
            "Error verifying payment:",
            error.response?.data || error.message
        );
        throw error;
    }
}