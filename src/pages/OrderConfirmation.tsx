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
  IonLabel
} from '@ionic/react';
import {
  checkmarkCircleOutline,
  cartOutline,
  receiptOutline,
  timeOutline,
  arrowBackOutline
} from 'ionicons/icons';
import { useHistory } from 'react-router';
import './OrderConfirmation.css';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

const OrderConfirmation: React.FC = () => {
  const [timeRemaining, setTimeRemaining] = useState(30 * 60); // 30 minutes in seconds
  const history = useHistory();
  const location = history.location as any;
  const order = location.state?.order;

  // Use actual order data if available, otherwise fallback to samples
  const orderNumber = order?.order_number || order?.id?.substring(0, 8) || '####';
  const orderItems: OrderItem[] = order?.items?.map((item: any) => ({
    name: item.name,
    quantity: item.quantity,
    price: item.price
  })) || [
      { name: 'Vada Pav', quantity: 2, price: 60 },
      { name: 'Coffee', quantity: 1, price: 25 }
    ];
  const totalAmount = order?.total || orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Redirect to pair terminal when session expires
          history.push('/pair');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [history]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlaceNewOrder = () => {
    history.push('/canteen-menu');
  };

  return (
    <IonPage>
      <IonButtons slot="start">
        <IonBackButton defaultHref="/cart" />
      </IonButtons>
      <IonContent className="ion-no-padding">
        <div className="order-confirmation-container">
          {/* Success Icon and Message */}
          <div className="success-section">
            <div className="success-icon-container">
              <div className="success-circle">
                <IonIcon icon={checkmarkCircleOutline} className="success-checkmark" />
              </div>
              <div className="dashed-circle"></div>
            </div>
            <IonText className="success-message">
              <h1>Order Confirmed!</h1>
              <p>Your order #{orderNumber} is being prepared</p>
            </IonText>
          </div>

          {/* Order Summary Card */}
          <IonCard className="order-summary-card">
            <IonCardContent>
              <div className="card-header">
                <IonIcon icon={receiptOutline} className="card-icon" />
                <IonText className="card-title">Order Summary</IonText>
              </div>

              <div className="order-items">
                {orderItems.map((item, index) => (
                  <IonItem key={index} lines="none" className="order-item">
                    <IonLabel>
                      <h3>{item.name}</h3>
                      <p>Qty: {item.quantity}</p>
                    </IonLabel>
                    <IonText className="item-price" slot="end">
                      ₹{item.price}
                    </IonText>
                  </IonItem>
                ))}
              </div>

              {/* Paid Button */}
              <div className="paid-section">
                <IonButton
                  expand="block"
                  fill="solid"
                  color="success"
                  className="paid-button"
                  disabled
                >
                  PAID
                </IonButton>
              </div>
            </IonCardContent>
          </IonCard>

          {/* Total Amount Card */}
          <IonCard className="total-amount-card">
            <IonCardContent>
              <div className="total-amount-content">
                <IonText className="total-label">TOTAL AMOUNT</IonText>
                <IonText className="total-value">₹{totalAmount}</IonText>
              </div>
            </IonCardContent>
          </IonCard>

          {/* Session Reset Card */}
          <IonCard className="session-reset-card">
            <IonCardContent>
              <div className="session-reset-content">
                <div className="session-info">
                  <IonIcon icon={timeOutline} className="session-icon" />
                  <IonText className="session-text">Session resets in</IonText>
                </div>
                <IonText className="session-timer">{formatTime(timeRemaining)}</IonText>
              </div>
            </IonCardContent>
          </IonCard>

          {/* Place New Order Button */}
          <IonButton
            expand="block"
            size="large"
            color="success"
            className="place-new-order-button"
            onClick={handlePlaceNewOrder}
          >
            Place New Order
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default OrderConfirmation;
