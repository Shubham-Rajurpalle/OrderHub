import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
  FlatList,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { createOrder } from '../../redux/slices/orderSlice';
import { fetchProducts } from '../../redux/slices/inventorySlice';
import { CHANNELS } from '../../utils/constants';

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#FF3B30',
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    marginTop: 4,
  },
  selectInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectText: {
    fontSize: 16,
    color: '#333',
  },
  placeholderText: {
    color: '#999',
  },
  addProductButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addProductText: {
    color: '#007AFF',
    marginLeft: 4,
  },
  productCard: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '500',
  },
  removeButton: {
    padding: 4,
  },
  productDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productPrice: {
    fontSize: 16,
    color: '#666',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    backgroundColor: '#F2F2F7',
    borderRadius: 4,
    padding: 4,
  },
  quantityText: {
    fontSize: 16,
    paddingHorizontal: 12,
  },
  productTotal: {
    fontSize: 16,
    fontWeight: '500',
    color: '#007AFF',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  totalLabel: {
    fontSize: 16,
    color: '#666',
    marginRight: 8,
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  submitContainer: {
    marginVertical: 24,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
  },
  disabledButton: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '500',
  },
  productItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  productInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  productStock: {
    fontSize: 14,
    color: '#666',
  },
  channelItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  channelName: {
    fontSize: 16,
    marginLeft: 12,
  },
});

// Modal Components
const ProductModal = ({ visible, onClose, products, onSelectProduct }) => (
  <Modal
    visible={visible}
    animationType="slide"
    transparent
    onRequestClose={onClose}
  >
    <View style={styles.modalOverlay}>
      <View style={styles.modalContent}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Select Product</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={products}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.productItem}
              onPress={() => {
                onSelectProduct(item);
                onClose();
              }}
            >
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>₹{item.price}</Text>
              </View>
              <Text style={styles.productStock}>Stock: {item.stock}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  </Modal>
);

const ChannelModal = ({ visible, onClose, onSelectChannel }) => (
  <Modal
    visible={visible}
    animationType="slide"
    transparent
    onRequestClose={onClose}
  >
    <View style={styles.modalOverlay}>
      <View style={styles.modalContent}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Select Channel</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={CHANNELS}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.channelItem}
              onPress={() => {
                onSelectChannel(item.id);
                onClose();
              }}
            >
              <Ionicons name={item.icon} size={24} color={item.color} />
              <Text style={styles.channelName}>{item.name}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  </Modal>
);

const CreateOrderScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { products } = useSelector(state => state.inventory);
  const { isLoading } = useSelector(state => state.orders);

  const [orderData, setOrderData] = useState({
    customerName: '',
    customerPhone: '',
    customerAddress: '',
    channel: '',
    notes: '',
  });

  const [selectedProducts, setSelectedProducts] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showChannelModal, setShowChannelModal] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const validateForm = () => {
    const newErrors = {};

    if (!orderData.customerName.trim()) {
      newErrors.customerName = 'Customer name is required';
    }

    if (!orderData.customerPhone.trim()) {
      newErrors.customerPhone = 'Customer phone is required';
    } else if (
      !/^\d{10}$/.test(orderData.customerPhone.replace(/[^\d]/g, ''))
    ) {
      newErrors.customerPhone = 'Phone number must be 10 digits';
    }

    if (!orderData.customerAddress.trim()) {
      newErrors.customerAddress = 'Customer address is required';
    }

    if (!orderData.channel) {
      newErrors.channel = 'Order channel is required';
    }

    if (selectedProducts.length === 0) {
      newErrors.products = 'At least one product is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setOrderData({ ...orderData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const addProduct = product => {
    const existingIndex = selectedProducts.findIndex(p => p.id === product.id);

    if (existingIndex >= 0) {
      const updated = [...selectedProducts];
      updated[existingIndex].quantity += 1;
      setSelectedProducts(updated);
    } else {
      setSelectedProducts([...selectedProducts, { ...product, quantity: 1 }]);
    }

    if (errors.products) {
      setErrors({ ...errors, products: null });
    }
  };

  const updateProductQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
    } else {
      const updated = selectedProducts.map(p =>
        p.id === productId ? { ...p, quantity } : p,
      );
      setSelectedProducts(updated);
    }
  };

  const calculateTotal = () => {
    return selectedProducts.reduce((total, product) => {
      return total + product.price * product.quantity;
    }, 0);
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const orderPayload = {
      ...orderData,
      items: selectedProducts.map(p => ({
        productId: p.id,
        productName: p.name,
        quantity: p.quantity,
        price: p.price,
        total: p.price * p.quantity,
      })),
      totalAmount: calculateTotal(),
    };

    try {
      await dispatch(createOrder(orderPayload)).unwrap();
      Alert.alert('Success', 'Order created successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to create order');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* --- Customer Info --- */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Customer Information</Text>
        {/* Customer Name */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Customer Name</Text>
          <TextInput
            style={[styles.input, errors.customerName && styles.inputError]}
            value={orderData.customerName}
            onChangeText={value => handleInputChange('customerName', value)}
            placeholder="Enter customer name"
          />
          {errors.customerName && (
            <Text style={styles.errorText}>{errors.customerName}</Text>
          )}
        </View>
        {/* Phone Number */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={[styles.input, errors.customerPhone && styles.inputError]}
            value={orderData.customerPhone}
            onChangeText={value => handleInputChange('customerPhone', value)}
            placeholder="Enter phone number"
            keyboardType="phone-pad"
          />
          {errors.customerPhone && (
            <Text style={styles.errorText}>{errors.customerPhone}</Text>
          )}
        </View>
        {/* Address */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Address</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              errors.customerAddress && styles.inputError,
            ]}
            value={orderData.customerAddress}
            onChangeText={value => handleInputChange('customerAddress', value)}
            placeholder="Enter customer address"
            multiline
            numberOfLines={3}
          />
          {errors.customerAddress && (
            <Text style={styles.errorText}>{errors.customerAddress}</Text>
          )}
        </View>
        {/* Order Channel */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Order Channel</Text>
          <TouchableOpacity
            style={[
              styles.input,
              styles.selectInput,
              errors.channel && styles.inputError,
            ]}
            onPress={() => setShowChannelModal(true)}
          >
            <Text
              style={[
                styles.selectText,
                !orderData.channel && styles.placeholderText,
              ]}
            >
              {orderData.channel
                ? CHANNELS.find(c => c.id === orderData.channel)?.name
                : 'Select order channel'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
          {errors.channel && (
            <Text style={styles.errorText}>{errors.channel}</Text>
          )}
        </View>
      </View>

      {/* --- Products --- */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Products</Text>
          <TouchableOpacity
            style={styles.addProductButton}
            onPress={() => setShowProductModal(true)}
          >
            <Ionicons name="add" size={20} color="#007AFF" />
            <Text style={styles.addProductText}>Add Product</Text>
          </TouchableOpacity>
        </View>
        {errors.products && (
          <Text style={styles.errorText}>{errors.products}</Text>
        )}
        {selectedProducts.map(product => (
          <View key={product.id} style={styles.productCard}>
            <View style={styles.productHeader}>
              <Text style={styles.productName}>{product.name}</Text>
              <TouchableOpacity
                onPress={() => updateProductQuantity(product.id, 0)}
                style={styles.removeButton}
              >
                <Ionicons name="close-circle" size={20} color="#FF3B30" />
              </TouchableOpacity>
            </View>
            <View style={styles.productDetails}>
              <Text style={styles.productPrice}>₹{product.price}</Text>
              <View style={styles.quantityContainer}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() =>
                    updateProductQuantity(product.id, product.quantity - 1)
                  }
                >
                  <Ionicons name="remove" size={16} color="#007AFF" />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{product.quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() =>
                    updateProductQuantity(product.id, product.quantity + 1)
                  }
                >
                  <Ionicons name="add" size={16} color="#007AFF" />
                </TouchableOpacity>
              </View>
              <Text style={styles.productTotal}>
                ₹{product.price * product.quantity}
              </Text>
            </View>
          </View>
        ))}
        {selectedProducts.length > 0 && (
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total Amount:</Text>
            <Text style={styles.totalAmount}>₹{calculateTotal()}</Text>
          </View>
        )}
      </View>

      {/* --- Notes --- */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Additional Notes</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={orderData.notes}
          onChangeText={value => handleInputChange('notes', value)}
          placeholder="Add any special instructions or notes"
          multiline
          numberOfLines={3}
        />
      </View>

      {/* --- Submit --- */}
      <View style={styles.submitContainer}>
        <TouchableOpacity
          style={[styles.submitButton, isLoading && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          <Text style={styles.submitButtonText}>
            {isLoading ? 'Creating Order...' : 'Create Order'}
          </Text>
        </TouchableOpacity>
      </View>

      <ProductModal
        visible={showProductModal}
        onClose={() => setShowProductModal(false)}
        products={products}
        onSelectProduct={addProduct}
      />
      <ChannelModal
        visible={showChannelModal}
        onClose={() => setShowChannelModal(false)}
        onSelectChannel={channelId => handleInputChange('channel', channelId)}
      />
    </ScrollView>
  );
};

export default CreateOrderScreen; // 👈 THIS LINE IS VERY IMPORTANT
