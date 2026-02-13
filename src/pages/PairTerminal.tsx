import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonText,
  IonCard,
  IonCardContent,
  IonIcon,
  IonItem,
  IonButtons,
  IonBackButton,
  useIonToast
} from '@ionic/react';
import { useHistory } from 'react-router';
import './PairTerminal.css';

const PairTerminal: React.FC = () => {
  const [pairingCode, setPairingCode] = useState('');
  const [present] = useIonToast();
  const history = useHistory();

  const handlePairTerminal = () => {
    // Simulate pairing success
    present({
      header: 'Success!',
      message: 'Terminal paired successfully!',
      duration: 2000,
      position: 'top',
      color: 'success',
      cssClass: 'custom-toast',
      icon: 'checkmark-circle-outline',
      buttons: [
        {
          text: 'OK',
          role: 'cancel',
          handler: () => {
            console.log('Toast dismissed');
          }
        }
      ]
    }).then(() => {
      setTimeout(() => {
        history.push('/punch');
      }, 2100);
    });
  };

  return (
    <IonPage>
      <IonButtons slot="start">
        <IonBackButton defaultHref="/" />
      </IonButtons>
      <IonContent className="ion-no-padding">
        <div className="pair-terminal-container">
          <IonCard className="pair-card">
            <IonCardContent>
              {/* Logo */}
              <div className="logo-container">
                <img src="/assets/logo.png" alt="Canteen Logo" className="pair-terminal-logo" />
              </div>
              
              <IonText>
                <h1 className="ion-text-center main-title">Pair This Terminal</h1>
                <p className="ion-text-center description">
                  Enter the pairing code displayed on your device to connect this terminal.
                </p>
              </IonText>
              
              <IonItem className="ion-margin-top input-item">
                <IonInput
                  placeholder="Enter pairing code"
                  value={pairingCode}
                  onIonInput={(e: any) => setPairingCode(e.detail.value)}
                  className="pair-input"
                />
              </IonItem>
              
              <IonText className="ion-text-center hint ion-margin-top">
                <p>
                  Don't have a code? Get it from your device settings under "Terminal Pairing"
                </p>
              </IonText>
              
              <IonButton 
                expand="block" 
                className="pair-button ion-margin-top"
                disabled={!pairingCode.trim()}
                onClick={handlePairTerminal}
              >
                Pair This Terminal
              </IonButton>
              
              
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default PairTerminal;
