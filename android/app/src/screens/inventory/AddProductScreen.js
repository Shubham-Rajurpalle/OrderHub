import React, { useState } from "react";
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
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Ionicons from 'react-native-vector-icons/Ionicons';

import { addProduct } from "../../redux/slices/inventorySlice";
import { PRODUCT_CATEGORIES } from "../../utils/constants";

const AddProductScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.inventory);

  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    sku: "",
    minStock: "10",
  });

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!productData.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!productData.price) {
      newErrors.price = "Price is required";
    } else if (isNaN(productData.price) || parseFloat(productData.price) <= 0) {
      newErrors.price = "Price must be a valid positive number";
    }

    if (!productData.stock) {
      newErrors.stock = "Stock quantity is required";
    } else if (isNaN(productData.stock) || parseInt(productData.stock) < 0) {
      newErrors.stock = "Stock must be a valid number";
    }

    if (!productData.category) {
      newErrors.category = "Category is required";
    }

    if (!productData.sku.trim()) {
      newErrors.sku = "SKU is required";
    }

    if (!productData.minStock) {
      newErrors.minStock = "Minimum stock is required";
    } else if (
      isNaN(productData.minStock) ||
      parseInt(productData.minStock) < 0
    ) {
      newErrors.minStock = "Minimum stock must be a valid number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setProductData({ ...productData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const generateSKU = () => {
    const prefix = productData.category
      ? productData.category.substring(0, 3).toUpperCase()
      : "PRD";
    const randomNum = Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0");
    const sku = `${prefix}${randomNum}`;
    handleInputChange("sku", sku);
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const productPayload = {
      ...productData,
      price: parseFloat(productData.price),
      stock: parseInt(productData.stock),
      minStock: parseInt(productData.minStock),
    };

    try {
      await dispatch(addProduct(productPayload)).unwrap();
      Alert.alert("Success", "Product added successfully!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert("Error", error.message || "Failed to add product");
    }
  };

  const CategoryModal = () => (
    <Modal
      visible={showCategoryModal}
      animationType="slide"
      transparent
      onRequestClose={() => setShowCategoryModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Category</Text>
            <TouchableOpacity onPress={() => setShowCategoryModal(false)}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={PRODUCT_CATEGORIES}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.categoryItem}
                onPress={() => {
                  handleInputChange("category", item.name);
                  setShowCategoryModal(false);
                }}
              >
                <Ionicons name={item.icon} size={24} color={item.color} />
                <Text style={styles.categoryName}>{item.name}</Text>
              </TouchableOpacity>
            )}
            keyExtractor={(item) => item.id}
          />
        </View>
      </View>
    </Modal>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Basic Information</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Product Name *</Text>
          <TextInput
            style={[styles.input, errors.name && styles.inputError]}
            value={productData.name}
            onChangeText={(value) => handleInputChange("name", value)}
            placeholder="Enter product name"
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={productData.description}
            onChangeText={(value) => handleInputChange("description", value)}
            placeholder="Enter product description"
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Category *</Text>
          <TouchableOpacity
            style={[
              styles.input,
              styles.selectInput,
              errors.category && styles.inputError,
            ]}
            onPress={() => setShowCategoryModal(true)}
          >
            <Text
              style={[
                styles.selectText,
                !productData.category && styles.placeholderText,
              ]}
            >
              {productData.category || "Select category"}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
          {errors.category && (
            <Text style={styles.errorText}>{errors.category}</Text>
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pricing & Stock</Text>

        <View style={styles.row}>
          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.label}>Price (₹) *</Text>
            <TextInput
              style={[styles.input, errors.price && styles.inputError]}
              value={productData.price}
              onChangeText={(value) => handleInputChange("price", value)}
              placeholder="0.00"
              keyboardType="decimal-pad"
            />
            {errors.price && (
              <Text style={styles.errorText}>{errors.price}</Text>
            )}
          </View>

          <View style={[styles.inputContainer, styles.halfWidth]}>
            <Text style={styles.label}>Initial Stock *</Text>
            <TextInput
              style={[styles.input, errors.stock && styles.inputError]}
              value={productData.stock}
              onChangeText={(value) => handleInputChange("stock", value)}
              placeholder="0"
              keyboardType="number-pad"
            />
            {errors.stock && (
              <Text style={styles.errorText}>{errors.stock}</Text>
            )}
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Minimum Stock Alert *</Text>
          <TextInput
            style={[styles.input, errors.minStock && styles.inputError]}
            value={productData.minStock}
            onChangeText={(value) => handleInputChange("minStock", value)}
            placeholder="10"
            keyboardType="number-pad"
          />
          {errors.minStock && (
            <Text style={styles.errorText}>{errors.minStock}</Text>
          )}
          <Text style={styles.helperText}>
            You'll be notified when stock falls below this level
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Product Identification</Text>

        <View style={styles.inputContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>SKU (Stock Keeping Unit) *</Text>
            <TouchableOpacity
              style={styles.generateButton}
              onPress={generateSKU}
            >
              <Ionicons name="refresh" size={16} color="#007AFF" />
              <Text style={styles.generateText}>Generate</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            style={[styles.input, errors.sku && styles.inputError]}
            value={productData.sku}
            onChangeText={(value) => handleInputChange("sku", value)}
            placeholder="e.g., ELE0001"
            autoCapitalize="characters"
          />
          {errors.sku && <Text style={styles.errorText}>{errors.sku}</Text>}
          <Text style={styles.helperText}>
            Unique identifier for this product
          </Text>
        </View>
      </View>

      <View style={styles.submitContainer}>
        <TouchableOpacity
          style={[styles.submitButton, isLoading && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          <Text style={styles.submitButtonText}>
            {isLoading ? "Adding Product..." : "Add Product"}
          </Text>
        </TouchableOpacity>
      </View>

      <CategoryModal />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  section: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  halfWidth: {
    flex: 1,
    marginHorizontal: 4,
  },
  row: {
    flexDirection: "row",
    marginHorizontal: -4,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e1e5e9",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#fff",
  },
  inputError: {
    borderColor: "#FF3B30",
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  selectInput: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectText: {
    fontSize: 16,
    color: "#333",
  },
  placeholderText: {
    color: "#999",
  },
  errorText: {
    color: "#FF3B30",
    fontSize: 14,
    marginTop: 4,
  },
  helperText: {
    color: "#666",
    fontSize: 14,
    marginTop: 4,
  },
  generateButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "#007AFF20",
    borderRadius: 4,
  },
  generateText: {
    color: "#007AFF",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 4,
  },
  submitContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  submitButton: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
  },
  disabledButton: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e1e5e9",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  categoryItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  categoryName: {
    fontSize: 16,
    color: "#333",
    marginLeft: 12,
  },
});

export default AddProductScreen;
