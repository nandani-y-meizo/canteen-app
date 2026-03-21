import axios from 'axios';

const API_BASE_URL = 'http://localhost:6005';

export interface CartItem {
    menu_item_id: string;
    name: string;
    price: number;
    qty: number;
}

export interface Cart {
    user_id: string;
    tenant_id: string;
    items: CartItem[];
    updated_at?: string;
}

class CartService {
    private apiClient = axios.create({
        baseURL: API_BASE_URL,
        headers: {
            'Content-Type': 'application/json',
            'X-Company-Code': 'MEIZO',
        },
    });

    async getCart(userId: string, tenantId: string): Promise<Cart> {
        try {
            const response = await this.apiClient.get<Cart>(`/api/v1/cart`, {
                params: { userId, tenantId }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching cart:', error);
            throw error;
        }
    }

    async addToCart(userId: string, tenantId: string, item: CartItem): Promise<void> {
        try {
            await this.apiClient.post(`/api/v1/cart/add`, item, {
                params: { userId, tenantId }
            });
        } catch (error) {
            console.error('Error adding to cart:', error);
            throw error;
        }
    }

    async updateItem(userId: string, tenantId: string, menuItemId: string, quantity: number): Promise<void> {
        try {
            await this.apiClient.put(`/api/v1/cart/update`, { menuItemId, quantity }, {
                params: { userId, tenantId }
            });
        } catch (error) {
            console.error('Error updating cart item:', error);
            throw error;
        }
    }

    async removeItem(userId: string, tenantId: string, menuItemId: string): Promise<void> {
        try {
            await this.apiClient.delete(`/api/v1/cart/remove`, {
                params: { userId, tenantId, menuItemId }
            });
        } catch (error) {
            console.error('Error removing cart item:', error);
            throw error;
        }
    }

    async clearCart(userId: string, tenantId: string): Promise<void> {
        try {
            await this.apiClient.delete(`/api/v1/cart/clear`, {
                params: { userId, tenantId }
            });
        } catch (error) {
            console.error('Error clearing cart:', error);
            throw error;
        }
    }
}

export const cartService = new CartService();
