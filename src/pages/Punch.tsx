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
  IonBackButton
} from '@ionic/react';
import { 
  fingerPrintOutline, 
  timeOutline, 
  phonePortraitOutline, 
  wifiOutline,
  copyOutline,
  arrowBackOutline
} from 'ionicons/icons';
import { useHistory } from 'react-router';
import './Punch.css';

const Punch: React.FC = () => {
  const [sessionCode] = useState('F5QC69');
  const [timeRemaining, setTimeRemaining] = useState(30);
  const history = useHistory();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          history.push('/pair');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [history]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(sessionCode);
  };

  const handleSimulateSuccess = () => {
    // Navigate to verification success page
    history.push('/verification-success');
  };

  const handleSimulateError = () => {
    // Handle error simulation
    history.push('/error');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <IonPage>
      <IonButtons slot="start">
        <IonBackButton defaultHref="/" />
      </IonButtons>
      <IonContent className="ion-no-padding">
        <div className="punch-container">
          <IonCard className="punch-card">
            <IonCardContent>
              {/* Fingerprint Icon */}
              <div className="fingerprint-container">
                <IonIcon icon={fingerPrintOutline} className="fingerprint-icon" />
              </div>

              {/* Session Code */}
              <div className="session-code-container">
                <IonText>
                  <h2 className="session-code-label">Session Code</h2>
                </IonText>
                <div className="session-code-row">
                  <IonText className="session-code">{sessionCode}</IonText>
                  <IonIcon 
                    icon={copyOutline} 
                    className="copy-icon"
                    onClick={handleCopyCode}
                  />
                </div>
              </div>

              {/* Device Info */}
              <div className="device-info">
                <IonText className="device-label">Device:</IonText>
                <IonText className="device-name">BIO-CANTEEN-01</IonText>
              </div>

              {/* Waiting Message */}
              <div className="waiting-message">
                <IonText className="waiting-text">Waiting for biometric punch...</IonText>
              </div>

              {/* Timer */}
              <div className="timer-container">
                <IonText className="timer-text">
                  Session expires in {timeRemaining}s
                </IonText>
              </div>

              {/* Demo Controls */}
              <div className="demo-controls">
               
                <div className="demo-buttons">
                  <IonButton 
                    expand="block" 
                    fill="solid" 
                    color="success"
                    className="demo-button success-button"
                    onClick={handleSimulateSuccess}
                  >
                    PUNCH IN
                  </IonButton>
                </div>
              </div>

              {/* Back Button */}
              <div className="back-container">
                <IonButton 
                  fill="clear" 
                  color="medium"
                  className="back-button"
                  onClick={() => history.push('/pair')}
                >
                  <IonIcon icon={arrowBackOutline} slot="start" />
                  Back
                </IonButton>
              </div>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Punch;
