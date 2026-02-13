import React, { useState } from 'react';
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
  IonLabel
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
import './CanteenMenu.css';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  popular: boolean;
  image: string;
}

const CanteenMenu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartItems, setCartItems] = useState<number[]>([]);
  const history = useHistory();

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Chai',
      description: 'Freshly brewed Indian tea with spices and milk',
      price: 15,
      category: 'beverages',
      popular: true,
      image: 'chai'
    },
    {
      id: 2,
      name: 'Coffee',
      description: 'Premium South Indian filter coffee',
      price: 25,
      category: 'beverages',
      popular: false,
      image: 'coffee'
    },
    {
      id: 3,
      name: 'Samosa',
      description: 'Crispy triangular pastry with spiced potato filling',
      price: 20,
      category: 'snacks',
      popular: true,
      image: 'samosa'
    },
    {
      id: 4,
      name: 'Vada Pav',
      description: 'Mumbai-style spicy potato fritter in pav bread',
      price: 30,
      category: 'snacks',
      popular: false,
      image: 'vada pav'
    },
    {
      id: 5,
      name: 'Poha',
      description: 'Flattened rice cooked with onions and spices',
      price: 35,
      category: 'breakfast',
      popular: false,
      image: 'poha'
    },
    {
      id: 6,
      name: 'Upma',
      description: 'Savory semolina porridge with vegetables',
      price: 30,
      category: 'breakfast',
      popular: false,
      image: 'upma'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items', icon: restaurantOutline },
    { id: 'snacks', name: 'Snacks', icon: pizzaOutline },
    { id: 'beverages', name: 'Beverages', icon: cafeOutline },
    { id: 'breakfast', name: 'Breakfast', icon: cafeOutline }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (itemId: number) => {
    setCartItems([...cartItems, itemId]);
  };

  const getCartCount = () => cartItems.length;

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
      'vada pav': '/assets/Vada paw.png'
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
          <IonGrid className="menu-grid">
            <IonRow>
              {filteredItems.map(item => (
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
                            onClick={() => addToCart(item.id)}
                          >
                            <IonIcon icon={addOutline} slot="start" />
                            Add
                          </IonButton>
                        </div>
                      </div>
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>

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
