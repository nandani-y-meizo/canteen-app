import axios from 'axios';

const API_BASE_URL = 'http://localhost:6004'; // Menu service runs on port 6004

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  available_qty: number;
  category_code: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuItemResponse {
  data?: MenuItem[];
  menuItems?: MenuItem[];
  message?: string;
  error?: string;
}

class MenuService {
  private apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
      'X-Company-Code': 'MEIZO',
    },
  });

  async getAllMenuItems(): Promise<MenuItem[]> {
    try {
      const response = await this.apiClient.get<MenuItemResponse>('/api/v1/menu-items');

      // Handle different response formats
      if (response.data.data) {
        return response.data.data;
      } else if (response.data.menuItems) {
        return response.data.menuItems;
      } else if (Array.isArray(response.data)) {
        return response.data;
      }

      return [];
    } catch (error) {
      console.error('Error fetching menu items:', error);
      throw error;
    }
  }

  async getMenuItemsByCategory(categoryId: string): Promise<MenuItem[]> {
    try {
      const response = await this.apiClient.get<MenuItemResponse>(`/api/v1/menu-items/category/${categoryId}`);

      // Handle different response formats
      if (response.data.data) {
        return response.data.data;
      } else if (response.data.menuItems) {
        return response.data.menuItems;
      } else if (Array.isArray(response.data)) {
        return response.data;
      }

      return [];
    } catch (error) {
      console.error('Error fetching menu items by category:', error);
      throw error;
    }
  }

  async getMenuItem(id: string): Promise<MenuItem | null> {
    try {
      const response = await this.apiClient.get<any>(`/api/v1/menu-items/${id}`);
      const data = response.data;

      // Handle different response formats
      if (data.data) {
        return data.data;
      } else if (data.menuItem) {
        return data.menuItem;
      } else if (data.id || data.name) {
        // Direct response of the item
        return data as MenuItem;
      }

      return null;
    } catch (error) {
      console.error('Error fetching menu item:', error);
      throw error;
    }
  }
}

export const menuService = new MenuService();
