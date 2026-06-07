import api from "../config/api.js";

export async function registerUser(payload) {
    try {
        const res = await api.post(
            "/api/auth/register",
            payload
        );

        return res.data;
    } catch (error) {
        console.error(
            "Error registering user:",
            error.response?.data || error.message
        );
        throw error;
    }
}

export async function forgotPassword(email) {
    try {
        const res = await api.post(
            "/api/auth/forgot-password",
            null,
            {
                params: { email }
            }
        );

        return res.data;
    } catch (error) {
        console.error(
            "Error sending reset email:",
            error.response?.data || error.message
        );
        throw error;
    }
}

export async function resetPassword(token, newPassword) {
    try {
        const res = await api.post(
            "/api/auth/reset-password",
            null,
            {
                params: {
                    token,
                    newPassword
                }
            }
        );

        return res.data;
    } catch (error) {
        console.error(
            "Error resetting password:",
            error.response?.data || error.message
        );
        throw error;
    }
}