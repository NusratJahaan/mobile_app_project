import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Alert,
  Platform
} from 'react-native';
import axios from 'axios';
import FooterNav from '../components/FooterNav';

const API_URL = 'http://localhost:5000';

export default function PlantDetailsScreen({ plantId, userId, goHome, goCart }) {
  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    fetchPlantDetails();
    if (userId) fetchCartCount();
  }, [plantId, userId]);

  const fetchPlantDetails = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/plants/${plantId}`);
      setPlant(response.data);
    } catch (error) {
      console.error(error);
      const errorMsg = 'Failed to load details';
      Platform.OS === 'web' ? window.alert(errorMsg) : Alert.alert('Error', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const fetchCartCount = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/cart/${userId}`);
      const items = res.data.items || [];
      setCartItemCount(items.reduce((sum, item) => sum + item.quantity, 0));
    } catch (err) {
      console.log('Cart count error:', err);
    }
  };

  const addToCart = async () => {
    if (!userId) {
      const loginMsg = 'Please login to add items to cart';
      Platform.OS === 'web' ? window.alert(loginMsg) : Alert.alert('Login Required', loginMsg);
      return;
    }

    try {
      setIsAdding(true);
      // Logic to add the specific quantity
      for (let i = 0; i < quantity; i++) {
        await axios.post(`${API_URL}/api/cart/add`, { 
          userId,
          plant: { _id: plant._id, name: plant.name, price: plant.price }
        });
      }

      // Success Alert showing the specific quantity
      const successMsg = `${quantity} ${plant.name}${quantity > 1 ? 's' : ''} added to cart! 🌿`;
      
      if (Platform.OS === 'web') {
        window.alert(successMsg);
      } else {
        Alert.alert('Success', successMsg);
      }

      fetchCartCount();
      setQuantity(1); // Reset quantity after adding
    } catch (error) {
      const failMsg = 'Failed to add to cart. Please try again.';
      Platform.OS === 'web' ? window.alert(failMsg) : Alert.alert('Error', failMsg);
    } finally {
      setIsAdding(false);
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
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageWrapper}>
          <Image 
            source={{ uri: plant.imageUrl || 'https://via.placeholder.com/400' }} 
            style={styles.plantImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.contentCard}>
          <View style={styles.headerRow}>
            <View style={styles.titleContainer}>
              <Text style={styles.plantName}>{plant.name}</Text>
              <Text style={styles.categoryTag}>{plant.category || 'Indoor Plant'}</Text>
            </View>
            <Text style={styles.plantPrice}>${plant.price}</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionLabel}>About this plant</Text>
          <Text style={styles.descriptionText}>
            {plant.description || "A beautiful addition to your home environment. This plant is known for its air-purifying qualities and vibrant foliage."}
          </Text>

          <View style={styles.quantitySection}>
            <Text style={styles.sectionLabel}>Quantity</Text>
            <View style={styles.quantityPicker}>
              <TouchableOpacity 
                style={styles.qtyBtn} 
                onPress={() => quantity > 1 && setQuantity(prev => prev - 1)}
              >
                <Text style={styles.qtyBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNumber}>{quantity}</Text>
              <TouchableOpacity 
                style={styles.qtyBtn} 
                onPress={() => setQuantity(prev => prev + 1)}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={{ height: 120 }} />
        </View>
      </ScrollView>

      {/* Action Bar sits above FooterNav */}
      <View style={styles.bottomAction}>
        <TouchableOpacity 
          style={[styles.mainButton, isAdding && styles.disabledButton]} 
          onPress={addToCart}
          disabled={isAdding}
        >
          {isAdding ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.mainButtonText}>
              Add {quantity} to Cart • ${(plant.price * quantity).toFixed(2)}
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <FooterNav
        activeScreen="details"
        onHomePress={goHome}
        onCartPress={goCart}
        onCheckoutPress={() => {}}
        cartItemCount={cartItemCount}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  center: { justifyContent: 'center', alignItems: 'center' },
  imageWrapper: { height: 380, width: '100%' },
  plantImage: { width: '100%', height: '100%' },
  contentCard: {
    marginTop: -30,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    minHeight: 400,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titleContainer: { flex: 1 },
  plantName: { fontSize: 26, fontWeight: '800', color: '#1B3A13' },
  categoryTag: { fontSize: 14, color: '#666', marginTop: 4 },
  plantPrice: { fontSize: 24, fontWeight: '700', color: '#1B3A13' },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 20 },
  sectionLabel: { fontSize: 16, fontWeight: '700', color: '#1B3A13', marginBottom: 8 },
  descriptionText: { fontSize: 15, color: '#555', lineHeight: 22, marginBottom: 25 },
  quantitySection: { marginBottom: 20 },
  quantityPicker: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F5F7F5', 
    alignSelf: 'flex-start',
    borderRadius: 12,
    padding: 4
  },
  qtyBtn: { width: 40, height: 40, backgroundColor: '#FFF', borderRadius: 10, justifyContent: 'center', alignItems: 'center', elevation: 1 },
  qtyBtnText: { fontSize: 18, fontWeight: 'bold' },
  qtyNumber: { paddingHorizontal: 15, fontSize: 16, fontWeight: '700' },
  bottomAction: {
    position: 'absolute',
    bottom: 90,
    left: 20,
    right: 20,
  },
  mainButton: {
    backgroundColor: '#1B3A13',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5
  },
  disabledButton: { backgroundColor: '#8FAF89' },
  mainButtonText: { color: '#FFF', fontSize: 16, fontWeight: '700' }
});