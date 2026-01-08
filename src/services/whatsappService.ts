import { API_CONFIG } from './config';

interface CreateBotParams {
    name: string;
    owner?: string;
    fallback_response?: string;
    access_token?: string;
}

interface UploadDocsParams {
    botId: number;
    files: File[];
    websiteUrl?: string;
}

const getHeaders = () => {
    const token = localStorage.getItem('authToken');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
};

const handleResponse = async (response: Response) => {
    const contentType = response.headers.get("content-type");
    let data;
    if (contentType && contentType.includes("application/json")) {
        data = await response.json();
    } else {
        data = await response.text();
    }

    if (!response.ok) {
        const errorMessage = data?.message || data?.error || data?.detail || (typeof data === 'string' ? data : 'Request failed');
        throw new Error(errorMessage);
    }
    return data;
};

export const whatsappService = {
    createBot: async (data: CreateBotParams) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}/bots/whatsapp/create-bot`, {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify(data),
            });
            return await handleResponse(response);
        } catch (error) {
            console.error('Error creating bot:', error);
            throw error;
        }
    },

    toggleActive: async (botId: number) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}/bots/whatsapp/${botId}/toggle-active`, {
                method: 'POST',
                headers: getHeaders(),
            });
            return await handleResponse(response);
        } catch (error) {
            console.error('Error toggling bot:', error);
            throw error;
        }
    },

    getStatus: async (botId: number) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}/bots/whatsapp/${botId}/status`, {
                headers: getHeaders(),
            });
            return await handleResponse(response);
        } catch (error) {
            console.error('Error fetching status:', error);
            throw error;
        }
    },

    updateFallback: async (botId: number, fallback_response: string) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}/bots/whatsapp/${botId}/fallback`, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify({ fallback_response }),
            });
            return await handleResponse(response);
        } catch (error) {
            console.error('Error updating fallback:', error);
            throw error;
        }
    },

    uploadDocs: async ({ botId, files, websiteUrl }: UploadDocsParams) => {
        try {
            const formData = new FormData();
            if (websiteUrl) {
                formData.append('website_url', websiteUrl);
            }
            files.forEach((file) => {
                formData.append('files', file);
            });

            const token = localStorage.getItem('authToken');
            const response = await fetch(`${API_CONFIG.BASE_URL}/bots/whatsapp/${botId}/upload_docs`, {
                method: 'POST',
                headers: token ? { 'Authorization': `Bearer ${token}` } : {},
                body: formData,
            });

            return await handleResponse(response);
        } catch (error) {
            console.error('Error uploading docs:', error);
            throw error;
        }
    },

    startOAuth: (botId: number) => {
        const token = localStorage.getItem('authToken');
        const url = `${API_CONFIG.BASE_URL}/bots/whatsapp/${botId}/oauth/start${token ? `?token=${token}` : ''}`;
        window.location.href = url;
    },

    testChat: async (botId: number) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}/bots/whatsapp/${botId}/test-chat`, {
                headers: getHeaders(),
            });
            return await handleResponse(response);
        } catch (error) {
            console.error('Error in test chat:', error);
            throw error;
        }
    }
};
