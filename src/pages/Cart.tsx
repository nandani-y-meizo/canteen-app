import React, { useState } from 'react';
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
  IonCol
} from '@ionic/react';
import { 
  cartOutline, 
  removeOutline, 
  addOutline,
  arrowBackOutline,
  trashOutline
} from 'ionicons/icons';
import { useHistory } from 'react-router';
import './Cart.css';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: 'Vada Pav',
      price: 30,
      quantity: 2,
      image: 'vada-pav'
    },
    {
      id: 2,
      name: 'Coffee',
      price: 25,
      quantity: 1,
      image: 'coffee'
    }
  ]);

  const history = useHistory();

  const updateQuantity = (id: number, change: number) => {
    setCartItems(items => 
      items.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const getTotalAmount = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getImageUrl = (imageName: string) => {
    return `https://picsum.photos/seed/${imageName}/80/80.jpg`;
  };

  const handleCheckout = () => {
    // Navigate to order confirmation page
    history.push('/order-confirmation');
  };

  return (
    <IonPage>
      <IonButtons slot="start">
        <IonBackButton defaultHref="/canteen-menu" />
      </IonButtons>
      <IonContent className="ion-no-padding">
        <div className="cart-container">
          {cartItems.length === 0 ? (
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
