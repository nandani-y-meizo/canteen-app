import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonPage,
  IonText,
  IonCard,
  IonCardContent,
  IonIcon,
  IonButton,
  IonButtons,
  IonBackButton,
  IonItem,
  IonLabel,
  IonBadge,
  IonGrid,
  IonRow,
  IonCol,
  IonSpinner
} from '@ionic/react';
import {
  cartOutline,
  removeOutline,
  addOutline,
  arrowBackOutline,
  trashOutline
} from 'ionicons/icons';
import { useHistory } from 'react-router';
import { cartService, CartItem as BackendCartItem } from '../services/cartService';
import { orderService } from '../services/orderService';
import './Cart.css';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const history = useHistory();
  const userId = 'TEMP_USER_123';
  const tenantId = 'MEIZO';

  const fetchCart = async () => {
    try {
      setLoading(true);
      const backendCart = await cartService.getCart(userId, tenantId);

      const items: CartItem[] = (backendCart.items || []).map(item => ({
        id: item.menu_item_id,
        name: item.name,
        price: item.price,
        quantity: item.qty,
        image: item.name.toLowerCase().replace(/\s+/g, '_')
      }));

      setCartItems(items);
      setError(null);
    } catch (err) {
      console.error('Error fetching cart:', err);
      // If it's 404/Empty, it might just mean no cart yet
      setCartItems([]);
      // setError('Failed to load cart items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (id: string, change: number) => {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;

    const newQty = item.quantity + change;
    if (newQty <= 0) {
      await removeItem(id);
      return;
    }

    try {
      await cartService.updateItem(userId, tenantId, id, newQty);
      setCartItems(items =>
        items.map(i => i.id === id ? { ...i, quantity: newQty } : i)
      );
    } catch (err) {
      console.error('Error updating quantity:', err);
      alert('Failed to update quantity');
    }
  };

  const removeItem = async (id: string) => {
    try {
      await cartService.removeItem(userId, tenantId, id);
      setCartItems(items => items.filter(item => item.id !== id));
    } catch (err) {
      console.error('Error removing item:', err);
      alert('Failed to remove item');
    }
  };

  const getTotalAmount = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getImageUrl = (imageName: string) => {
    const imageMap: { [key: string]: string } = {
      'chai': '/assets/Chai.png',
      'coffee': '/assets/Coffee.png',
      'samosa': '/assets/Samosa.png',
      'vada pav': '/assets/Vada paw.png',
      'vada_pav': '/assets/Vada paw.png'
    };
    const key = imageName.toLowerCase();
    return imageMap[key] || `https://picsum.photos/seed/${imageName}/80/80.jpg`;
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    try {
      setLoading(true);

      const orderRequest = {
        canteen_id: 'CANTEEN_001',
        customer_name: 'John Doe',
        customer_role: 'Employee',
        user_id: userId,
        user_category: 'Employee',
        items: cartItems.map(item => ({
          menu_item_id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        }))
      };

      const response = await orderService.createOrder(orderRequest);

      // Clear cart in backend after successful order
      await cartService.clearCart(userId, tenantId);

      // Navigate to order confirmation page with order details
      history.push('/order-confirmation', { order: response.order });
    } catch (err) {
      console.error('Error during checkout:', err);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonButtons slot="start">
        <IonBackButton defaultHref="/canteen-menu" />
      </IonButtons>
      <IonContent className="ion-no-padding">
        <div className="cart-container">
          {loading ? (
            <div className="loading-container">
              <IonSpinner name="crescent" />
              <IonText><p>Loading your cart...</p></IonText>
            </div>
          ) : error ? (
            <div className="error-container">
              <IonText color="danger"><p>{error}</p></IonText>
              <IonButton fill="clear" onClick={fetchCart}>Retry</IonButton>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="empty-cart">
              <IonIcon icon={cartOutline} className="empty-cart-icon" />
              <IonText>
                <h2>Your cart is empty</h2>
                <p>Add some delicious items from menu</p>
              </IonText>
              <IonButton
                fill="solid"
                color="primary"
                onClick={() => history.push('/canteen-menu')}
              >
                Browse Menu
              </IonButton>
            </div>
          ) : (
            <>
              {/* Back Button */}
              <div className="back-button-container">
                <IonButton
                  fill="clear"
                  color="medium"
                  className="back-button"
                  onClick={() => history.push('/canteen-menu')}
                >
                  <IonIcon icon={arrowBackOutline} slot="start" />
                  Back to Menu
                </IonButton>
              </div>

              {/* Cart Items */}
              <div className="cart-items">
                {cartItems.map(item => (
                  <IonCard key={item.id} className="cart-item-card">
                    <IonCardContent>
                      <IonGrid>
                        <IonRow className="ion-align-items-center">
                          {/* Item Image */}
                          <IonCol size="3">
                            <div className="cart-item-image">
                              <img
                                src={getImageUrl(item.image)}
                                alt={item.name}
                                className="cart-image"
                              />
                            </div>
                          </IonCol>

                          {/* Item Details */}
                          <IonCol size="6">
                            <IonText>
                              <h3 className="cart-item-name">{item.name}</h3>
                              <p className="cart-item-price">₹{item.price} per item</p>
                            </IonText>
                          </IonCol>

                          {/* Quantity Controls */}
                          <IonCol size="3">
                            <div className="quantity-controls">
                              <IonButton
                                size="small"
                                fill="clear"
                                color="medium"
                                onClick={() => updateQuantity(item.id, -1)}
                                disabled={item.quantity <= 1}
                              >
                                <IonIcon icon={removeOutline} />
                              </IonButton>
                              <span className="quantity-text">{item.quantity}</span>
                              <IonButton
                                size="small"
                                fill="clear"
                                color="primary"
                                onClick={() => updateQuantity(item.id, 1)}
                              >
                                <IonIcon icon={addOutline} />
                              </IonButton>
                            </div>
                          </IonCol>
                        </IonRow>

                        <IonRow>
                          <IonCol size="12">
                            <div className="cart-item-footer">
                              <IonText className="item-total">
                                Total: ₹{item.price * item.quantity}
                              </IonText>
                              <IonButton
                                size="small"
                                fill="clear"
                                color="danger"
                                onClick={() => removeItem(item.id)}
                              >
                                <IonIcon icon={trashOutline} />
                                Remove
                              </IonButton>
                            </div>
                          </IonCol>
                        </IonRow>
                      </IonGrid>
                    </IonCardContent>
                  </IonCard>
                ))}
              </div>

              {/* Order Summary */}
              <IonCard className="order-summary">
                <IonCardContent>
                  <IonText>
                    <h2 className="summary-title">Order Summary</h2>
                  </IonText>

                  <div className="summary-details">
                    <div className="summary-row">
                      <span>Items ({getTotalItems()})</span>
                      <span>₹{getTotalAmount()}</span>
                    </div>
                    <div className="summary-row">
                      <span>Delivery Fee</span>
                      <span>₹20</span>
                    </div>
                    <div className="summary-row">
                      <span>Tax</span>
                      <span>₹{Math.round(getTotalAmount() * 0.05)}</span>
                    </div>
                    <div className="summary-row total-row">
                      <span>Total Amount</span>
                      <span>₹{getTotalAmount() + 20 + Math.round(getTotalAmount() * 0.05)}</span>
                    </div>
                  </div>

                  <IonButton
                    expand="block"
                    size="large"
                    color="success"
                    className="checkout-button"
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </IonButton>
                </IonCardContent>
              </IonCard>
            </>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Cart;
