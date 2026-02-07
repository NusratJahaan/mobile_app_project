import { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import Cart from './screens/Cart';
import CheckoutScreen from './screens/CheckoutScreen'; 
import PlantDetailsScreen from './screens/PlantDetailsScreen';



export default function App() {
  const [screen, setScreen] = useState('login'); // current screen
  const [userId, setUserId] = useState(null);    // logged-in user ID
  const [userEmail, setUserEmail] = useState(null);
  const [currentPlantId, setCurrentPlantId] = useState(null);

  const navigateToPlantDetails = (plantId) => {
    setCurrentPlantId(plantId);
    setScreen('plantDetails');
  };

  // Renders the correct screen based on state
  switch (screen) {
    case 'login':
      return (
        <LoginScreen
          onLoginSuccess={(id) => {
            setUserId(id);
            setScreen('home');
          }}
          onGoRegister={() => setScreen('register')}
        />
      );

    case 'register':
      return (
        <RegisterScreen
          onRegisterSuccess={(id) => {
            setUserId(id);
            setScreen('home');
          }}
          onGoLogin={() => setScreen('login')}
        />
      );

      case 'plantDetails': 
      return (
        <PlantDetailsScreen
          plantId={currentPlantId}
          userId={userId}
          userEmail={userEmail}
          goHome={() => setScreen('home')}
          goCart={() => setScreen('cart')}
        />
      );


    case 'cart':
      return (
        <Cart
          userId={userId}
          goHome={() => setScreen('home')}
          goCheckout={() => setScreen('checkout')} 
        />
      );

      case 'checkout': 
      return (
        <CheckoutScreen
          userId={userId}
          goHome={() => setScreen('home')}
          goCart={() => setScreen('cart')}
        />
      );

    case 'home':
    default:
      return (
        <HomeScreen
          userId={userId}
          goCart={() => setScreen('cart')}
          navigateToPlantDetails={navigateToPlantDetails}
          goCheckout={() => setScreen('checkout')}
        />
      );
  }
}
