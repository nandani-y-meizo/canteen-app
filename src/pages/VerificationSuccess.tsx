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
  IonGrid,
  IonRow,
  IonCol,
  IonItem,
  IonLabel
} from '@ionic/react';
import { 
  checkmarkCircleOutline, 
  personOutline, 
  timeOutline, 
  locationOutline,
  cardOutline,
  businessOutline,
  desktopOutline,
  keyOutline,
  fingerPrintOutline
} from 'ionicons/icons';
import { useHistory } from 'react-router';
import './VerificationSuccess.css';

const VerificationSuccess: React.FC = () => {
  const history = useHistory();

  const handleContinueToMenu = () => {
    history.push('/canteen-menu');
  };

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getCurrentDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <IonPage>
      <IonButtons slot="start">
        <IonBackButton defaultHref="/punch" />
      </IonButtons>
      <IonContent className="ion-no-padding">
        <div className="verification-container">
          {/* Success Icon */}
          <div className="success-icon-container">
            <IonIcon icon={checkmarkCircleOutline} className="success-icon" />
          </div>

          {/* Success Message */}
          <IonText className="success-message">
            <h1>Biometric Verified</h1>
            <p>Your identity has been successfully authenticated</p>
          </IonText>

          {/* User Details Card */}
          <IonCard className="user-details-card">
            <IonCardContent>
              <IonText className="card-title">
                <h2>User Details</h2>
              </IonText>
              
              <IonGrid>
                <IonRow>
                  <IonCol size="1">
                    <IonIcon icon={personOutline} className="detail-icon" />
                  </IonCol>
                  <IonCol size="11">
                    <IonItem lines="none" className="detail-item">
                      <IonLabel>
                        <h3>John Doe</h3>
                        <p>Full Name</p>
                      </IonLabel>
                    </IonItem>
                  </IonCol>
                </IonRow>
                
                <IonRow>
                  <IonCol size="1">
                    <IonIcon icon={cardOutline} className="detail-icon" />
                  </IonCol>
                  <IonCol size="11">
                    <IonItem lines="none" className="detail-item">
                      <IonLabel>
                        <h3>EMP-2024-0847</h3>
                        <p>Employee ID</p>
                      </IonLabel>
                    </IonItem>
                  </IonCol>
                </IonRow>
                
                <IonRow>
                  <IonCol size="1">
                    <IonIcon icon={businessOutline} className="detail-icon" />
                  </IonCol>
                  <IonCol size="11">
                    <IonItem lines="none" className="detail-item">
                      <IonLabel>
                        <h3>Engineering</h3>
                        <p>Department</p>
                      </IonLabel>
                    </IonItem>
                  </IonCol>
                </IonRow>
              </IonGrid>
            </IonCardContent>
          </IonCard>

          {/* Verification Details Card */}
          <IonCard className="verification-details-card">
            <IonCardContent>
              <IonText className="card-title">
                <h2>Verification Details</h2>
              </IonText>
              
              <IonGrid>
                <IonRow>
                  <IonCol size="1">
                    <IonIcon icon={fingerPrintOutline} className="detail-icon" />
                  </IonCol>
                  <IonCol size="11">
                    <IonItem lines="none" className="detail-item">
                      <IonLabel>
                        <h3>Fingerprint Authentication</h3>
                        <p>Authentication Method</p>
                      </IonLabel>
                    </IonItem>
                  </IonCol>
                </IonRow>
                
                <IonRow>
                  <IonCol size="1">
                    <IonIcon icon={timeOutline} className="detail-icon" />
                  </IonCol>
                  <IonCol size="11">
                    <IonItem lines="none" className="detail-item">
                      <IonLabel>
                        <h3>{getCurrentTime()} - {getCurrentDate()}</h3>
                        <p>Verification Time</p>
                      </IonLabel>
                    </IonItem>
                  </IonCol>
                </IonRow>
                
                <IonRow>
                  <IonCol size="1">
                    <IonIcon icon={desktopOutline} className="detail-icon" />
                  </IonCol>
                  <IonCol size="11">
                    <IonItem lines="none" className="detail-item">
                      <IonLabel>
                        <h3>BIO-CANTEEN-01</h3>
                        <p>Terminal ID</p>
                      </IonLabel>
                    </IonItem>
                  </IonCol>
                </IonRow>
                
                <IonRow>
                  <IonCol size="1">
                    <IonIcon icon={keyOutline} className="detail-icon" />
                  </IonCol>
                  <IonCol size="11">
                    <IonItem lines="none" className="detail-item">
                      <IonLabel>
                        <h3>F5QC69</h3>
                        <p>Session Code</p>
                      </IonLabel>
                    </IonItem>
                  </IonCol>
                </IonRow>
              </IonGrid>
            </IonCardContent>
          </IonCard>

          {/* Continue Button */}
          <IonButton 
            expand="block" 
            size="large"
            className="continue-button"
            onClick={handleContinueToMenu}
          >
            CONTINUE TO CANTEEN MENU
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default VerificationSuccess;
