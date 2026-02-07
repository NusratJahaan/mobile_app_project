// frontend/screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform
} from 'react-native';
import axios from 'axios';
import FooterNav from '../components/FooterNav';

const API_URL = 'http://localhost:5000';

export default function HomeScreen({ userId, goCart, goCheckout, navigateToPlantDetails }) {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartItemCount, setCartItemCount] = useState(0);

  useEffect(() => { 
    fetchPlants(); 
    if (userId) {
      fetchCartCount();
    }
  }, [userId]);

  const fetchPlants = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/plants`);
      setPlants(response.data);
    } catch (error) {
      console.error('❌ Error fetching plants:', error);
      // Fallback sample data
      setPlants([
        { _id: '1', name: 'Monstera', price: 39.99, imageUrl: 'https://via.placeholder.com/150' },
        { _id: '2', name: 'Snake Plant', price: 24.99, imageUrl: 'https://via.placeholder.com/150' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCartCount = async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`${API_URL}/api/cart/${userId}`);
      const items = res.data.items || [];
      const count = items.reduce((sum, item) => sum + item.quantity, 0);
      setCartItemCount(count);
    } catch (err) {
      console.log('Error fetching cart count:', err);
    }
  };

  const addToCart = async (plant) => {
    if (!userId) {
      const msg = 'Please log in to add items to cart';
      Platform.OS === 'web' ? window.alert(msg) : Alert.alert('Login', msg);
      return;
    }
    
    try {
      await axios.post(`${API_URL}/api/cart/add`, { 
        userId: userId,
        plant 
      });
      
      // Update count immediately for the red badge
      fetchCartCount(); 
      
      const successMsg = `${plant.name} added to cart! 🌿`;
      Platform.OS === 'web' ? window.alert(successMsg) : console.log(successMsg);
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#1B3A13" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.topSection}>
        <SafeAreaView>
          <View style={styles.header}>
            <Text style={styles.title}>GreenLeaf</Text>
            <Text style={styles.subtitle}>Moderate your space with nature</Text>
          </View>
        </SafeAreaView>
      </View>

      <View style={styles.contentSection}>
        <FlatList
          data={plants}
          numColumns={2}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => item._id || index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigateToPlantDetails(item._id)}
              activeOpacity={0.9}
            >
              <Image 
                source={{ uri: item.imageUrl || 'https://via.placeholder.com/150' }} 
                style={styles.plantImage}
                resizeMode="cover"
              />
              <View style={styles.cardContent}>
                <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.price}>${item.price}</Text>
                <TouchableOpacity
                  style={styles.button}
                  onPress={(e) => {
                    e.stopPropagation();
                    addToCart(item);
                  }}
                >
                  <Text style={styles.buttonText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Footer Nav is now consistently placed */}
      <FooterNav
        activeScreen="home"
        onHomePress={() => {}}
        onCartPress={goCart}
        onCheckoutPress={goCheckout}
        cartItemCount={cartItemCount}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF',
  },
  center: { 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  topSection: {
    backgroundColor: '#1B3A13',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingBottom: 40,
    paddingTop: Platform.OS === 'android' ? 20 : 0,
  },
  header: { 
    paddingHorizontal: 25, 
    paddingTop: 10 
  },
  title: { 
    fontSize: 32, 
    fontWeight: '800', 
    color: '#FFFFFF' 
  },
  subtitle: { 
    fontSize: 14, 
    color: '#A8E4A0', 
    marginTop: 4,
    opacity: 0.9
  },
  contentSection: { 
    flex: 1, 
    marginTop: -25, // Overlaps the green section slightly for a modern look
  },
  listContainer: { 
    paddingHorizontal: 12, 
    paddingBottom: 100, // Space for FooterNav
  },
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    overflow: 'hidden'
  },
  plantImage: {
    width: '100%',
    height: 160,
    backgroundColor: '#F1F8F1',
  },
  cardContent: { 
    padding: 12 
  },
  name: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: '#1B3A13' 
  },
  price: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: '#2D5A27', 
    marginTop: 2 
  },
  button: {
    backgroundColor: '#1B3A13',
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { 
    color: 'white', 
    fontWeight: '700', 
    fontSize: 12 
  },
});