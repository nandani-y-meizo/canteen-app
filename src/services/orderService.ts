import axios from 'axios';

const API_BASE_URL = 'http://localhost:6002';

export interface OrderItem {
    menu_item_id: string;
    name: string;
    price: number;
    quantity: number;
}

export interface OrderRequest {
    canteen_id: string;
    customer_name: string;
    customer_role?: string;
    user_id: string;
    user_category: string;
    items: OrderItem[];
}

class OrderService {
    private apiClient = axios.create({
        baseURL: API_BASE_URL,
        headers: {
            'Content-Type': 'application/json',
            'X-Company-Code': 'MEIZO',
        },
    });

    async createOrder(order: OrderRequest): Promise<{ order: any; message: string }> {
        try {
            const response = await this.apiClient.post(`/api/v1/orders`, order);
            return response.data;
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    }

    async getOrders(status?: string): Promise<any[]> {
        try {
            const response = await this.apiClient.get(`/api/v1/orders`, {
                params: { status }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching orders:', error);
            throw error;
        }
    }
}

export const orderService = new OrderService();
