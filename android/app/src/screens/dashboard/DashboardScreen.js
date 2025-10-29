import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
  TextInput,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';
import { fetchDashboardStats } from '../../redux/slices/orderSlice';
import { fetchInventoryStats } from '../../redux/slices/inventorySlice';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { stats: orderStats, isLoading: ordersLoading } = useSelector(
    state => state.orders,
  );
  const { stats: inventoryStats } = useSelector(state => state.inventory);

  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock pending orders data - replace with actual data from Redux
  const pendingOrders = [
    {
      id: '4787893kkjhfjk',
      platform: 'Instagram',
      customer: 'Shibam Rajput',
      icon: '🛒',
    },
    {
      id: '4787893kkjhfjk',
      platform: 'Instagram',
      customer: 'Shibam Rajput',
      icon: '💝',
    },
    {
      id: '4787893kkjhfjk',
      platform: 'Instagram',
      customer: 'Shibam Rajput',
      icon: '🛒',
    },
    {
      id: '4787893kkjhfjk',
      platform: 'Instagram',
      customer: 'Shibam Rajput',
      icon: '💝',
    },
  ];

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    dispatch(fetchDashboardStats());
    dispatch(fetchInventoryStats());
  };

  const onRefresh = async () => {
    setRefreshing(true);
    loadDashboardData();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const ActionCard = ({ icon, label, color, onPress }) => (
    <TouchableOpacity style={styles.actionCard} onPress={onPress}>
      <View style={[styles.actionIconContainer, { backgroundColor: color }]}>
        <Icon name={icon} size={32} color="#fff" />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );

  const OrderItem = ({ order }) => (
    <View style={styles.orderItem}>
      <View style={styles.orderLeft}>
        <View style={styles.platformBadge}>
          <Icon name="logo-instagram" size={16} color="#E4405F" />
          <Text style={styles.platformText}>{order.platform}</Text>
        </View>
        <Text style={styles.orderId}>Order Id : {order.id}</Text>
        <Text style={styles.customerName}>by {order.customer}</Text>
      </View>
      <View style={styles.orderRight}>
        <Text style={styles.orderIcon}>{order.icon}</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Icon name="ellipsis-vertical" size={20} color="#666" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Icon name="person" size={24} color="#007AFF" />
          </View>
          <Text style={styles.greeting}>Hi! {user?.name || 'Shubham'}</Text>
        </View>
        <TouchableOpacity style={styles.menuButton}>
          <Icon name="menu" size={28} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Action Cards */}
        <View style={styles.actionCardsContainer}>
          <ActionCard
            icon="add"
            label="Create Order"
            color="#007AFF"
            onPress={() => navigation.navigate('CreateOrder')}
          />
          <ActionCard
            icon="warning"
            label="Unverified Order"
            color="#FF3B30"
            onPress={() => navigation.navigate('Orders')}
          />
          <ActionCard
            icon="time"
            label="Pending Order"
            color="#34C759"
            onPress={() => navigation.navigate('Orders')}
          />
        </View>

        {/* Pending Orders */}
        <View style={styles.ordersSection}>
          <View style={styles.ordersSectionHeader}>
            <Text style={styles.sectionTitle}>Pending Orders</Text>
            <TouchableOpacity style={styles.updateButton}>
              <Text style={styles.updateButtonText}>Update Order</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Icon
              name="search"
              size={20}
              color="#999"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#999"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Icon name="close" size={20} color="#999" />
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.ordersList}>
            {pendingOrders.map((order, index) => (
              <OrderItem key={index} order={order} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9E6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFE4B5',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  menuButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  actionCardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  ordersSection: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingHorizontal: 20,
    minHeight: '100%',
  },
  ordersSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  updateButton: {
    backgroundColor: '#FFF9E6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  updateButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    padding: 0,
  },
  ordersList: {
    gap: 12,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  orderLeft: {
    flex: 1,
  },
  platformBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  platformText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  orderId: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  customerName: {
    fontSize: 12,
    color: '#666',
  },
  orderRight: {
    alignItems: 'center',
    gap: 8,
  },
  orderIcon: {
    fontSize: 32,
  },
});

export default DashboardScreen;
