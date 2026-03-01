import axios from 'axios';

// Ensure you replace this with your actual physical machine IP address
// since 'localhost' or '127.0.0.1' points to the emulator itself, not the PC hosting FastAPI.
// Using 10.0.2.2 which is the special alias for the host loopback interface in Android Studio Emulators.
const BASE_URL = 'http://localhost:8000';

export const fetchTransactions = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/api/transactions`);
        return response.data;
    } catch (error) {
        console.error("Error fetching transactions:", error);
        return [];
    }
};

export const createTransaction = async (transaction) => {
    try {
        const response = await axios.post(`${BASE_URL}/api/transactions`, transaction);
        return response.data;
    } catch (error) {
        console.error("Error creating transaction:", error);
        throw error;
    }
};

export const deleteTransaction = async (id) => {
    try {
        await axios.delete(`${BASE_URL}/api/transactions/${id}`);
        return true;
    } catch (error) {
        console.error("Error deleting transaction:", error);
        return false;
    }
};

export const fetchAssets = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/api/assets`);
        return response.data;
    } catch (error) {
        console.error("Error fetching assets:", error);
        return [];
    }
};

export const createAsset = async (asset) => {
    try {
        const response = await axios.post(`${BASE_URL}/api/assets`, asset);
        return response.data;
    } catch (error) {
        console.error("Error creating asset:", error);
        throw error;
    }
};

export const deleteAsset = async (id) => {
    try {
        await axios.delete(`${BASE_URL}/api/assets/${id}`);
        return true;
    } catch (error) {
        console.error("Error deleting asset:", error);
        return false;
    }
};

export const uploadPortfolio = async (fileUri, fileName, fileType) => {
    try {
        const formData = new FormData();
        formData.append('file', {
            uri: fileUri,
            name: fileName,
            type: fileType,
        });

        const response = await axios.post(`${BASE_URL}/api/assets/upload`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error uploading portfolio:", error);
        throw error;
    }
};
