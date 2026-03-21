import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonText,
  IonCard,
  IonCardContent,
  IonIcon,
  IonButton,
  IonChip,
  IonBadge,
  IonGrid,
  IonRow,
  IonCol,
  IonLabel,
  IonSpinner
} from '@ionic/react';
import {
  starOutline,
  cartOutline,
  addOutline,
  restaurantOutline,
  cafeOutline,
  pizzaOutline
} from 'ionicons/icons';
import { useHistory } from 'react-router';
import { menuService, MenuItem as BackendMenuItem } from '../services/menuService';
import { cartService, CartItem as BackendCartItem } from '../services/cartService';
import './CanteenMenu.css';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  popular: boolean;
  image: string;
  available_qty: number;
  is_active: boolean;
}

const CanteenMenu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartCount, setCartCount] = useState(0);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string; icon: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const history = useHistory();

  const userId = 'TEMP_USER_123';
  const tenantId = 'MEIZO';

  // Fetch menu items and cart count from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [backendItems, currentCart] = await Promise.all([
          menuService.getAllMenuItems(),
          cartService.getCart(userId, tenantId).catch(() => ({ items: [] }))
        ]);

        // Transform backend data to frontend format
        const transformedItems: MenuItem[] = backendItems
          .filter(item => item.is_active)
          .map(item => ({
            id: item.id,
            name: item.name,
            description: item.description || 'Delicious food item',
            price: item.price,
            category: item.category_code,
            popular: false,
            image: item.name.toLowerCase().replace(/\s+/g, '_'),
            available_qty: item.available_qty,
            is_active: item.is_active
          }));

        setMenuItems(transformedItems);

        // Set cart count from backend
        const count = currentCart.items?.reduce((sum, item) => sum + item.qty, 0) || 0;
        setCartCount(count);

        // Extract unique categories
        const uniqueCategories = Array.from(new Set(transformedItems.map(item => item.category)));
        const categoryList = [
          { id: 'all', name: 'All Items', icon: restaurantOutline },
          ...uniqueCategories.map(cat => ({
            id: cat,
            name: cat.charAt(0).toUpperCase() + cat.slice(1),
            icon: cafeOutline
          }))
        ];
        setCategories(categoryList);

        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load menu items');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = async (item: MenuItem) => {
    try {
      // 1. Check if the item is available (Fresh check from backend)
      const freshItem = await menuService.getMenuItem(item.id);

      if (!freshItem || freshItem.available_qty <= 0) {
        alert(`${item.name} is currently out of stock!`);
        // Refresh menu items to update UI
        const updatedMenuItems = await menuService.getAllMenuItems();
        setMenuItems(updatedMenuItems.map(mi => ({
          ...mi,
          id: mi.id,
          category: mi.category_code,
          popular: false,
          image: mi.name.toLowerCase().replace(/\s+/g, '_'),
        })) as any); // Cast for simplicity in this step
        return;
      }

      // 2. Add to cart in backend
      const cartItem: BackendCartItem = {
        menu_item_id: item.id,
        name: item.name,
        price: item.price,
        qty: 1
      };

      await cartService.addToCart(userId, tenantId, cartItem);

      // 3. Update local cart count
      setCartCount(prev => prev + 1);

      console.log(`Successfully added ${item.name} to cart`);
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Failed to add item to cart. Please try again.');
    }
  };

  const getCartCount = () => cartCount;

  const getCurrentDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
  };

  const getImageUrl = (imageName: string) => {
    // Map item names to actual asset images
    const imageMap: { [key: string]: string } = {
      'chai': '/assets/Chai.png',
      'coffee': '/assets/Coffee.png',
      'samosa': '/assets/Samosa.png',
      'vada_pav': '/assets/Vada paw.png',
      'poha_chai': '/assets/Poha Chai.png',
    };

    // Convert to lowercase and find matching image
    const key = imageName.toLowerCase();
    return imageMap[key] || `https://picsum.photos/seed/${imageName}/300/200.jpg`;
  };

  return (
    <IonPage>
      <IonContent>
        <div className="canteen-menu-container">
          {/* Today's Special Banner */}
          {/* <div className="special-banner">
            <IonIcon icon={starOutline} className="banner-icon" />
            <IonText className="banner-text">Today's Special Menu</IonText>
          </div> */}

          {/* Canteen Title */}
          <div className="canteen-header">
            <div className="logo-container">
              <img src="/assets/logo.png" alt="Canteen Logo" className="canteen-logo" />
            </div>
            <IonText>
              <h1 className="canteen-title">Building A Canteen</h1>
              <p className="canteen-date">{getCurrentDate()}</p>
            </IonText>
          </div>

          {/* Category Filters */}
          <div className="category-filters">
            {categories.map(category => (
              <IonChip
                key={category.id}
                color={selectedCategory === category.id ? 'primary' : 'medium'}
                onClick={() => setSelectedCategory(category.id)}
                className={`category-chip ${selectedCategory === category.id ? 'active' : ''}`}
              >
                <IonIcon icon={category.icon} />
                <IonLabel>{category.name}</IonLabel>
              </IonChip>
            ))}
          </div>

          {/* Menu Items Grid */}
          {loading ? (
            <div className="loading-container">
              <IonSpinner name="crescent" />
              <IonText>Loading menu items...</IonText>
            </div>
          ) : error ? (
            <div className="error-container">
              <IonText color="danger">{error}</IonText>
              <IonButton fill="clear" onClick={() => window.location.reload()}>
                Retry
              </IonButton>
            </div>
          ) : (
            <IonGrid className="menu-grid">
              <IonRow>
                {filteredItems.length === 0 ? (
                  <IonCol size="12">
                    <div className="empty-state">
                      <IonText>No menu items found for this category.</IonText>
                    </div>
                  </IonCol>
                ) : (
                  filteredItems.map(item => (
                    <IonCol size="12" sizeMd="6" sizeLg="4" key={item.id}>
                      <IonCard className="menu-item-card">
                        <IonCardContent className="menu-item-content">
                          {/* Item Image */}
                          <div className="item-image-container">
                            <img
                              src={getImageUrl(item.image)}
                              alt={item.name}
                              className="item-image"
                            />
                            {item.popular && (
                              <div className="popular-tag">
                                POPULAR
                              </div>
                            )}
                            {/* Available Quantity Badge */}
                            <div className="quantity-badge">
                              <IonBadge color={item.available_qty > 0 ? 'success' : 'danger'}>
                                {item.available_qty > 0 ? `${item.available_qty} available` : 'Out of stock'}
                              </IonBadge>
                            </div>
                          </div>

                          {/* Item Details */}
                          <div className="item-details">
                            <IonText>
                              <h3 className="item-name">{item.name}</h3>
                              <p className="item-description">{item.description}</p>
                            </IonText>

                            {/* Price and Add Button */}
                            <div className="item-footer">
                              <IonText className="item-price">
                                ₹{item.price} per item
                              </IonText>
                              <IonButton
                                size="small"
                                fill="solid"
                                color="success"
                                className="add-button"
                                onClick={() => addToCart(item)}
                                disabled={item.available_qty <= 0}
                              >
                                <IonIcon icon={addOutline} slot="start" />
                                Add
                              </IonButton>
                            </div>
                          </div>
                        </IonCardContent>
                      </IonCard>
                    </IonCol>
                  ))
                )}
              </IonRow>
            </IonGrid>
          )}

          {/* Floating Cart Button */}
          <IonButton
            className="floating-cart-button"
            fill="solid"
            color="primary"
            onClick={() => history.push('/cart')}
          >
            <IonIcon icon={cartOutline} className="cart-icon-large" />

            {getCartCount() > 0 && (
              <IonBadge color="danger" className="floating-cart-badge">
                {getCartCount()}
              </IonBadge>
            )}
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default CanteenMenu;
