import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  Dimensions,
  Alert,
  Modal,
  FlatList,
  TextInput,
  Switch,
} from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/src/context/app-context';
import { useHideChatbotOnScroll } from '@/src/hooks/useHideChatbotOnScroll';

const { width: screenWidth } = Dimensions.get('window');

// â”€â”€ EXPLORE GRID SERVICES DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const quickServices = [
  { id: 'flights', label: 'Flights', icon: 'airplane', color: '#0084FF', route: '/(travel)/(flights)/travel' },
  { id: 'hotels', label: 'Hotels', icon: 'office-building', color: '#0084FF', route: '/(hotels)/hotels' },
  { id: 'trains', label: 'Trains', icon: 'train', color: '#0084FF', route: '/(travel)/(trains)/train' },
  { id: 'bus', label: 'Bus', icon: 'bus', color: '#0084FF', route: '/(travel)/(buses)/busbooking' },
  { id: 'cabs', label: 'Cabs', icon: 'taxi', color: '#0084FF', route: '/(travel)/(cabs)/cab' },
  { id: 'movies', label: 'Movies', icon: 'movie-open', color: '#E11D48', route: '/(movies)/movies' },
  { id: 'events', label: 'Events', icon: 'ticket-outline', color: '#7C3AED', route: '/(movies)/movies' },
  { id: 'reels_srv', label: 'Reels', icon: 'play-circle-outline', color: '#EC4899', route: '/(reels)/reels' },
  { id: 'shopping_srv', label: 'Shopping', icon: 'shopping', color: '#EC4899', route: '/shopping' },
  { id: 'food_srv', label: 'Food', icon: 'silverware-fork-knife', color: '#F97316', route: '/food' },
  { id: 'forex', label: 'Forex Card', icon: 'currency-usd', color: '#10B981', route: 'modal:forex' },
  { id: 'visa', label: 'Visa', icon: 'passport', color: '#3B82F6', route: 'modal:visa' },
  { id: 'insurance', label: 'Insurance', icon: 'shield-check-outline', color: '#10B981', route: 'modal:insurance' },
  { id: 'gift', label: 'Gift Cards', icon: 'gift-outline', color: '#EC4899', route: 'modal:gift' },
  { id: 'recharge', label: 'Recharge', icon: 'cellphone', color: '#3B82F6', route: 'modal:recharge' },
  { id: 'more', label: 'More', icon: 'dots-horizontal', color: '#64748B', route: 'modal:services' },
];

// â”€â”€ EXCLUSIVE OFFERS DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const offers = [
  { id: 'o1', category: 'FLIGHT OFFER', title: 'Flat ₹1000 Off on Domestic Flights', code: 'GOZY100', image: 'https://images.unsplash.com/photo-1436491865332-7a615061c443?w=500&q=80', color: '#00AEEF', icon: 'airplane' },
  { id: 'o2', category: 'FOOD OFFER', title: '50% Off up to ₹120 on Orders', code: 'YUMMY50', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80', color: '#F97316', icon: 'silverware-fork-knife' },
  { id: 'o3', category: 'HOTEL OFFER', title: 'Up to 40% Off on Hotel Bookings', code: 'STAY40', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80', color: '#00AEEF', icon: 'office-building' },
  { id: 'o4', category: 'SHOPPING OFFER', title: 'Up to 70% Off on Top Brands', code: 'SHOP70', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', color: '#8B5CF6', icon: 'shopping' },
];

// â”€â”€ TRENDING CATEGORY PILLS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const trendingPills = ['Popular', 'Destinations', 'Food', 'Movies', 'Shopping'];
const trendingData: Record<string, { id: string; title: string; subtitle: string; image: string }[]> = {
  Popular: [
    { id: 'p1', title: 'Goa', subtitle: 'Beach Paradise', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&q=80' },
    { id: 'p2', title: 'Dubai', subtitle: 'Luxury City', image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=500&q=80' },
    { id: 'p3', title: 'Manali', subtitle: 'Snow Escape', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=500&q=80' },
    { id: 'p4', title: 'Thailand', subtitle: 'Tropical Vibes', image: 'https://images.unsplash.com/photo-1528181304800-2f1908c3952f?w=500&q=80' },
  ],
  Destinations: [
    { id: 'd1', title: 'Bali', subtitle: 'Island Bliss', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&q=80' },
    { id: 'd2', title: 'Kashmir', subtitle: 'Heaven on Earth', image: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?w=500&q=80' },
    { id: 'd3', title: 'Paris', subtitle: 'City of Lights', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&q=80' },
    { id: 'd4', title: 'Rome', subtitle: 'Eternal Beauty', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=500&q=80' },
  ],
  Food: [
    { id: 'f1', title: 'Pizza', subtitle: 'Italian Classic', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80' },
    { id: 'f2', title: 'Biryani', subtitle: 'Spiced Delicacy', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80' },
    { id: 'f3', title: 'Desserts', subtitle: 'Sweet Cravings', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80' },
    { id: 'f4', title: 'Cafe', subtitle: 'Brewed Delights', image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&q=80' },
  ],
  Movies: [
    { id: 'm1', title: 'Action Thriller', subtitle: 'Heart Pounding', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80' },
    { id: 'm2', title: 'Romance', subtitle: 'Love Stories', image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&q=80' },
    { id: 'm3', title: 'Sci-Fi', subtitle: 'Future World', image: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500&q=80' },
    { id: 'm4', title: 'Comedy', subtitle: 'Infinite Laughs', image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=500&q=80' },
  ],
  Shopping: [
    { id: 's1', title: 'Electronics', subtitle: 'Smart Tech', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
    { id: 's2', title: 'Fashion', subtitle: 'Trendy Apparel', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&q=80' },
    { id: 's3', title: 'Beauty', subtitle: 'Glow Up Essentials', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80' },
    { id: 's4', title: 'Home Decor', subtitle: 'Cozy Living', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&q=80' },
  ],
};

// â”€â”€ FLAGSHIP AIRLINE STORES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const airlineStores = [
  { id: 'ai', name: 'Air India', image: 'https://images.unsplash.com/photo-1436491865332-7a615061c443?w=400&q=90', tailColor: '#C8102E' },
  { id: 'etihad', name: 'Etihad Airways', image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400&q=90', tailColor: '#BFA46A' },
  { id: 'malaysia', name: 'Malaysia Airlines', image: 'https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?w=400&q=90', tailColor: '#CC0001' },
  { id: 'airasia', name: 'AirAsia', image: 'https://images.unsplash.com/photo-1483450388369-9ed95738483c?w=400&q=90', tailColor: '#FF0000' },
  { id: 'emirates', name: 'Emirates', image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=400&q=90', tailColor: '#D4A017' },
  { id: 'singapore', name: 'Singapore Airlines', image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=400&q=90', tailColor: '#00308F' },
  { id: 'indigo', name: 'IndiGo', image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=400&q=90', tailColor: '#1E3A8A' },
];

// â”€â”€ FLAGSHIP HOTEL STORES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const hotelStores = [
  { id: 'sterling', title: 'Sterling Hotels &\nResorts', logoText: 'Sterling', logoColor: '#D946EF', logoBg: '#FFF', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80' },
  { id: 'hyatt', title: 'Hyatt Hotels', logoText: 'WORLD\nOF HYATT', logoColor: '#FFF', logoBg: '#0052CC', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80' },
  { id: 'orchid', title: 'Royal Orchid\nHotels', logoText: 'ROYAL\nORCHID', logoColor: '#FFF', logoBg: '#7C3AED', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80' },
];

// â”€â”€ WHAT'S NEW STORIES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const whatsNewStories = [
  { id: 's1', label: 'Train Seat\nAvailability F...', img: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=200&q=80' },
  { id: 's2', label: "MMT's Travel\nCard is Here", img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&q=80' },
  { id: 's3', label: 'Tours &\nAttractions', img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=200&q=80' },
  { id: 's4', label: 'Custom Cab\nAdd-ons', img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=200&q=80' },
  { id: 's5', label: 'Food on Train\nServices', img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200&q=80' },
];

// â”€â”€ WHERE2GO EXPLORER SNAPSHOT DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const allWhere2Go = [
  { id: 'w1', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=500&q=80', location: 'Jammu', subtitle: 'A Slice of Heaven' },
  { id: 'w2', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80', location: 'Australia', subtitle: 'Perfect Getaway' },
  { id: 'w3', image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=500&q=80', location: 'Kenya', subtitle: 'Wildlife Safari' },
  { id: 'w4', image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=500&q=80', location: 'Paris', subtitle: 'Blissful Trip' },
];

// â”€â”€ TOP BRANDS DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const topBrands = [
  { id: 'b1', name: 'Apple', logoText: 'ï£¿', color: '#000000', bgColor: '#F1F5F9' },
  { id: 'b2', name: 'Samsung', logoText: 'SAMSUNG', color: '#0A5C9E', bgColor: '#E0F2FE' },
  { id: 'b3', name: 'Nike', logoText: 'NIKE', color: '#111827', bgColor: '#E2E8F0' },
  { id: 'b4', name: 'Adidas', logoText: 'adidas', color: '#1E293B', bgColor: '#F1F5F9' },
  { id: 'b5', name: 'Puma', logoText: 'PUMA', color: '#EF4444', bgColor: '#FEE2E2' },
  { id: 'b6', name: 'Zara', logoText: 'ZARA', color: '#111827', bgColor: '#FAF5FF' },
  { id: 'b7', name: 'H&M', logoText: 'H&M', color: '#DC2626', bgColor: '#FEE2E2' },
  { id: 'b8', name: 'Boat', logoText: 'boAt', color: '#EF4444', bgColor: '#FFF5F5' },
];

// â”€â”€ POPULAR FOOD CHAINS DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const foodChains = [
  { id: 'fc1', name: "McDonald's", cuisine: 'Burgers & Fries', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
  { id: 'fc2', name: 'KFC', cuisine: 'Fried Chicken', image: 'https://images.unsplash.com/photo-1513639773648-2b9666e90da7?w=400&q=80' },
  { id: 'fc3', name: 'Burger King', cuisine: 'Flame Grilled Burgers', image: 'https://images.unsplash.com/photo-1534790566855-4cb788d389ec?w=400&q=80' },
  { id: 'fc4', name: "Domino's", cuisine: 'Pizzas & Garlic Bread', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80' },
  { id: 'fc5', name: 'Pizza Hut', cuisine: 'Classic Pizzas', image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400&q=80' },
  { id: 'fc6', name: 'Subway', cuisine: 'Fresh Subs & Salads', image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&q=80' },
  { id: 'fc7', name: 'Starbucks', cuisine: 'Premium Coffee & Snacks', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80' },
];

// â”€â”€ INTERNATIONAL DESTINATIONS DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const intlDestinations = [
  { id: 'id1', title: 'Dubai', subtitle: 'Luxury City', image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=500&q=80' },
  { id: 'id2', title: 'Bali', subtitle: 'Island Bliss', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&q=80' },
  { id: 'id3', title: 'Thailand', subtitle: 'Tropical Escape', image: 'https://images.unsplash.com/photo-1528181304800-2f1908c3952f?w=500&q=80' },
  { id: 'id4', title: 'Singapore', subtitle: 'Garden City', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=500&q=80' },
  { id: 'id5', title: 'Paris', subtitle: 'Romantic Streets', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&q=80' },
  { id: 'id6', title: 'Switzerland', subtitle: 'Alpine Peaks', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80' },
  { id: 'id7', title: 'Maldives', subtitle: 'Water Villas', image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=500&q=80' },
];

// â”€â”€ TOP HOTEL COLLECTIONS DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const hotelCollections: Record<string, { id: string; name: string; location: string; price: string; rating: string; image: string }[]> = {
  Luxury: [
    { id: 'lh1', name: 'The Taj Palace', location: 'New Delhi', price: '₹18,500/night', rating: '4.9', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80' },
    { id: 'lh2', name: 'The Oberoi', location: 'Mumbai', price: '₹22,000/night', rating: '4.9', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80' },
  ],
  Budget: [
    { id: 'bh1', name: 'Ginger Hotel', location: 'Goa', price: '₹3,200/night', rating: '4.2', image: 'https://images.unsplash.com/photo-1551882547-ff40c0d1398c?w=400&q=80' },
    { id: 'bh2', name: 'Zostel Stays', location: 'Manali', price: '₹1,800/night', rating: '4.4', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&q=80' },
  ],
  Resorts: [
    { id: 'rh1', name: 'Club Mahindra', location: 'Coorg', price: '₹9,500/night', rating: '4.6', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80' },
    { id: 'rh2', name: 'Evolve Back', location: 'Kabini', price: '₹24,500/night', rating: '4.8', image: 'https://images.unsplash.com/photo-1582640810028-b4be59f16a08?w=400&q=80' },
  ],
  Villas: [
    { id: 'vh1', name: 'SaffronStays Villa', location: 'Lonavala', price: '₹15,000/night', rating: '4.5', image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&q=80' },
    { id: 'vh2', name: 'Vista Meadows', location: 'Alibaug', price: '₹18,500/night', rating: '4.7', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&q=80' },
  ],
  'Couple Friendly': [
    { id: 'cf1', name: 'Townhouse Boutique', location: 'Bangalore', price: '₹4,500/night', rating: '4.3', image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&q=80' },
    { id: 'cf2', name: 'Treebo Trend', location: 'Pune', price: '₹2,800/night', rating: '4.1', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80' },
  ],
  'Family Friendly': [
    { id: 'ff1', name: 'Sterling Resorts', location: 'Ooty', price: '₹8,200/night', rating: '4.5', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80' },
    { id: 'ff2', name: 'Novotel Resorts', location: 'Imagicaa', price: '₹10,500/night', rating: '4.6', image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80' },
  ],
};

// â”€â”€ AI ASSISTANTS HUB â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const aiHubAssistants = [
  { id: 'trip', title: 'AI Trip Planner', desc: 'Create complete travel itinerary', icon: 'creation', route: '/(chat)/chat' },
  { id: 'guide', title: 'AI Travel Guide', desc: 'Ask about any local tourist attraction', icon: 'map-search-outline', route: '/(chat)/chat' },
  { id: 'budget', title: 'AI Expense Planner', desc: 'Plan trip budgets and calculate cost', icon: 'calculator', route: '/(chat)/chat' },
  { id: 'food', title: 'AI Food Recommender', desc: 'Suggest popular local restaurants', icon: 'chef-hat', route: '/(chat)/chat' },
  { id: 'shop', title: 'AI Shopping Assistant', desc: 'Find the best products and deals', icon: 'shopping-outline', route: '/(chat)/chat' },
  { id: 'event', title: 'AI Event Finder', desc: 'Discover concerts and stand-up shows', icon: 'ticket-confirmation-outline', route: '/(chat)/chat' },
];

// â”€â”€ FUTURE SERVICES DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const futureServices = [
  { id: 'health', label: 'Healthcare', icon: 'heart-pulse' },
  { id: 'edu', label: 'Education', icon: 'school' },
  { id: 'ev', label: 'EV Charging', icon: 'ev-station' },
  { id: 'doc_book', label: 'Doctor Booking', icon: 'account-plus' },
  { id: 'pharmacy', label: 'Pharmacy', icon: 'pill' },
  { id: 'finance_fut', label: 'Finance', icon: 'bank' },
  { id: 'more_fut', label: 'More', icon: 'dots-horizontal' },
];

// â”€â”€ TRAVEL CONNECT TABS LIST â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const travelConnectTabs = ['Travel Groups', 'Solo Travelers', 'Nearby Travelers', 'Upcoming Trips', 'Local Explorers'];

// â”€â”€ TRAVEL GROUPS DYNAMIC LIST â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const initialTravelGroups = [
  { id: 'tg1', destination: 'Bali, Indonesia', match: '92% Compatible', date: '18 Feb â€“ 23 Feb', budget: '₹25K â€“ ₹35K', type: 'Mixed Trip', slots: '2 open slots • Partially booked', members: 4, avatars: ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=80', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&q=80'], image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80', budgetOk: true, datesOk: true, adventureOk: true },
  { id: 'tg2', destination: 'Manali, India', match: '86% Compatible', date: '20 Feb â€“ 25 Feb', budget: '₹15K â€“ ₹22K', type: 'Group Trip', slots: '2 open slots • Partially booked', members: 3, avatars: ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80', 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=80&q=80'], image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&q=80', budgetOk: true, datesOk: true, adventureOk: false },
  { id: 'tg3', destination: 'Goa, India', match: '61% Compatible', date: '19 Feb â€“ 24 Feb', budget: '₹12K â€“ ₹18K', type: 'Group Trip', slots: '2 open slots • Partially booked', members: 2, avatars: ['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&q=80', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80'], image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80', budgetOk: false, datesOk: true, adventureOk: true },
  { id: 'tg4', destination: 'Rajasthan Circuit', match: '89% Compatible', date: '22 Feb â€“ 28 Feb', budget: '₹25K â€“ ₹35K', type: 'Group Trip', slots: '2 open slots • Partially booked', members: 4, avatars: ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80'], image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&q=80', budgetOk: true, datesOk: true, adventureOk: true },
];

// â”€â”€ SOLO TRAVELERS DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const initialSoloTravelers = [
  { id: 'st1', name: 'Ananya Singh', age: 26, role: 'Designer', destination: 'Kerala Backwaters', style: 'Relaxation', match: '90% Match', location: 'Hyderabad', dates: '18 Mar â€“ 22 Mar', budget: '₹15K â€“ ₹25K', avatars: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80', badges: ['Verified', 'Top Rated'] },
  { id: 'st2', name: 'Vikram Joshi', age: 29, role: 'Marketing', destination: 'Ladakh', style: 'Adventure', match: '88% Match', location: 'Pune', dates: '1 May â€“ 10 May', budget: '₹30K â€“ ₹45K', avatars: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80', badges: ['Verified', 'Frequent Traveler'] },
  { id: 'st3', name: 'Sneha Reddy', age: 24, role: 'Engineer', destination: 'Pondicherry', style: 'Cultural', match: '62% Match', location: 'Bangalore', dates: '25 Mar â€“ 28 Mar', budget: '₹10K â€“ ₹15K', avatars: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80', badges: ['Premium Member'] },
];

// â”€â”€ NEARBY SWIPE CARDS DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const initialNearbyTravelers = [
  { id: 'nb1', name: 'Priya Sharma', age: 23, location: 'Goa', lookingFor: 'Weekend Trips', budget: '₹10K â€“ ₹20K', avatars: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80' },
  { id: 'nb2', name: 'Arjun Patel', age: 25, location: 'Manali', lookingFor: 'Snow Escape', budget: '₹15K â€“ ₹25K', avatars: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' },
  { id: 'nb3', name: 'Karan Malhotra', age: 28, location: 'Bali', lookingFor: 'Surfing & Stays', budget: '₹40K â€“ ₹60K', avatars: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80' },
];

// â”€â”€ UPCOMING Trips DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const upcomingCommunityTrips = [
  { id: 'uc1', title: 'Ladakh Expedition', date: '15 Jun â€“ 22 Jun', travelers: 12, max: 15, route: '/(travel)/(flights)/travel', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=300&q=80' },
  { id: 'uc2', title: 'Thailand Backpacking', date: '28 Jun â€“ 5 Jul', travelers: 18, max: 20, route: '/(travel)/(flights)/travel', image: 'https://images.unsplash.com/photo-1528181304800-2f1908c3952f?w=300&q=80' },
  { id: 'uc3', title: 'Bali Summer Getaway', date: '10 Jul â€“ 18 Jul', travelers: 8, max: 12, route: '/(travel)/(flights)/travel', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=300&q=80' },
];

// â”€â”€ LOCAL HOSTS / EXPLORERS DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const localHosts = [
  { id: 'lh1_c', destination: 'Goa, India', guides: 15, image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=300&q=80' },
  { id: 'lh2_c', destination: 'Bali, Indonesia', guides: 21, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=300&q=80' },
  { id: 'lh3_c', destination: 'Thailand', guides: 34, image: 'https://images.unsplash.com/photo-1528181304800-2f1908c3952f?w=300&q=80' },
];

// â”€â”€ TRAVEL FEED DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const feedCategories = ['All', 'Beach', 'Mountains', 'Adventure', 'Backpacking', 'Luxury'];
const travelFeedPosts = [
  { id: 'p_feed1', category: 'Beach', author: 'Priya Sharma', location: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80', likes: 2420, views: 1845 },
  { id: 'p_feed2', category: 'Mountains', author: 'Arjun Patel', location: 'Manali, India', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&q=80', likes: 1840, views: 2120 },
  { id: 'p_feed3', category: 'Beach', author: 'Sneha Reddy', location: 'Goa, India', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80', likes: 2150, views: 2900 },
  { id: 'p_feed4', category: 'Adventure', author: 'Vikram Joshi', location: 'Ladakh, India', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80', likes: 3340, views: 3200 },
  { id: 'p_feed5', category: 'Backpacking', author: 'Ananya Singh', location: 'Thailand', image: 'https://images.unsplash.com/photo-1528181304800-2f1908c3952f?w=400&q=80', likes: 5910, views: 1400 },
  { id: 'p_feed6', category: 'Luxury', author: 'Rahul Kumar', location: 'Rajasthan, India', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&q=80', likes: 1420, views: 2010 },
];

// â”€â”€ TRAVEL CHALLENGES DATA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const travelChallenges = [
  { id: 'ch1', title: 'Visit 5 States', desc: 'Co-coordinate stays across 5 states in India', coins: 500, progress: 3, target: 5 },
  { id: 'ch2', title: 'International Explorer', desc: 'Join or create 1 group travel trip abroad', coins: 1000, progress: 0, target: 1 },
];

const parseBudget = (budgetStr: string): number => {
  if (!budgetStr) return 0;
  const parts = budgetStr.split(/[â€“-]/);
  const firstPart = parts[0] ? parts[0].trim() : '';
  const digits = firstPart.replace(/[^0-9]/g, '');
  if (!digits) return 0;
  let val = parseInt(digits, 10);
  if (firstPart.toLowerCase().includes('k') && val < 1000) {
    val *= 1000;
  }
  return val;
};

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const { products, events, walletBalance, addMoney } = useApp();
  const handleScroll = useHideChatbotOnScroll();

  // â”€â”€ POPUPS & MODALS VISIBILITY STATES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [searchModalVisible, setSearchModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [forexModalVisible, setForexModalVisible] = useState(false);
  const [forexAmount, setForexAmount] = useState('100');
  const [forexFrom, setForexFrom] = useState('USD');
  const [forexTo, setForexTo] = useState('INR');

  const [visaModalVisible, setVisaModalVisible] = useState(false);
  const [visaCountry, setVisaCountry] = useState('');

  const [rechargeModalVisible, setRechargeModalVisible] = useState(false);
  const [rechargePhone, setRechargePhone] = useState('');
  const [rechargeOperator, setRechargeOperator] = useState('Airtel');
  const [rechargeAmount, setRechargeAmount] = useState('299');

  const [referModalVisible, setReferModalVisible] = useState(false);
  const [connectModalVisible, setConnectModalVisible] = useState(false);

  // â”€â”€ REWARDS / COINS STATES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [coinsBalance, setCoinsBalance] = useState(1250);
  const [spinInProgress, setSpinInProgress] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);
  const [spinResult, setSpinResult] = useState<string | null>(null);
  const [completedChallenges, setCompletedChallenges] = useState<Record<string, boolean>>({});

  // â”€â”€ TRAVEL CONNECT DYNAMIC STATES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [travelGroups, setTravelGroups] = useState(initialTravelGroups);
  const [soloTravelers, setSoloTravelers] = useState(initialSoloTravelers);
  const [nearbyTravelers, setNearbyTravelers] = useState(initialNearbyTravelers);
  const [communityTrips, setCommunityTrips] = useState(upcomingCommunityTrips);

  const [selectedConnectTab, setSelectedConnectTab] = useState('Travel Groups');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [joinedGroupId, setJoinedGroupId] = useState<string | null>(null);
  const [tripRoomTab, setTripRoomTab] = useState('Chat'); // 'Chat', 'Itinerary', 'Expenses', 'Polls'
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Record<string, { id: string; sender: string; text: string; time: string }[]>>({
    tg1: [
      { id: '1', sender: 'Ananya', text: 'Hey guys! Super excited for Bali next week!', time: '10:00 AM' },
      { id: '2', sender: 'Vikram', text: 'Me too, have we decided on the hotel in Ubud?', time: '10:05 AM' },
    ],
    tg2: [
      { id: '1', sender: 'Sneha', text: 'Is it snowing in Manali right now?', time: '09:30 AM' },
    ],
  });

  const [expenseTitle, setExpenseTitle] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [groupExpenses, setGroupExpenses] = useState<Record<string, { id: string; title: string; amount: number; paidBy: string }[]>>({
    tg1: [
      { id: '1', title: 'Villa Booking Deposit', amount: 8000, paidBy: 'Ananya' },
      { id: '2', title: 'Airport Cab Transfer', amount: 1200, paidBy: 'Vikram' },
    ],
    tg2: [],
  });

  const [pollsVotes, setPollsVotes] = useState<Record<string, number>>({
    'tg1-option1': 3,
    'tg1-option2': 1,
    'tg2-option1': 2,
    'tg2-option2': 2,
  });

  const [aiMatchBudget, setAiMatchBudget] = useState('');
  const [aiMatchAge, setAiMatchAge] = useState('25');
  const [aiMatchDestination, setAiMatchDestination] = useState('');
  const [aiMatchResults, setAiMatchResults] = useState<any[] | null>(null);

  const [allServicesModalVisible, setAllServicesModalVisible] = useState(false);
  const [where2goModalVisible, setWhere2goModalVisible] = useState(false);
  const [localExplorers, setLocalExplorers] = useState(localHosts);
  const [w2gLikes, setW2gLikes] = useState<Record<string, number>>({});
  const [w2gLikedByUser, setW2gLikedByUser] = useState<Record<string, boolean>>({});
  const [allServicesTab, setAllServicesTab] = useState('All');
  const [allServicesSearch, setAllServicesSearch] = useState('');

  const [feedFilter, setFeedFilter] = useState('All');
  const [feedLikes, setFeedLikes] = useState<Record<string, number>>({});
  const [feedLikedByUser, setFeedLikedByUser] = useState<Record<string, boolean>>({});

  const [nearbySwipeIndex, setNearbySwipeIndex] = useState(0);
  const [connectedSolos, setConnectedSolos] = useState<Record<string, boolean>>({});
  const [joinedCommunityTrips, setJoinedCommunityTrips] = useState<Record<string, boolean>>({});

  // Create Group Modal states
  const [createGroupModalVisible, setCreateGroupModalVisible] = useState(false);
  const [createGroupDest, setCreateGroupDest] = useState('');
  const [createGroupDate, setCreateGroupDate] = useState('');
  const [createGroupBudget, setCreateGroupBudget] = useState('30000');
  const [createGroupType, setCreateGroupType] = useState('Mixed Trip');
  const [createGroupSlots, setCreateGroupSlots] = useState('4 open slots');
  const [createGroupImage] = useState('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80');

  // Additional filters
  const [aiMatchDate, setAiMatchDate] = useState('');
  const [interestFilter, setInterestFilter] = useState('All'); // 'All', 'Adventure', 'Relaxation', 'Cultural'
  const [onlyShowJoined, setOnlyShowJoined] = useState(false);

  // Dynamic filtering of groups
  const filteredGroups = travelGroups.filter((tg) => {
    if (aiMatchDestination && !tg.destination.toLowerCase().includes(aiMatchDestination.toLowerCase())) {
      return false;
    }
    if (aiMatchBudget) {
      const budgetNum = parseBudget(tg.budget);
      const targetBudget = parseInt(aiMatchBudget, 10);
      if (!isNaN(budgetNum) && !isNaN(targetBudget) && budgetNum > targetBudget) {
        return false;
      }
    }
    if (aiMatchDate && !tg.date.toLowerCase().includes(aiMatchDate.toLowerCase())) {
      return false;
    }
    if (interestFilter !== 'All') {
      if (interestFilter === 'Adventure' && !tg.adventureOk) return false;
      if (interestFilter === 'Relaxation' && !tg.budgetOk) return false;
      if (interestFilter === 'Cultural' && !tg.datesOk) return false;
    }
    if (onlyShowJoined && joinedGroupId !== tg.id) {
      return false;
    }
    return true;
  });

  const filteredSolos = soloTravelers.filter((st) => {
    if (aiMatchDestination && !st.destination.toLowerCase().includes(aiMatchDestination.toLowerCase())) {
      return false;
    }
    if (aiMatchBudget) {
      const budgetNum = parseBudget(st.budget);
      const targetBudget = parseInt(aiMatchBudget, 10);
      if (!isNaN(budgetNum) && !isNaN(targetBudget) && budgetNum > targetBudget) {
        return false;
      }
    }
    if (aiMatchDate && !st.dates.toLowerCase().includes(aiMatchDate.toLowerCase())) {
      return false;
    }
    if (verifiedOnly && !st.badges.includes('Verified')) {
      return false;
    }
    if (interestFilter !== 'All' && st.style !== interestFilter) {
      return false;
    }
    return true;
  });

  const filteredNearby = nearbyTravelers.filter((nb) => {
    if (aiMatchDestination && !nb.location.toLowerCase().includes(aiMatchDestination.toLowerCase())) {
      return false;
    }
    if (aiMatchBudget) {
      const budgetNum = parseBudget(nb.budget);
      const targetBudget = parseInt(aiMatchBudget, 10);
      if (!isNaN(budgetNum) && !isNaN(targetBudget) && budgetNum > targetBudget) {
        return false;
      }
    }
    return true;
  });

  // â”€â”€ EXPLORE STATE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [selectedOfferFilter, setSelectedOfferFilter] = useState('Popular');
  const [selectedHotelTab, setSelectedHotelTab] = useState('Luxury');
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [offersModalVisible, setOffersModalVisible] = useState(false);
  const [notifiedServices, setNotifiedServices] = useState<Record<string, boolean>>({});

  const [storyModalVisible, setStoryModalVisible] = useState(false);
  const [activeStory, setActiveStory] = useState<any>(null);

  // â”€â”€ FOREX CONVERSION HELPER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const ratesToUSD: Record<string, number> = {
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.78,
    INR: 83.5,
    AED: 3.67,
    THB: 36.8,
    SGD: 1.35,
  };

  const getConvertedForex = () => {
    const amt = parseFloat(forexAmount);
    if (isNaN(amt)) return '0.00';
    const amountInUSD = amt / ratesToUSD[forexFrom];
    const converted = amountInUSD * ratesToUSD[forexTo];
    return converted.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // â”€â”€ VISA CHECKER DYNAMIC STATUS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const getVisaStatus = (country: string) => {
    const norm = country.toLowerCase().trim();
    if (!norm) return null;
    if (norm.includes('thailand') || norm.includes('thai')) return { status: 'Visa Free', color: '#10B981', desc: 'Visa free access for up to 30 days for Indian citizens.' };
    if (norm.includes('maldives') || norm.includes('mald')) return { status: 'Visa Free', color: '#10B981', desc: '30 days stay free visa on arrival.' };
    if (norm.includes('france') || norm.includes('germany') || norm.includes('paris') || norm.includes('italy') || norm.includes('swiss') || norm.includes('europe')) return { status: 'Schengen Visa', color: '#EF4444', desc: 'Requires a standard Schengen Tourist Visa. Processing: 10-15 business days.' };
    if (norm.includes('uae') || norm.includes('dubai')) return { status: 'eVisa / VOA', color: '#F59E0B', desc: 'eVisa available instantly online or Visa on Arrival if holding US/UK/EU visa.' };
    if (norm.includes('singapore') || norm.includes('sg')) return { status: 'eVisa Required', color: '#F59E0B', desc: 'Pre-entry eVisa required through authorised agents. Processing: 3 days.' };
    if (norm.includes('japan')) return { status: 'eVisa / eVisa Waiver', color: '#F59E0B', desc: 'eVisa available for Indian tourists via simple online portal.' };
    if (norm.includes('usa') || norm.includes('uk') || norm.includes('america') || norm.includes('london')) return { status: 'Visa Required', color: '#EF4444', desc: 'Requires physical passport submission & consular interview.' };
    return { status: 'Visa Required', color: '#64748B', desc: 'Please consult standard visa guidelines for this destination.' };
  };

  // â”€â”€ LUCKY SPIN WHEEL SIMULATOR â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const triggerSpin = () => {
    if (spinInProgress) return;
    setSpinInProgress(true);
    setSpinResult(null);
    let currentSpin = 0;
    const interval = setInterval(() => {
      setSpinAngle((prev) => (prev + 30) % 360);
      currentSpin++;
      if (currentSpin >= 18) {
        clearInterval(interval);
        const winOptions = [
          { prize: 100, label: '100 Gozy Coins!' },
          { prize: 250, label: '250 Gozy Coins!' },
          { prize: 500, label: '500 Gozy Coins!' },
          { prize: 50, label: '50 Gozy Coins!' },
        ];
        const win = winOptions[Math.floor(Math.random() * winOptions.length)];
        setCoinsBalance((prev) => prev + win.prize);
        setSpinResult(`Congratulations! You won ${win.label}`);
        setSpinInProgress(false);
      }
    }, 80);
  };

  // â”€â”€ UNIVERSAL CART DETAILS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const mockCartPrices: Record<string, number> = {
    flights: 5400,
    hotels: 3200,
    food: 450,
    cabs: 680,
  };

  const getCartTotal = () => {
    return cartItems.reduce((acc, curr) => acc + (mockCartPrices[curr] || 0), 0);
  };

  const handleCartCheckout = async () => {
    const total = getCartTotal();
    if (total === 0) {
      Alert.alert('Empty Cart', 'Please add items to your Universal Cart first.');
      return;
    }
    if (walletBalance < total) {
      Alert.alert('Insufficient Balance', `Your cart total is ₹${total.toLocaleString('en-IN')} but your Gozy wallet balance is only ₹${walletBalance.toLocaleString('en-IN')}. Please add funds to proceed.`);
      return;
    }
    await addMoney(-total);
    setCartItems([]);
    Alert.alert('Universal Checkout Successful!', 'Combined travel bookings and food orders completed successfully in one single split-free transaction!');
  };

  // â”€â”€ ROUTING / GRID HANDLING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const handleServicePress = (item: typeof quickServices[0]) => {
    if (item.route.startsWith('modal:')) {
      const mode = item.route.split(':')[1];
      if (mode === 'forex') setForexModalVisible(true);
      else if (mode === 'visa') setVisaModalVisible(true);
      else if (mode === 'recharge') setRechargeModalVisible(true);
      else if (mode === 'services') setAllServicesModalVisible(true);
      else Alert.alert('Coming Soon', 'This module is currently in development.');
    } else {
      if (item.id === 'hotels') router.push('/(hotels)/hotels');
      else if (item.id === 'flights') router.push('/(travel)/(flights)/travel');
      else if (item.id === 'cabs') router.push('/(travel)/(cabs)/cab');
      else if (item.id === 'trains') router.push('/(travel)/(trains)/train');
      else if (item.id === 'bus') router.push('/(travel)/(buses)/busbooking');
      else if (item.id === 'movies' || item.id === 'events') router.push('/(movies)/movies');
      else if (item.id === 'shopping_srv') router.push('/shopping');
      else if (item.id === 'food_srv') router.push('/food');
      else Alert.alert('Coming Soon', 'This sub-module is under development.');
    }
  };

  // â”€â”€ TRIP ROOM SEND MESSAGE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const sendTripRoomMessage = (groupId: string) => {
    if (!chatInput.trim()) return;
    const newMsg = {
      id: Math.random().toString(),
      sender: 'You',
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setChatMessages((prev) => ({
      ...prev,
      [groupId]: [...(prev[groupId] || []), newMsg],
    }));
    setChatInput('');
  };

  // â”€â”€ TRIP ROOM ADD EXPENSE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const addTripExpense = (groupId: string) => {
    const amt = parseFloat(expenseAmount);
    if (!expenseTitle.trim() || isNaN(amt) || amt <= 0) {
      Alert.alert('Invalid Input', 'Please enter a valid title and positive amount.');
      return;
    }
    const newExp = {
      id: Math.random().toString(),
      title: expenseTitle,
      amount: amt,
      paidBy: 'You',
    };
    setGroupExpenses((prev) => ({
      ...prev,
      [groupId]: [...(prev[groupId] || []), newExp],
    }));
    setExpenseTitle('');
    setExpenseAmount('');
  };

  // â”€â”€ TRIP ROOM CAST VOTE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const castVote = (pollOptionKey: string) => {
    setPollsVotes((prev) => ({
      ...prev,
      [pollOptionKey]: (prev[pollOptionKey] || 0) + 1,
    }));
  };

  // â”€â”€ AI TRAVEL COMPANION MATCHMAKING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const runAiTravelMatch = () => {
    const numBudget = parseInt(aiMatchBudget, 10);
    const numAge = parseInt(aiMatchAge, 10);
    if (isNaN(numBudget) || isNaN(numAge)) {
      Alert.alert('Error', 'Please enter valid numbers for budget and age.');
      return;
    }

    const matchedGroups = travelGroups.filter((tg) => {
      const budgetClean = parseBudget(tg.budget);
      const destMatch = aiMatchDestination ? tg.destination.toLowerCase().includes(aiMatchDestination.toLowerCase()) : false;
      const budgetMatch = numBudget ? budgetClean <= numBudget : false;
      return destMatch || budgetMatch;
    });

    const matchedSolos = soloTravelers.filter((st) => {
      const destMatch = aiMatchDestination ? st.destination.toLowerCase().includes(aiMatchDestination.toLowerCase()) : false;
      const ageMatch = Math.abs(st.age - numAge) <= 4;
      return ageMatch && (aiMatchDestination ? destMatch : true);
    });

    setAiMatchResults([
      ...matchedGroups.map((g) => ({ ...g, matchType: 'Group' })),
      ...matchedSolos.map((s) => ({ ...s, matchType: 'Solo' })),
    ]);
  };

  // â”€â”€ DYNAMIC LIKES ON FEED â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const handleLikeFeed = (id: string) => {
    if (feedLikedByUser[id]) {
      setFeedLikedByUser((prev) => ({ ...prev, [id]: false }));
      setFeedLikes((prev) => ({ ...prev, [id]: (prev[id] || 0) - 1 }));
    } else {
      setFeedLikedByUser((prev) => ({ ...prev, [id]: true }));
      setFeedLikes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    }
  };

  // â”€â”€ TRAVEL CONNECT DYNAMIC LIST SETTERS HELPERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const addSoloProfile = () => {
    const newSolo = {
      id: 'st_' + Date.now(),
      name: 'You (Explorer)',
      age: 25,
      role: 'Travel Enthusiast',
      destination: aiMatchDestination || 'Flexible',
      style: interestFilter !== 'All' ? interestFilter : 'Adventure',
      match: '100% Owner',
      location: 'Current Location',
      dates: aiMatchDate || 'Flexible Dates',
      budget: `₹${(parseInt(aiMatchBudget) / 1000).toFixed(0)}K`,
      avatars: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
      badges: ['Verified', 'Premium Member']
    };
    setSoloTravelers([newSolo, ...soloTravelers]);
    Alert.alert('Profile Listed!', 'You have successfully listed yourself as a Solo Traveler seeking companions!');
  };

  const reloadNearby = () => {
    setNearbySwipeIndex(0);
    const newNearby = {
      id: 'nb_' + Date.now(),
      name: 'Rohan Mehta',
      age: 26,
      location: aiMatchDestination || 'Goa',
      lookingFor: 'Road trips & Cafe crawls',
      budget: '₹15K â€“ ₹20K',
      avatars: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80'
    };
    setNearbyTravelers([...nearbyTravelers, newNearby]);
  };

  const toggleJoinCommunityTrip = (tripId: string) => {
    const isJoined = joinedCommunityTrips[tripId] || false;
    setJoinedCommunityTrips((prev) => ({ ...prev, [tripId]: !isJoined }));
    
    setCommunityTrips((prev) => 
      prev.map((trip) => {
        if (trip.id === tripId) {
          return {
            ...trip,
            travelers: isJoined ? trip.travelers - 1 : trip.travelers + 1
          };
        }
        return trip;
      })
    );

    Alert.alert(
      isJoined ? 'Left Expedition' : 'Expedition Joined!',
      isJoined 
        ? 'You have successfully left the expedition.'
        : `Successfully joined expedition crew! Dynamic travelers count updated in real-time.`
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} onScroll={handleScroll} scrollEventThrottle={16}>
        
        {/* â”€â”€ 1. HEADER â”€â”€ */}
        <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) + 12 }]}>
          <View style={styles.headerLeft}>
            <Pressable onPress={() => Alert.alert('Profile Menu', 'Opening Gozy Profile Settings...')} hitSlop={12}>
              <MaterialCommunityIcons name="menu" size={28} color="#1E293B" />
            </Pressable>
            <Image
              source={require('@/assets/images/logo.svg')}
              style={{ width: 38, height: 38, borderRadius: 10, marginLeft: 8 }}
              contentFit="contain"
            />
          </View>
          <View style={styles.headerRight}>
            <Pressable style={styles.walletBadge} onPress={() => router.push('/(profile)/wallet')}>
              <MaterialCommunityIcons name="wallet-outline" size={16} color="#6F3DFF" />
              <Text style={styles.walletText}>₹{walletBalance.toLocaleString('en-IN')}</Text>
            </Pressable>
            <Pressable style={styles.notifBtn} onPress={() => router.push('/notifications')}>
              <MaterialCommunityIcons name="bell-outline" size={24} color="#1E293B" />
              <View style={styles.notifDot} />
            </Pressable>
          </View>
        </View>

        {/* â”€â”€ 2. SEARCH BAR OVERLAY TRIGGER â”€â”€ */}
        <Pressable style={styles.searchBar} onPress={() => setSearchModalVisible(true)}>
          <MaterialCommunityIcons name="magnify" size={22} color="#94A3B8" />
          <Text style={styles.searchPlaceholder}>Search flight status, hotels, foods, brands...</Text>
          <MaterialCommunityIcons name="microphone-outline" size={20} color="#94A3B8" />
        </Pressable>

        {/* â”€â”€ 3. QUICK SERVICES GRID (4x4) â”€â”€ */}
        <View style={styles.gridCard}>
          <View style={styles.gridRow}>
            {quickServices.map((item) => (
              <Pressable key={item.id} style={styles.gridItem} onPress={() => handleServicePress(item)}>
                <View style={[styles.gridIconCircle, { backgroundColor: item.color + '15' }]}>
                  <MaterialCommunityIcons name={item.icon as any} size={24} color={item.color} />
                </View>
                <Text style={styles.gridLabel} numberOfLines={1}>{item.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* â”€â”€ 4. EXCLUSIVE OFFERS SECTION â”€â”€ */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Exclusive Offers</Text>
            <Text style={styles.sectionSubtitle}>Swipe for copyable codes</Text>
          </View>
          <Pressable style={styles.viewAllBtn} onPress={() => setOffersModalVisible(true)}>
            <Text style={styles.viewAllText}>View All</Text>
            <MaterialCommunityIcons name="arrow-right" size={16} color="#6F3DFF" />
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.offersRow} snapToInterval={screenWidth * 0.82 + 12} decelerationRate="fast">
          {offers.map((o) => (
            <View key={o.id} style={[styles.offerCard, { borderColor: o.color }]}>
              <Image source={{ uri: o.image }} style={styles.offerCardImage} contentFit="cover" />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFillObject} />
              <View style={styles.offerBadge}>
                <Text style={styles.offerBadgeText}>{o.category}</Text>
              </View>
              <View style={styles.offerContent}>
                <Text style={styles.offerTitle}>{o.title}</Text>
                <View style={styles.couponRow}>
                  <Text style={styles.couponLabel}>USE CODE:</Text>
                  <Pressable style={styles.couponCopyBadge} onPress={() => {
                    Alert.alert('Promo Code Copied!', `Code "${o.code}" has been copied successfully.`);
                  }}>
                    <Text style={styles.couponCode}>{o.code}</Text>
                    <MaterialCommunityIcons name="content-copy" size={11} color="#FFF" style={{ marginLeft: 4 }} />
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* â”€â”€ 5. TRENDING NOW SECTION â”€â”€ */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Trending Now</Text>
            <Text style={styles.sectionSubtitle}>Where everyone is heading this season</Text>
          </View>
          <Pressable style={styles.viewAllBtn} onPress={() => setSearchModalVisible(true)}>
            <Text style={styles.viewAllText}>View All</Text>
            <MaterialCommunityIcons name="arrow-right" size={16} color="#6F3DFF" />
          </Pressable>
        </View>

        {/* Category filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterPillsRow}>
          {trendingPills.map((pill) => (
            <Pressable key={pill} style={[styles.filterPill, selectedOfferFilter === pill && styles.filterPillActive]} onPress={() => setSelectedOfferFilter(pill)}>
              <Text style={[styles.filterPillText, selectedOfferFilter === pill && styles.filterPillTextActive]}>{pill}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* 2x2 Grid of destinations */}
        <View style={styles.trendingGrid}>
          {(trendingData[selectedOfferFilter] || trendingData.Popular).map((item) => (
            <Pressable key={item.id} style={styles.trendingGridItem} onPress={() => Alert.alert(item.title, `Explore bookings and recommendations for ${item.title}`)}>
              <Image source={{ uri: item.image }} style={styles.trendingImage} contentFit="cover" />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFillObject} />
              <View style={styles.trendingContent}>
                <Text style={styles.trendingTitle}>{item.title}</Text>
                <Text style={styles.trendingSubtitle}>{item.subtitle}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* â”€â”€ 6. FLAGSHIP AIRLINES â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Flagship Airlines</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brandsScrollRow}>
          {airlineStores.map((a) => (
            <Pressable key={a.id} style={styles.airlineCard} onPress={() => router.push('/(travel)/(flights)/travel')}>
              <Image source={{ uri: a.image }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={StyleSheet.absoluteFillObject} />
              <View style={[styles.tailColorBadge, { backgroundColor: a.tailColor }]} />
              <Text style={styles.airlineCardName}>{a.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* â”€â”€ 7. FLAGSHIP HOTELS â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Flagship Hotel Partners</Text>
          <Pressable style={styles.viewAllBtn} onPress={() => router.push('/(hotels)/hotels')}>
            <Text style={styles.viewAllText}>View All</Text>
            <MaterialCommunityIcons name="arrow-right" size={16} color="#6F3DFF" />
          </Pressable>
        </View>
        <View style={styles.hotelsLayoutRow}>
          <Pressable style={styles.hotelLargeCard} onPress={() => router.push('/(hotels)/hotels')}>
            <Image source={{ uri: hotelStores[0].image }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFillObject} />
            <View style={[styles.hotelLogo, { backgroundColor: hotelStores[0].logoBg }]}>
              <Text style={[styles.hotelLogoText, { color: hotelStores[0].logoColor }]}>{hotelStores[0].logoText}</Text>
            </View>
            <Text style={styles.hotelLargeTitle}>{hotelStores[0].title}</Text>
          </Pressable>
          <View style={styles.hotelSmallCol}>
            {hotelStores.slice(1).map((h) => (
              <Pressable key={h.id} style={styles.hotelSmallCard} onPress={() => router.push('/(hotels)/hotels')}>
                <Image source={{ uri: h.image }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={StyleSheet.absoluteFillObject} />
                <View style={[styles.hotelSmallLogo, { backgroundColor: h.logoBg }]}>
                  <Text style={[styles.hotelSmallLogoText, { color: h.logoColor }]}>{h.logoText}</Text>
                </View>
                <Text style={styles.hotelSmallTitle}>{h.title}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* â”€â”€ 8. FASHION & TECH â”€â”€ */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Fashion & Tech Deals</Text>
            <Text style={styles.sectionSubtitle}>Handpicked items in Gozy Store</Text>
          </View>
          <Pressable style={styles.viewAllBtn} onPress={() => router.push('/shopping')}>
            <Text style={styles.viewAllText}>View All</Text>
            <MaterialCommunityIcons name="arrow-right" size={16} color="#6F3DFF" />
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productsScrollRow}>
          {products && products.slice(0, 6).map((item) => (
            <Pressable key={item.id} style={styles.productCard} onPress={() => router.push(`/product-detail?id=${item.id}`)}>
              <Image source={{ uri: item.image }} style={styles.productCardImage} contentFit="cover" />
              {item.badge && (
                <View style={styles.productBadge}>
                  <Text style={styles.productBadgeText}>{item.badge}</Text>
                </View>
              )}
              <View style={styles.productContent}>
                <Text style={styles.productBrand}>{item.brand}</Text>
                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                <View style={styles.productFooter}>
                  <Text style={styles.productPrice}>₹{item.price.toLocaleString('en-IN')}</Text>
                  <View style={styles.productRating}>
                    <MaterialCommunityIcons name="star" size={12} color="#F59E0B" />
                    <Text style={styles.productRatingText}>{item.rating.toFixed(1)}</Text>
                  </View>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        {/* â”€â”€ 9. MOVIES & EVENTS â”€â”€ */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Movies & Live Shows</Text>
            <Text style={styles.sectionSubtitle}>Trending tickets online</Text>
          </View>
          <Pressable style={styles.viewAllBtn} onPress={() => router.push('/(movies)/movies')}>
            <Text style={styles.viewAllText}>View All</Text>
            <MaterialCommunityIcons name="arrow-right" size={16} color="#6F3DFF" />
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productsScrollRow}>
          {events && events.slice(0, 6).map((item) => (
            <Pressable key={item.id} style={styles.eventCard} onPress={() => router.push('/(movies)/movies')}>
              <Image source={{ uri: item.image }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFillObject} />
              <View style={styles.eventBadge}>
                <Text style={styles.eventBadgeText}>{item.genre}</Text>
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.eventDetails} numberOfLines={1}>₹{item.price} • {item.venue.split(':')[0]}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        {/* â”€â”€ 10. WHAT'S NEW (STORIES) â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>What&apos;s New on Gozy</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storiesScrollRow}>
          {whatsNewStories.map((story) => (
            <Pressable key={story.id} style={styles.storyWrap} onPress={() => {
              setActiveStory(story);
              setStoryModalVisible(true);
            }}>
              <LinearGradient colors={['#8B5CF6', '#EC4899', '#EF4444']} style={styles.storyBorder}>
                <View style={styles.storyImageInner}>
                  <Image source={{ uri: story.img }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
                </View>
              </LinearGradient>
              <Text style={styles.storyLabel} numberOfLines={2}>{story.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* â”€â”€ 11. DISCOVER MORE â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Discover more than travel</Text>
        </View>
        <View style={styles.discoverRow}>
          <Pressable style={styles.discoverItem} onPress={() => setReferModalVisible(true)}>
            <MaterialCommunityIcons name="share-variant" size={26} color="#6F3DFF" />
            <Text style={styles.discoverLabel}>Refer &{'\n'}Earn</Text>
          </Pressable>
          <View style={styles.discoverDivider} />
          <Pressable style={styles.discoverItem} onPress={() => Alert.alert('PNR Status', 'Check PNR Status', [
            { text: 'Cancel' },
            { text: 'Check PNR', onPress: () => Alert.alert('Check PNR', 'Enter 10-digit PNR to trace your Indian Railways booking.') }
          ])}>
            <MaterialCommunityIcons name="train" size={26} color="#6F3DFF" />
            <Text style={styles.discoverLabel}>PNR{'\n'}Status</Text>
          </Pressable>
          <View style={styles.discoverDivider} />
          <Pressable style={styles.discoverItem} onPress={() => Alert.alert('Flight Status', 'Check Live Flight Tracker', [
            { text: 'Cancel' },
            { text: 'Check', onPress: () => Alert.alert('Live Tracker', 'Enter Airline Flight number (e.g. AI-101) to view status.') }
          ])}>
            <MaterialCommunityIcons name="airplane-takeoff" size={26} color="#6F3DFF" />
            <Text style={styles.discoverLabel}>Flight{'\n'}Status</Text>
          </Pressable>
        </View>

        {/* â”€â”€ 12. FOREX AD BANNER CARD â”€â”€ */}
        <Pressable style={styles.forexBannerAd} onPress={() => setForexModalVisible(true)}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80' }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
          <LinearGradient colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFillObject} />
          <View style={styles.forexAdBadge}><Text style={styles.forexAdBadgeText}>MMT FOREX</Text></View>
          <View style={styles.forexAdContent}>
            <Text style={styles.forexAdTitle}>Gozy Multi-Currency Forex Card</Text>
            <Text style={styles.forexAdSubtitle}>Zero Markups • Locked-in exchange rates • Free Delivery</Text>
          </View>
        </Pressable>

        {/* â”€â”€ 13. WHERE2GO â”€â”€ */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Where 2 Go</Text>
            <Text style={styles.sectionSubtitle}>Travel diaries and visual snapshots</Text>
          </View>
          <Pressable style={styles.viewAllBtn} onPress={() => setWhere2goModalVisible(true)}>
            <Text style={styles.viewAllText}>View All</Text>
            <MaterialCommunityIcons name="arrow-right" size={16} color="#6F3DFF" />
          </Pressable>
        </View>
        <View style={styles.where2GoContainer}>
          {allWhere2Go.map((item) => (
            <Pressable key={item.id} style={styles.w2gCard} onPress={() => Alert.alert(item.location, item.subtitle)}>
              <Image source={{ uri: item.image }} style={styles.w2gImage} contentFit="cover" />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={StyleSheet.absoluteFillObject} />
              <View style={styles.w2gTextContainer}>
                <Text style={styles.w2gLocation}>{item.location}</Text>
                <Text style={styles.w2gSubtitle}>{item.subtitle}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* â”€â”€ 14. TOP BRANDS â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🔥 Top Brands</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brandLogosScroll}>
          {topBrands.map((b) => (
            <Pressable key={b.id} style={styles.brandCircleWrap} onPress={() => router.push(`/shopping`)}>
              <View style={[styles.brandCircle, { backgroundColor: b.bgColor }]}>
                <Text style={[styles.brandLogoSymbol, { color: b.color }]}>{b.logoText}</Text>
              </View>
              <Text style={styles.brandCircleLabel}>{b.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* â”€â”€ 15. POPULAR FOOD CHAINS â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ðŸ½ Popular Food Chains</Text>
          <Pressable style={styles.viewAllBtn} onPress={() => router.push('/food')}>
            <Text style={styles.viewAllText}>Order Food</Text>
            <MaterialCommunityIcons name="arrow-right" size={16} color="#6F3DFF" />
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.foodChainsScroll}>
          {foodChains.map((fc) => (
            <View key={fc.id} style={styles.foodChainCard}>
              <Image source={{ uri: fc.image }} style={styles.foodChainImage} contentFit="cover" />
              <View style={styles.foodChainDetails}>
                <Text style={styles.foodChainName}>{fc.name}</Text>
                <Text style={styles.foodChainCuisine}>{fc.cuisine}</Text>
                <Pressable style={styles.orderNowBtn} onPress={() => Alert.alert('Ordering Online', `Connecting to nearest ${fc.name} kitchen...`)}>
                  <Text style={styles.orderNowBtnText}>Order Now</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* â”€â”€ 16. INTERNATIONAL DESTINATIONS â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>âœˆ International Destinations</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brandsScrollRow}>
          {intlDestinations.map((d) => (
            <Pressable key={d.id} style={styles.intlDestCard} onPress={() => Alert.alert(d.title, `Book all inclusive package to ${d.title}`)}>
              <Image source={{ uri: d.image }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFillObject} />
              <Text style={styles.intlDestTitle}>{d.title}</Text>
              <Text style={styles.intlDestSubtitle}>{d.subtitle}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* â”€â”€ 17. TOP HOTEL COLLECTIONS â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ðŸ¨ Top Hotel Collections</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterPillsRow}>
          {Object.keys(hotelCollections).map((tab) => (
            <Pressable key={tab} style={[styles.filterPill, selectedHotelTab === tab && styles.filterPillActive]} onPress={() => setSelectedHotelTab(tab)}>
              <Text style={[styles.filterPillText, selectedHotelTab === tab && styles.filterPillTextActive]}>{tab}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.hotelCollectionsList}>
          {(hotelCollections[selectedHotelTab] || hotelCollections.Luxury).map((hotel) => (
            <Pressable key={hotel.id} style={styles.hotelCollectionCard} onPress={() => router.push('/(hotels)/hotels')}>
              <Image source={{ uri: hotel.image }} style={styles.hotelColImage} contentFit="cover" />
              <View style={styles.hotelColDetails}>
                <View style={styles.hotelColHeader}>
                  <Text style={styles.hotelColName} numberOfLines={1}>{hotel.name}</Text>
                  <View style={styles.hotelColRating}>
                    <MaterialCommunityIcons name="star" size={14} color="#F59E0B" />
                    <Text style={styles.hotelColRatingText}>{hotel.rating}</Text>
                  </View>
                </View>
                <Text style={styles.hotelColLoc}>{hotel.location}</Text>
                <Text style={styles.hotelColPrice}>{hotel.price}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* â”€â”€ 18. AI ASSISTANT HUB â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🤖 AI Assistant Hub</Text>
        </View>
        <View style={styles.aiGrid}>
          {aiHubAssistants.map((assistant) => (
            <Pressable key={assistant.id} style={styles.aiGridCard} onPress={() => router.push('/(chatbot)/chatbot')}>
              <View style={styles.aiIconWrap}>
                <MaterialCommunityIcons name={assistant.icon as any} size={24} color="#6F3DFF" />
              </View>
              <Text style={styles.aiCardTitle}>{assistant.title}</Text>
              <Text style={styles.aiCardDesc}>{assistant.desc}</Text>
            </Pressable>
          ))}
        </View>

        {/* â”€â”€ 19. TRAVEL CONNECT OVERVIEW CARD â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>👥 Travel Connect</Text>
        </View>
        <Pressable style={styles.connectPromoCard} onPress={() => setConnectModalVisible(true)}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=700&q=80' }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
          <LinearGradient colors={['rgba(111,61,255,0.4)', 'rgba(0,0,0,0.92)']} style={StyleSheet.absoluteFillObject} />
          <View style={styles.connectPromoContent}>
            <View style={styles.connectPromoHeader}>
              <MaterialCommunityIcons name="earth" size={28} color="#FFF" />
              <Text style={styles.connectPromoTag}>Travel Connect</Text>
            </View>
            <Text style={styles.connectPromoTitle}>Meet Travelers Nearby</Text>
            <Text style={styles.connectPromoDesc}>
              âœ“ Find travel companions • Join verified groups{'\n'}
              âœ“ Share itineraries • Split expenses • Chat Together
            </Text>
            <View style={styles.connectPromoBtn}>
              <Text style={styles.connectPromoBtnText}>Join Travel Connect</Text>
              <MaterialCommunityIcons name="chevron-right" size={16} color="#6F3DFF" />
            </View>
          </View>
        </Pressable>

        {/* â”€â”€ 20. REWARDS & LOYALTY â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ðŸ† Rewards & Loyalty</Text>
        </View>
        <View style={styles.rewardsCard}>
          <View style={styles.rewardsHeader}>
            <View>
              <Text style={styles.rewardsBalanceLabel}>Gozy Coins Balance</Text>
              <View style={styles.rewardsCoinsRow}>
                <MaterialCommunityIcons name="database-check" size={26} color="#F59E0B" />
                <Text style={styles.rewardsBalanceValue}>{coinsBalance} Coins</Text>
              </View>
            </View>
            <Pressable style={styles.spinTriggerBtn} onPress={triggerSpin} disabled={spinInProgress}>
              <Text style={styles.spinTriggerText}>{spinInProgress ? 'Spinning...' : 'Lucky Spin'}</Text>
            </Pressable>
          </View>

          {/* Graphical Spin Wheel Mock */}
          <View style={styles.spinWheelContainer}>
            <View style={styles.spinWheelFrame}>
              <View style={[styles.spinWheelIndicator, { transform: [{ rotate: spinAngle + 'deg' }] }]}>
                <MaterialCommunityIcons name="compass-outline" size={80} color="#F59E0B" />
              </View>
              <View style={styles.wheelCenterPin} />
            </View>
            <Text style={styles.spinWheelHelp}>Spin the compass to win dynamic travel cash credits!</Text>
            {spinResult && (
              <View style={styles.spinResultBox}>
                <Text style={styles.spinResultText}>{spinResult}</Text>
              </View>
            )}
          </View>
        </View>

        {/* â”€â”€ 21. UNIVERSAL CART SHOWCASE â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🛒 Universal Cart Showcase</Text>
        </View>
        <View style={styles.cartCard}>
          <Text style={styles.cartTitle}>Universal Split-Free Cart</Text>
          <Text style={styles.cartSubtitle}>Add flights, hotels, cabs, and meals together for one checkout.</Text>
          
          <View style={styles.cartSelectorRow}>
            {Object.keys(mockCartPrices).map((item) => {
              const active = cartItems.includes(item);
              return (
                <Pressable key={item} style={[styles.cartSelectItem, active && styles.cartSelectItemActive]} onPress={() => {
                  if (active) {
                    setCartItems((prev) => prev.filter((i) => i !== item));
                  } else {
                    setCartItems((prev) => [...prev, item]);
                  }
                }}>
                  <MaterialCommunityIcons name={item === 'flights' ? 'airplane' : item === 'hotels' ? 'office-building' : item === 'food' ? 'silverware-fork-knife' : 'taxi'} size={18} color={active ? '#FFF' : '#6F3DFF'} />
                  <Text style={[styles.cartSelectLabel, active && styles.cartSelectLabelActive]}>
                    {item.toUpperCase()} (₹{mockCartPrices[item]})
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.cartTotalRow}>
            <View>
              <Text style={styles.cartTotalLabel}>Total Items: {cartItems.length}</Text>
              <Text style={styles.cartTotalVal}>₹{getCartTotal().toLocaleString('en-IN')}</Text>
            </View>
            <Pressable style={styles.cartCheckoutBtn} onPress={handleCartCheckout}>
              <Text style={styles.cartCheckoutText}>Checkout All Together</Text>
            </Pressable>
          </View>
        </View>

        {/* â”€â”€ 22. FUTURE SERVICES (COMING SOON) â”€â”€ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🎮 Entertainment & Future Hub</Text>
        </View>
        <View style={styles.gridCard}>
          <View style={styles.gridRow}>
            {futureServices.map((item) => {
              const isNotified = notifiedServices[item.id] || false;
              return (
                <Pressable key={item.id} style={styles.gridItem} onPress={() => {
                  if (item.id === 'more_fut') {
                    setAllServicesModalVisible(true);
                    return;
                  }
                  setNotifiedServices((prev) => ({ ...prev, [item.id]: !isNotified }));
                  Alert.alert('Notification Registered', isNotified ? `Unsubscribed from updates for ${item.label}` : `We will alert you as soon as ${item.label} goes live on Gozy!`);
                }}>
                  <View style={[styles.gridIconCircle, { backgroundColor: '#94A3B815' }]}>
                    <MaterialCommunityIcons name={item.icon as any} size={24} color="#64748B" />
                    <View style={styles.comingSoonBadge}><Text style={styles.comingSoonBadgeText}>SOON</Text></View>
                  </View>
                  <Text style={styles.gridLabel} numberOfLines={1}>{item.label}</Text>
                  {isNotified && (
                    <View style={styles.bellStatusDot}>
                      <MaterialCommunityIcons name="bell" size={10} color="#10B981" />
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* â”€â”€ 23. FOOTER PREMIUM CTA BANNER â”€â”€ */}
        <View style={styles.premiumBannerCard}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1436491865332-7a615061c443?w=500&q=80' }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
          <LinearGradient colors={['rgba(111,61,255,0.85)', 'rgba(0,132,255,0.85)']} style={StyleSheet.absoluteFillObject} />
          <Text style={styles.premiumTitle}>Unlock Gozy Elite VIP membership</Text>
          <Text style={styles.premiumSubtitle}>Free Airport Lounges • Multi-city flight offsets • Unlimited splits</Text>
          <Pressable style={styles.premiumBtn} onPress={() => Alert.alert('Gozy Elite', 'Unlock VIP Membership packages starting at ₹2,999/year')}>
            <Text style={styles.premiumBtnText}>Join Elite VIP</Text>
          </Pressable>
        </View>

      </ScrollView>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      {/* â”€â”€ STATEFUL MODAL overlays â”€â”€ */}

      {/* A. SEARCH MODAL */}
      <Modal visible={searchModalVisible} animationType="slide" onRequestClose={() => setSearchModalVisible(false)}>
        <View style={[styles.modalLayout, { paddingTop: insets.top }]}>
          <View style={styles.modalHeader}>
            <Pressable onPress={() => setSearchModalVisible(false)} style={styles.closeBtn}>
              <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
            </Pressable>
            <TextInput
              style={styles.modalSearchInput}
              placeholder="Search flight status, hotels, cities..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
          </View>

          <ScrollView style={styles.modalBody}>
            {searchQuery.trim() === '' ? (
              <View style={styles.searchPromptBox}>
                <Text style={styles.searchHeaderTitle}>Popular Searches</Text>
                {['Goa', 'Bali', 'Mumbai', 'McDonald\'s', 'Zara', 'Air India'].map((s) => (
                  <Pressable key={s} style={styles.searchHistoryItem} onPress={() => setSearchQuery(s)}>
                    <MaterialCommunityIcons name="history" size={20} color="#94A3B8" />
                    <Text style={styles.searchHistoryText}>{s}</Text>
                  </Pressable>
                ))}
              </View>
            ) : (
              <View style={styles.searchResultsBox}>
                <Text style={styles.searchHeaderTitle}>Matching Results</Text>
                
                {/* 1. Destinations */}
                {['Goa', 'Bali', 'Dubai', 'Thailand', 'Kashmir', 'Paris', 'Rome', 'Switzerland', 'Maldives', 'Australia', 'Kenya', 'Jammu'].filter((c) => c.toLowerCase().includes(searchQuery.toLowerCase())).map((c) => (
                  <Pressable key={c} style={styles.searchResultRow} onPress={() => {
                    setSearchModalVisible(false);
                    Alert.alert('Destination Selected', `Loading comprehensive travel guides for ${c}`);
                  }}>
                    <MaterialCommunityIcons name="map-marker" size={20} color="#6F3DFF" />
                    <Text style={styles.searchResultText}>{c} (Destination)</Text>
                  </Pressable>
                ))}

                {/* 2. Services */}
                {quickServices.filter((s) => s.label.toLowerCase().includes(searchQuery.toLowerCase())).map((s) => (
                  <Pressable key={s.id} style={styles.searchResultRow} onPress={() => {
                    setSearchModalVisible(false);
                    handleServicePress(s);
                  }}>
                    <MaterialCommunityIcons name={s.icon as any} size={20} color={s.color} />
                    <Text style={styles.searchResultText}>{s.label} (Service)</Text>
                  </Pressable>
                ))}

                {/* 3. Brands */}
                {topBrands.filter((b) => b.name.toLowerCase().includes(searchQuery.toLowerCase())).map((b) => (
                  <Pressable key={b.id} style={styles.searchResultRow} onPress={() => {
                    setSearchModalVisible(false);
                    router.push('/shopping');
                  }}>
                    <MaterialCommunityIcons name="tag-outline" size={20} color="#EC4899" />
                    <Text style={styles.searchResultText}>{b.name} (Brand Deal)</Text>
                  </Pressable>
                ))}

                {/* 4. Food Chains */}
                {foodChains.filter((fc) => fc.name.toLowerCase().includes(searchQuery.toLowerCase()) || fc.cuisine.toLowerCase().includes(searchQuery.toLowerCase())).map((fc) => (
                  <Pressable key={fc.id} style={styles.searchResultRow} onPress={() => {
                    setSearchModalVisible(false);
                    router.push('/food');
                  }}>
                    <MaterialCommunityIcons name="silverware-fork-knife" size={20} color="#F97316" />
                    <Text style={styles.searchResultText}>{fc.name} ({fc.cuisine})</Text>
                  </Pressable>
                ))}

                {/* 5. Hotels */}
                {Object.values(hotelCollections).flat().filter((h) => h.name.toLowerCase().includes(searchQuery.toLowerCase()) || h.location.toLowerCase().includes(searchQuery.toLowerCase())).map((h) => (
                  <Pressable key={h.id} style={styles.searchResultRow} onPress={() => {
                    setSearchModalVisible(false);
                    router.push('/(hotels)/hotels');
                  }}>
                    <MaterialCommunityIcons name="office-building" size={20} color="#0084FF" />
                    <Text style={styles.searchResultText}>{h.name} - {h.location} (Hotel)</Text>
                  </Pressable>
                ))}

                {/* 6. Products */}
                {products && products.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase())).map((p) => (
                  <Pressable key={p.id} style={styles.searchResultRow} onPress={() => {
                    setSearchModalVisible(false);
                    router.push(`/product-detail?id=${p.id}`);
                  }}>
                    <MaterialCommunityIcons name="shopping-outline" size={20} color="#8B5CF6" />
                    <Text style={styles.searchResultText}>{p.brand} {p.name} (Shop Deal)</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </ScrollView>
        </View>
      </Modal>

      {/* B. FOREX CALCULATOR MODAL */}
      <Modal visible={forexModalVisible} transparent animationType="fade" onRequestClose={() => setForexModalVisible(false)}>
        <View style={styles.modalOverlayCenter}>
          <View style={styles.modalOverlayContentCard}>
            <View style={styles.modalOverlayHeader}>
              <Text style={styles.modalOverlayTitle}>💱 Forex Exchange Calculator</Text>
              <Pressable onPress={() => setForexModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#1E293B" />
              </Pressable>
            </View>

            <View style={styles.forexInputGroup}>
              <Text style={styles.inputFieldLabel}>Amount</Text>
              <TextInput style={styles.forexTextInputField} keyboardType="numeric" value={forexAmount} onChangeText={setForexAmount} />
            </View>

            <View style={styles.forexCurrenciesPickers}>
              <View style={styles.forexPickerWrap}>
                <Text style={styles.inputFieldLabel}>From</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.currencyChips}>
                  {Object.keys(ratesToUSD).map((cur) => (
                    <Pressable key={cur} style={[styles.currencyChip, forexFrom === cur && styles.currencyChipActive]} onPress={() => setForexFrom(cur)}>
                      <Text style={[styles.currencyChipText, forexFrom === cur && styles.currencyChipTextActive]}>{cur}</Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>

              <Pressable style={styles.swapCurrenciesBtn} onPress={() => {
                const temp = forexFrom;
                setForexFrom(forexTo);
                setForexTo(temp);
              }}>
                <MaterialCommunityIcons name="swap-vertical" size={24} color="#6F3DFF" />
              </Pressable>

              <View style={styles.forexPickerWrap}>
                <Text style={styles.inputFieldLabel}>To</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.currencyChips}>
                  {Object.keys(ratesToUSD).map((cur) => (
                    <Pressable key={cur} style={[styles.currencyChip, forexTo === cur && styles.currencyChipActive]} onPress={() => setForexTo(cur)}>
                      <Text style={[styles.currencyChipText, forexTo === cur && styles.currencyChipTextActive]}>{cur}</Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            </View>

            <View style={styles.forexConversionResultBox}>
              <Text style={styles.forexConversionRateText}>1 {forexFrom} = {(ratesToUSD[forexTo] / ratesToUSD[forexFrom]).toFixed(4)} {forexTo}</Text>
              <Text style={styles.forexResultValue}>{forexAmount} {forexFrom} =</Text>
              <Text style={styles.forexFinalConvertedAmount}>{getConvertedForex()} {forexTo}</Text>
            </View>

            <Pressable style={styles.modalSubmitBtn} onPress={() => {
              setForexModalVisible(false);
              Alert.alert('Forex Exchange Booking', `Initiating Forex Exchange card transfer request for ${forexAmount} ${forexFrom} to ${forexTo}. Card delivered in 3-5 days!`);
            }}>
              <Text style={styles.modalSubmitBtnText}>Purchase / Load Forex Card</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* C. VISA CHECKER MODAL */}
      <Modal visible={visaModalVisible} transparent animationType="fade" onRequestClose={() => setVisaModalVisible(false)}>
        <View style={styles.modalOverlayCenter}>
          <View style={styles.modalOverlayContentCard}>
            <View style={styles.modalOverlayHeader}>
              <Text style={styles.modalOverlayTitle}>🛂 Visa Checker (Indian Passport)</Text>
              <Pressable onPress={() => setVisaModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#1E293B" />
              </Pressable>
            </View>

            <View style={styles.forexInputGroup}>
              <Text style={styles.inputFieldLabel}>Search Target Country</Text>
              <TextInput style={styles.forexTextInputField} placeholder="e.g. Thailand, France, Dubai, Singapore..." value={visaCountry} onChangeText={setVisaCountry} />
            </View>

            {getVisaStatus(visaCountry) ? (
              <View style={[styles.visaStatusBox, { borderColor: getVisaStatus(visaCountry)?.color }]}>
                <View style={[styles.visaStatusHeadingLine, { backgroundColor: getVisaStatus(visaCountry)?.color + '15' }]}>
                  <Text style={[styles.visaStatusTitle, { color: getVisaStatus(visaCountry)?.color }]}>
                    {getVisaStatus(visaCountry)?.status}
                  </Text>
                </View>
                <Text style={styles.visaStatusDesc}>{getVisaStatus(visaCountry)?.desc}</Text>
              </View>
            ) : (
              <View style={styles.visaPopularSuggestionsBox}>
                <Text style={styles.suggestionsTitle}>Popular Destinations</Text>
                {['Thailand', 'Maldives', 'France', 'UAE', 'Singapore'].map((c) => (
                  <Pressable key={c} style={styles.suggestionDestinationRow} onPress={() => setVisaCountry(c)}>
                    <Text style={styles.suggestionDestinationText}>{c}</Text>
                    <MaterialCommunityIcons name="chevron-right" size={16} color="#94A3B8" />
                  </Pressable>
                ))}
              </View>
            )}

            <Pressable style={styles.modalSubmitBtn} onPress={() => setVisaModalVisible(false)}>
              <Text style={styles.modalSubmitBtnText}>Done</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* D. MOBILE RECHARGE MODAL */}
      <Modal visible={rechargeModalVisible} transparent animationType="fade" onRequestClose={() => setRechargeModalVisible(false)}>
        <View style={styles.modalOverlayCenter}>
          <View style={styles.modalOverlayContentCard}>
            <View style={styles.modalOverlayHeader}>
              <Text style={styles.modalOverlayTitle}>📱 Mobile Recharge & Utility</Text>
              <Pressable onPress={() => setRechargeModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#1E293B" />
              </Pressable>
            </View>

            <View style={styles.forexInputGroup}>
              <Text style={styles.inputFieldLabel}>Phone Number</Text>
              <TextInput style={styles.forexTextInputField} keyboardType="phone-pad" maxLength={10} placeholder="Enter 10-digit mobile number" value={rechargePhone} onChangeText={setRechargePhone} />
            </View>

            <View style={styles.forexPickerWrap}>
              <Text style={styles.inputFieldLabel}>Operator</Text>
              <View style={styles.operatorRow}>
                {['Airtel', 'Jio', 'Vi'].map((op) => (
                  <Pressable key={op} style={[styles.operatorChip, rechargeOperator === op && styles.operatorChipActive]} onPress={() => setRechargeOperator(op)}>
                    <Text style={[styles.operatorChipText, rechargeOperator === op && styles.operatorChipTextActive]}>{op}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.forexPickerWrap}>
              <Text style={styles.inputFieldLabel}>Select Pack</Text>
              <ScrollView style={{ maxHeight: 150 }} nestedScrollEnabled>
                {[
                  { price: '239', data: '1.5GB/Day', validity: '28 Days' },
                  { price: '299', data: '2GB/Day', validity: '28 Days' },
                  { price: '479', data: '1.5GB/Day', validity: '56 Days' },
                  { price: '719', data: '2GB/Day', validity: '84 Days' },
                ].map((pack) => (
                  <Pressable key={pack.price} style={[styles.packItemRow, rechargeAmount === pack.price && styles.packItemRowActive]} onPress={() => setRechargeAmount(pack.price)}>
                    <View>
                      <Text style={styles.packDataText}>{pack.data} • {pack.validity}</Text>
                      <Text style={styles.packValidityText}>Operator: {rechargeOperator}</Text>
                    </View>
                    <Text style={styles.packPriceText}>₹{pack.price}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>

            <Pressable style={styles.modalSubmitBtn} onPress={async () => {
              if (rechargePhone.length !== 10) {
                Alert.alert('Error', 'Please enter a valid 10 digit mobile number.');
                return;
              }
              const cost = parseInt(rechargeAmount);
              if (walletBalance < cost) {
                Alert.alert('Insufficient Balance', 'Your wallet balance is low. Click Wallet to top up.');
                return;
              }
              await addMoney(-cost);
              setRechargeModalVisible(false);
              Alert.alert('Recharge Successful!', `Successfully recharged ₹${rechargeAmount} on number ${rechargePhone}. Updates will be sent via SMS.`);
            }}>
              <Text style={styles.modalSubmitBtnText}>Proceed to Recharge (₹{rechargeAmount})</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* E. REFER & EARN MODAL */}
      <Modal visible={referModalVisible} transparent animationType="fade" onRequestClose={() => setReferModalVisible(false)}>
        <View style={styles.modalOverlayCenter}>
          <View style={styles.modalOverlayContentCard}>
            <View style={styles.modalOverlayHeader}>
              <Text style={styles.modalOverlayTitle}>ðŸ¤ Invite Friends & Earn</Text>
              <Pressable onPress={() => setReferModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#1E293B" />
              </Pressable>
            </View>

            <View style={styles.referGiftHeader}>
              <MaterialCommunityIcons name="gift-outline" size={60} color="#F59E0B" />
              <Text style={styles.referGiftTitle}>Earn 500 Gozy Coins!</Text>
              <Text style={styles.referGiftDesc}>Get 500 Coins for every friend who registers using your referral code. They also get 500 Coins instantly!</Text>
            </View>

            <View style={styles.referralCodeBox}>
              <Text style={styles.referralCodeText}>GOZY500</Text>
              <Pressable style={styles.copyReferralBtn} onPress={() => {
                Alert.alert('Referral Code Copied!', 'Copying "GOZY500" code to clipboard simulated.');
              }}>
                <Text style={styles.copyReferralText}>COPY</Text>
              </Pressable>
            </View>

            <Pressable style={styles.modalSubmitBtn} onPress={() => {
              setReferModalVisible(false);
              Alert.alert('Shared successfully!', 'Inviting your contacts checklist.');
            }}>
              <Text style={styles.modalSubmitBtnText}>Share Invitation Link</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* F. OFFERS VIEW ALL MODAL */}
      <Modal visible={offersModalVisible} animationType="slide" onRequestClose={() => setOffersModalVisible(false)}>
        <View style={[styles.modalLayout, { paddingTop: insets.top }]}>
          <View style={styles.modalHeader}>
            <Pressable onPress={() => setOffersModalVisible(false)} style={styles.closeBtn}>
              <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
            </Pressable>
            <Text style={styles.modalTitleText}>All Exclusive Offers</Text>
          </View>
          <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
            {offers.map((o) => (
              <View key={o.id} style={[styles.offerCardList, { borderColor: o.color }]}>
                <Image source={{ uri: o.image }} style={styles.offerCardListImage} contentFit="cover" />
                <View style={styles.offerCardListContent}>
                  <Text style={[styles.offerBadgeTextInline, { color: o.color }]}>{o.category}</Text>
                  <Text style={styles.offerCardListTitle}>{o.title}</Text>
                  <View style={styles.couponRowInline}>
                    <Text style={styles.couponCodeTextInline}>PROMO: {o.code}</Text>
                    <Pressable style={styles.copyBadgeInline} onPress={() => Alert.alert('Promo Code Copied!', `Code ${o.code} copied.`)}>
                      <Text style={styles.copyBadgeTextInline}>COPY</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </Modal>

      {/* G. WHAT'S NEW STORY DETAIL MODAL */}
      <Modal visible={storyModalVisible} transparent animationType="fade" onRequestClose={() => setStoryModalVisible(false)}>
        <View style={styles.storyDetailOverlay}>
          <View style={styles.storyDetailContent}>
            {activeStory && (
              <>
                <Image source={{ uri: activeStory.img }} style={styles.storyDetailImg} contentFit="cover" />
                <LinearGradient colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(0,0,0,0.9)']} style={StyleSheet.absoluteFillObject} />
                
                <View style={styles.storyDetailHeader}>
                  <Text style={styles.storyDetailTitle}>Gozy Features</Text>
                  <Pressable onPress={() => setStoryModalVisible(false)} hitSlop={12}>
                    <MaterialCommunityIcons name="close" size={28} color="#FFF" />
                  </Pressable>
                </View>

                <View style={styles.storyDetailFooter}>
                  <Text style={styles.storyDetailLabel}>{activeStory.label}</Text>
                  <Pressable style={styles.storyDetailCTA} onPress={() => {
                    setStoryModalVisible(false);
                    Alert.alert('Subscribing', 'Registering interest in this feature...');
                  }}>
                    <Text style={styles.storyDetailCTAText}>Learn More</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* H. ALL SERVICES MODAL */}
      <Modal visible={allServicesModalVisible} animationType="slide" onRequestClose={() => setAllServicesModalVisible(false)}>
        <View style={[styles.modalLayout, { paddingTop: insets.top, backgroundColor: '#F8FAFC' }]}>
          <View style={styles.modalHeader}>
            <Pressable onPress={() => setAllServicesModalVisible(false)} style={styles.closeBtn}>
              <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
            </Pressable>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.modalTitleText}>All Gozy Services</Text>
              <Text style={{ fontSize: 10, color: '#64748B' }}>Discover active & coming soon features</Text>
            </View>
          </View>

          <View style={{ paddingHorizontal: 16, marginTop: 8 }}>
            <TextInput
              style={styles.modalSearchInput}
              placeholder="Search services (e.g. Flight, Food, EV...)"
              value={allServicesSearch}
              onChangeText={setAllServicesSearch}
            />
          </View>

          {/* Category tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.filterPillsRow, { paddingHorizontal: 16, marginVertical: 10 }]}>
            {['All', 'Travel', 'Lifestyle', 'Utilities', 'Future'].map((tab) => (
              <Pressable key={tab} style={[styles.filterPill, allServicesTab === tab && styles.filterPillActive]} onPress={() => setAllServicesTab(tab)}>
                <Text style={[styles.filterPillText, allServicesTab === tab && styles.filterPillTextActive]}>{tab}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <ScrollView contentContainerStyle={{ padding: 16, gap: 20 }}>
            {[
              {
                title: 'âœˆ Travel Channels',
                items: [
                  { id: 'flights', label: 'Flights', icon: 'airplane', color: '#0084FF', route: '/(travel)/(flights)/travel', active: true },
                  { id: 'hotels', label: 'Hotels', icon: 'office-building', color: '#0084FF', route: '/(hotels)/hotels', active: true },
                  { id: 'trains', label: 'Trains', icon: 'train', color: '#0084FF', route: '/(travel)/(trains)/train', active: true },
                  { id: 'bus', label: 'Bus', icon: 'bus', color: '#0084FF', route: '/(travel)/(buses)/busbooking', active: true },
                  { id: 'cabs', label: 'Cabs', icon: 'taxi', color: '#0084FF', route: '/(travel)/(cabs)/cab', active: true },
                  { id: 'visa', label: 'Visa Checker', icon: 'passport', color: '#3B82F6', route: 'modal:visa', active: true },
                  { id: 'forex', label: 'Forex Exchange', icon: 'currency-usd', color: '#10B981', route: 'modal:forex', active: true },
                  { id: 'insurance', label: 'Insurance', icon: 'shield-check-outline', color: '#10B981', route: 'modal:insurance', active: true },
                ],
                category: 'Travel',
              },
              {
                title: '🎬 Entertainment & Lifestyle',
                items: [
                  { id: 'movies', label: 'Movies', icon: 'movie-open', color: '#E11D48', route: '/(movies)/movies', active: true },
                  { id: 'events', label: 'Events', icon: 'ticket-outline', color: '#7C3AED', route: '/(movies)/movies', active: true },
                  { id: 'reels_srv', label: 'Reels', icon: 'play-circle-outline', color: '#EC4899', route: '/(reels)/reels', active: true },
                  { id: 'shopping_srv', label: 'Shopping', icon: 'shopping', color: '#EC4899', route: '/shopping', active: true },
                  { id: 'food_srv', label: 'Food Delivery', icon: 'silverware-fork-knife', color: '#F97316', route: '/food', active: true },
                  { id: 'gift', label: 'Gift Cards', icon: 'gift-outline', color: '#EC4899', route: 'modal:gift', active: false },
                ],
                category: 'Lifestyle',
              },
              {
                title: '💳 Utilities & Finance',
                items: [
                  { id: 'recharge', label: 'Mobile Recharge', icon: 'cellphone', color: '#3B82F6', route: 'modal:recharge', active: true },
                  { id: 'bills', label: 'Bill Payments', icon: 'file-document-outline', color: '#64748B', route: 'coming_soon', active: false },
                  { id: 'credit', label: 'Credit Score', icon: 'speedometer', color: '#64748B', route: 'coming_soon', active: false },
                ],
                category: 'Utilities',
              },
              {
                title: '🤖 Future Hyper-local Hub (Coming Soon)',
                items: [
                  { id: 'health', label: 'Healthcare', icon: 'heart-pulse', color: '#64748B', route: 'coming_soon', active: false },
                  { id: 'edu', label: 'Education', icon: 'school', color: '#64748B', route: 'coming_soon', active: false },
                  { id: 'ev', label: 'EV Charging', icon: 'ev-station', color: '#64748B', route: 'coming_soon', active: false },
                  { id: 'doc_book', label: 'Doctor Booking', icon: 'account-plus', color: '#64748B', route: 'coming_soon', active: false },
                  { id: 'pharmacy', label: 'Pharmacy', icon: 'pill', color: '#64748B', route: 'coming_soon', active: false },
                  { id: 'finance_fut', label: 'Finance Hub', icon: 'bank', color: '#64748B', route: 'coming_soon', active: false },
                ],
                category: 'Future',
              },
            ].map((sec) => {
              const filteredItems = sec.items.filter((item) => {
                const matchTab = allServicesTab === 'All' || sec.category === allServicesTab;
                const matchSearch = item.label.toLowerCase().includes(allServicesSearch.toLowerCase());
                return matchTab && matchSearch;
              });

              if (filteredItems.length === 0) return null;

              return (
                <View key={sec.title} style={styles.gridCard}>
                  <Text style={[styles.sectionTitle, { fontSize: 13, marginBottom: 10, paddingHorizontal: 4 }]}>{sec.title}</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                    {filteredItems.map((item) => {
                      const isNotified = notifiedServices[item.id] || false;
                      return (
                        <Pressable
                          key={item.id}
                          style={{ width: '22%', alignItems: 'center', marginBottom: 12 }}
                          onPress={() => {
                            if (item.active) {
                              setAllServicesModalVisible(false);
                              handleServicePress(item as any);
                            } else {
                              setNotifiedServices((prev) => ({ ...prev, [item.id]: !isNotified }));
                              Alert.alert('Subscribed!', `We will alert you as soon as ${item.label} goes live on Gozy!`);
                            }
                          }}
                        >
                          <View style={[{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: item.color + '15' }]}>
                            <MaterialCommunityIcons name={item.icon as any} size={22} color={item.active ? item.color : '#94A3B8'} />
                            {!item.active && (
                              <View style={styles.comingSoonBadge}>
                                <Text style={styles.comingSoonBadgeText}>SOON</Text>
                              </View>
                            )}
                          </View>
                          <Text style={{ fontSize: 9.5, fontWeight: '700', color: '#334155', textAlign: 'center', marginTop: 4 }} numberOfLines={1}>
                            {item.label}
                          </Text>
                          {isNotified && (
                            <View style={styles.bellStatusDot}>
                              <MaterialCommunityIcons name="bell" size={10} color="#10B981" />
                            </View>
                          )}
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </Modal>

      {/* I. WHERE 2 GO VISUAL DIARIES MODAL */}
      <Modal visible={where2goModalVisible} animationType="slide" onRequestClose={() => setWhere2goModalVisible(false)}>
        <View style={[styles.modalLayout, { paddingTop: insets.top, backgroundColor: '#F8FAFC' }]}>
          <View style={styles.modalHeader}>
            <Pressable onPress={() => setWhere2goModalVisible(false)} style={styles.closeBtn}>
              <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
            </Pressable>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.modalTitleText}>Where 2 Go Diaries</Text>
              <Text style={{ fontSize: 10, color: '#64748B' }}>Visual snapshots & curated itineraries</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
            {allWhere2Go.map((item) => {
              const liked = w2gLikedByUser[item.id] || false;
              const likeCount = (w2gLikes[item.id] || 0) + (liked ? 1 : 0) + 120;
              return (
                <View key={item.id} style={{ backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#F1F5F9' }}>
                  <Image source={{ uri: item.image }} style={{ width: '100%', height: 180 }} contentFit="cover" />
                  <View style={{ padding: 14 }}>
                    <Text style={{ fontSize: 14, fontWeight: '900', color: '#1E293B' }}>{item.location}</Text>
                    <Text style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>{item.subtitle}</Text>
                    <Text style={{ fontSize: 10, color: '#94A3B8', marginTop: 6, lineHeight: 14 }}>
                      Curated travel secrets, top hotels, local cuisine recommendations, and verified explorer reviews. Tapped and selected by 500+ Indian backpackers this week.
                    </Text>
                    
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, borderTopWidth: 1, borderColor: '#F1F5F9', paddingTop: 10 }}>
                      <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }} onPress={() => {
                        setW2gLikedByUser((prev) => ({ ...prev, [item.id]: !liked }));
                        setW2gLikes((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + (liked ? -1 : 1) }));
                      }}>
                        <MaterialCommunityIcons name={liked ? "heart" : "heart-outline"} size={18} color={liked ? "#EF4444" : "#64748B"} />
                        <Text style={{ fontSize: 11, color: '#64748B', fontWeight: '800' }}>{likeCount} Likes</Text>
                      </Pressable>

                      <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }} onPress={() => {
                        Alert.alert('Itinerary Selected', `Do you want to import ${item.location} visual itinerary into AI Trip Planner?`, [
                          { text: 'Cancel' },
                          { text: 'Import', onPress: () => {
                            setWhere2goModalVisible(false);
                            setAiMatchDestination(item.location);
                            setConnectModalVisible(true);
                            Alert.alert('Imported!', `Destination filter set to ${item.location} in Travel Connect.`);
                          }}
                        ]);
                      }}>
                        <MaterialCommunityIcons name="cloud-download-outline" size={18} color="#6F3DFF" />
                        <Text style={{ fontSize: 11, color: '#6F3DFF', fontWeight: '800' }}>Import itinerary</Text>
                      </Pressable>
                    </View>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </Modal>

      {/* 👥👥 TRAVEL CONNECT SCREEN (FULL PAGE MODAL OVERLAY) 👥👥 */}
      <Modal visible={connectModalVisible} animationType="slide" onRequestClose={() => setConnectModalVisible(false)}>
        <View style={[styles.modalLayout, { paddingTop: insets.top, backgroundColor: '#F8FAFC' }]}>
          
          {/* HEADER BAR */}
          <View style={styles.connectModalHeader}>
            <Pressable onPress={() => setConnectModalVisible(false)} hitSlop={12} style={styles.closeBtn}>
              <MaterialCommunityIcons name="close" size={26} color="#1E293B" />
            </Pressable>
            <View>
              <Text style={styles.connectHeaderTitle}>Travel Connect</Text>
              <Text style={styles.connectHeaderSubtitle}>Explore together. Travel smarter.</Text>
            </View>
            <View style={styles.coinsCounterBadge}>
              <MaterialCommunityIcons name="database-check" size={16} color="#F59E0B" />
              <Text style={styles.coinsCounterText}>{coinsBalance}</Text>
            </View>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
            
            {/* HERO BANNER CARD */}
            <View style={styles.connectHeroBanner}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=800&q=80' }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
              <LinearGradient colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFillObject} />
              <View style={styles.connectHeroContent}>
                <Text style={styles.connectHeroTitle}>Find Travel Companions Nearby</Text>
                <Text style={styles.connectHeroDesc}>
                  âœ“ Join verified community groups{'\n'}
                  âœ“ Calculate compatibility match scores{'\n'}
                  âœ“ Track split ledgers & interactive polls
                </Text>
              </View>
            </View>

            {/* CONNECT STATE SEARCH & FILTERS BAR */}
            <View style={styles.connectSearchFilterBox}>
              {/* Form Row 1: Destination & Budget */}
              <View style={styles.connectSearchFormRow}>
                <View style={styles.connectSearchFieldWrap}>
                  <Text style={styles.connectSearchLabel}>Destination</Text>
                  <TextInput style={styles.connectSearchInput} placeholder="e.g. Bali" value={aiMatchDestination} onChangeText={setAiMatchDestination} />
                </View>
                <View style={styles.connectSearchFieldWrap}>
                  <Text style={styles.connectSearchLabel}>Max Budget (₹)</Text>
                  <TextInput style={styles.connectSearchInput} keyboardType="numeric" placeholder="e.g. 30000" value={aiMatchBudget} onChangeText={setAiMatchBudget} />
                </View>
              </View>

              {/* Form Row 2: Travel Date & Interest filter */}
              <View style={[styles.connectSearchFormRow, { marginTop: 8 }]}>
                <View style={styles.connectSearchFieldWrap}>
                  <Text style={styles.connectSearchLabel}>Travel Month / Date</Text>
                  <TextInput style={styles.connectSearchInput} placeholder="e.g. Feb or 18 Feb" value={aiMatchDate} onChangeText={setAiMatchDate} />
                </View>
                <View style={styles.connectSearchFieldWrap}>
                  <Text style={styles.connectSearchLabel}>Interest Style</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 2 }}>
                    {['All', 'Adventure', 'Relaxation', 'Cultural'].map((styleName) => (
                      <Pressable 
                        key={styleName} 
                        style={[styles.interestMiniChip, interestFilter === styleName && styles.interestMiniChipActive]} 
                        onPress={() => setInterestFilter(styleName)}
                      >
                        <Text style={[styles.interestMiniChipText, interestFilter === styleName && styles.interestMiniChipTextActive]}>
                          {styleName}
                        </Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
              </View>

              {/* Toggles and Create Button Row */}
              <View style={styles.connectFilterRow}>
                <View style={{ gap: 6 }}>
                  <View style={styles.toggleRowWrap}>
                    <Text style={styles.toggleText}>Verified Only</Text>
                    <Switch 
                      value={verifiedOnly} 
                      onValueChange={setVerifiedOnly} 
                      trackColor={{ false: '#E2E8F0', true: '#C084FC' }} 
                      thumbColor={verifiedOnly ? '#6F3DFF' : '#94A3B8'} 
                    />
                  </View>
                  <View style={styles.toggleRowWrap}>
                    <Text style={styles.toggleText}>Joined Crew Only</Text>
                    <Switch 
                      value={onlyShowJoined} 
                      onValueChange={setOnlyShowJoined} 
                      trackColor={{ false: '#E2E8F0', true: '#C084FC' }} 
                      thumbColor={onlyShowJoined ? '#6F3DFF' : '#94A3B8'} 
                    />
                  </View>
                </View>

                <Pressable style={styles.createGroupBtn} onPress={() => setCreateGroupModalVisible(true)}>
                  <MaterialCommunityIcons name="plus" size={16} color="#FFF" />
                  <Text style={styles.createGroupText}>Create Group</Text>
                </Pressable>
              </View>
            </View>

            {/* QUICK LINKS ROW */}
            <View style={styles.quickLinksRow}>
              <Pressable style={styles.quickLinkItem} onPress={() => setCreateGroupModalVisible(true)}>
                <MaterialCommunityIcons name="account-group-outline" size={20} color="#6F3DFF" />
                <Text style={styles.quickLinkLabel}>Create Crew</Text>
              </Pressable>
              <Pressable style={styles.quickLinkItem} onPress={() => setOnlyShowJoined(!onlyShowJoined)}>
                <MaterialCommunityIcons name={onlyShowJoined ? "eye" : "eye-off"} size={20} color="#6F3DFF" />
                <Text style={styles.quickLinkLabel}>{onlyShowJoined ? "Show All" : "My Rooms"}</Text>
              </Pressable>
              <Pressable style={styles.quickLinkItem} onPress={() => {
                setCoinsBalance(coinsBalance + 100);
                Alert.alert("Daily Check-in", "You claimed 100 Gozy Coins!");
              }}>
                <MaterialCommunityIcons name="gift-outline" size={20} color="#6F3DFF" />
                <Text style={styles.quickLinkLabel}>Claim 100</Text>
              </Pressable>
              <Pressable style={styles.quickLinkItem} onPress={() => {
                setConnectModalVisible(false);
                setForexModalVisible(true);
              }}>
                <MaterialCommunityIcons name="currency-usd" size={20} color="#6F3DFF" />
                <Text style={styles.quickLinkLabel}>Get Forex</Text>
              </Pressable>
            </View>

            {/* TAB SELECTOR SHEET SWITCHER */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.connectTabsScrollRow}>
              {travelConnectTabs.map((tab) => (
                <Pressable key={tab} style={[styles.connectTabBtn, selectedConnectTab === tab && styles.connectTabBtnActive]} onPress={() => setSelectedConnectTab(tab)}>
                  <Text style={[styles.connectTabBtnText, selectedConnectTab === tab && styles.connectTabBtnTextActive]}>{tab}</Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* TAB CONTENTS GRID LISTS */}

            {/* 1. TRAVEL GROUPS TAB */}
            {selectedConnectTab === 'Travel Groups' && (
              <View style={styles.connectTabContent}>
                {filteredGroups.map((tg) => {
                  const joined = joinedGroupId === tg.id;
                  return (
                    <View key={tg.id} style={styles.groupCard}>
                      <Image source={{ uri: tg.image }} style={styles.groupCardImg} contentFit="cover" />
                      <View style={styles.groupCardContent}>
                        <View style={styles.groupHeaderRow}>
                          <Text style={styles.groupDestName}>{tg.destination}</Text>
                          <View style={styles.compatBadge}>
                            <Text style={styles.compatBadgeText}>{tg.match}</Text>
                          </View>
                        </View>
                        <Text style={styles.groupMetaText}>📅 {tg.date}  •  💰 Budget: {tg.budget}</Text>
                        <Text style={styles.groupSlotsText}>Slots: {tg.slots}</Text>

                        {/* Compatibility checklist items */}
                        <View style={styles.compatChecksRow}>
                          <Text style={styles.compatCheckItem}>{tg.budgetOk ? 'âœ“ Budget Match' : 'âœ— Budget Match'}</Text>
                          <Text style={styles.compatCheckItem}>{tg.datesOk ? 'âœ“ Date Match' : 'âœ— Date Match'}</Text>
                          <Text style={styles.compatCheckItem}>{tg.adventureOk ? 'âœ“ Style Match' : 'âœ— Style Match'}</Text>
                        </View>

                        {/* Avatars */}
                        <View style={styles.avatarsRow}>
                          {tg.avatars.map((av, index) => (
                            <Image key={index} source={{ uri: av }} style={[styles.avatarRing, { marginLeft: index > 0 ? -10 : 0 }]} contentFit="cover" />
                          ))}
                        </View>

                        <View style={styles.groupActionsRow}>
                          <Pressable style={[styles.joinGroupButton, joined && styles.joinedGroupButton]} onPress={() => {
                            if (joined) {
                              setJoinedGroupId(null);
                            } else {
                              setJoinedGroupId(tg.id);
                              Alert.alert('Group Joined Successfully!', `You are now a member of ${tg.destination} travel crew. Group Trip Room chat & splits ledger unlocked!`);
                            }
                          }}>
                            <Text style={styles.joinGroupBtnText}>{joined ? 'Leave Group' : 'Join Crew'}</Text>
                          </Pressable>

                          {joined && (
                            <Pressable style={styles.tripRoomBtn} onPress={() => {
                              setTripRoomTab('Chat');
                              // Modal opens
                            }}>
                              <MaterialCommunityIcons name="chat-processing-outline" size={18} color="#FFF" />
                              <Text style={styles.tripRoomBtnText}>Trip Room</Text>
                            </Pressable>
                          )}
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}

            {/* 2. SOLO TRAVELERS TAB */}
            {selectedConnectTab === 'Solo Travelers' && (
              <View style={styles.connectTabContent}>
                <Pressable style={[styles.createGroupBtn, { marginBottom: 12, alignSelf: 'stretch', justifyContent: 'center' }]} onPress={addSoloProfile}>
                  <MaterialCommunityIcons name="account-plus-outline" size={16} color="#FFF" />
                  <Text style={[styles.createGroupText, { fontSize: 11 }]}>List Yourself as Solo Companion</Text>
                </Pressable>
                {filteredSolos.map((st) => {
                  const connected = connectedSolos[st.id] || false;
                  return (
                    <View key={st.id} style={styles.soloCard}>
                      <Image source={{ uri: st.avatars }} style={styles.soloAvatar} contentFit="cover" />
                      <View style={styles.soloDetails}>
                        <View style={styles.soloHeaderRow}>
                          <Text style={styles.soloName}>{st.name}, {st.age}</Text>
                          <Text style={styles.soloStyleTag}>{st.style}</Text>
                        </View>
                        <Text style={styles.soloSubText}>ðŸ“ Currently in: {st.location}</Text>
                        <Text style={styles.soloSubText}>âœˆ Planning: {st.destination}</Text>
                        <Text style={styles.soloSubText}>💰 Budget: {st.budget}</Text>

                        <View style={styles.soloBadgesRow}>
                          {st.badges.map((badge, bIdx) => (
                            <View key={bIdx} style={styles.soloBadgeWrapper}>
                              <Text style={styles.soloBadgeText}>{badge === 'Verified' ? 'â­ Verified' : badge}</Text>
                            </View>
                          ))}
                        </View>

                        <Pressable style={[styles.connectSoloBtn, connected && styles.connectedSoloBtn]} onPress={() => {
                          setConnectedSolos((prev) => ({ ...prev, [st.id]: !connected }));
                          if (!connected) {
                            Alert.alert('Connection Requested', `Invite sent to ${st.name}! You will receive a notification once they accept.`);
                          }
                        }}>
                          <Text style={styles.connectSoloBtnText}>{connected ? 'Connected (Cancel)' : 'Connect Companion'}</Text>
                        </Pressable>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}

            {/* 3. NEARBY TRAVELERS SWIPE CARDS TAB */}
            {selectedConnectTab === 'Nearby Travelers' && (
              <View style={styles.connectTabContent}>
                {nearbySwipeIndex < filteredNearby.length ? (
                  <View style={styles.tinderSwipeCard}>
                    <Image source={{ uri: filteredNearby[nearbySwipeIndex].avatars }} style={styles.tinderSwipeImage} contentFit="cover" />
                    <LinearGradient colors={['transparent', 'rgba(0,0,0,0.9)']} style={StyleSheet.absoluteFillObject} />
                    <View style={styles.tinderSwipeContent}>
                      <Text style={styles.tinderSwipeName}>{filteredNearby[nearbySwipeIndex].name}, {filteredNearby[nearbySwipeIndex].age}</Text>
                      <Text style={styles.tinderSwipeDetails}>ðŸ“ In {filteredNearby[nearbySwipeIndex].location} • Looking for: {filteredNearby[nearbySwipeIndex].lookingFor}</Text>
                      <Text style={styles.tinderSwipeDetails}>💰 Travel Budget: {filteredNearby[nearbySwipeIndex].budget}</Text>

                      <View style={styles.tinderSwipeButtons}>
                        <Pressable style={[styles.tinderSwipeBtn, { backgroundColor: '#EF4444' }]} onPress={() => {
                          setNearbySwipeIndex((prev) => prev + 1);
                        }}>
                          <MaterialCommunityIcons name="close" size={24} color="#FFF" />
                        </Pressable>
                        <Pressable style={[styles.tinderSwipeBtn, { backgroundColor: '#10B981' }]} onPress={() => {
                          Alert.alert('It\'s a Match!', `You requested a connection with ${filteredNearby[nearbySwipeIndex].name}!`);
                          setNearbySwipeIndex((prev) => prev + 1);
                        }}>
                          <MaterialCommunityIcons name="heart" size={24} color="#FFF" />
                        </Pressable>
                      </View>
                    </View>
                  </View>
                ) : (
                  <View style={styles.emptySwipeBox}>
                    <MaterialCommunityIcons name="account-search-outline" size={60} color="#94A3B8" />
                    <Text style={styles.emptySwipeText}>No more travelers in your vicinity.</Text>
                    <Pressable style={styles.resetSwipeBtn} onPress={reloadNearby}>
                      <Text style={styles.resetSwipeText}>Reload Swipe Cards</Text>
                    </Pressable>
                  </View>
                )}
              </View>
            )}

            {/* 4. UPCOMING COMMUNITY TRIPS TAB */}
            {selectedConnectTab === 'Upcoming Trips' && (
              <View style={styles.connectTabContent}>
                {communityTrips.filter(uc => !aiMatchDestination || uc.title.toLowerCase().includes(aiMatchDestination.toLowerCase())).map((uc) => {
                  const joined = joinedCommunityTrips[uc.id] || false;
                  return (
                    <View key={uc.id} style={styles.upcomingTripCard}>
                      <Image source={{ uri: uc.image }} style={styles.upcomingTripImg} contentFit="cover" />
                      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFillObject} />
                      <View style={styles.upcomingTripContent}>
                        <Text style={styles.upcomingTripTitle}>{uc.title}</Text>
                        <Text style={styles.upcomingTripMeta}>📅 {uc.date}  •  👥 {uc.travelers}/{uc.max} Travelers</Text>
                        <Pressable style={[styles.upcomingTripBtn, joined && styles.upcomingTripBtnActive]} onPress={() => toggleJoinCommunityTrip(uc.id)}>
                          <Text style={styles.upcomingTripBtnText}>{joined ? 'Joined (Cancel)' : 'Join Expedition â†’'}</Text>
                        </Pressable>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}

            {/* 5. LOCAL EXPLORERS TAB */}
            {selectedConnectTab === 'Local Explorers' && (
              <View style={styles.connectTabContent}>
                <Text style={styles.localSubheading}>Hire verified local guides and explorers to guide you</Text>
                {localExplorers.filter(lh => !aiMatchDestination || lh.destination.toLowerCase().includes(aiMatchDestination.toLowerCase())).map((lh) => (
                  <Pressable key={lh.id} style={styles.localGuideCard} onPress={() => Alert.alert(lh.destination, `Loading contact lists of ${lh.guides} guides in ${lh.destination}`)}>
                    <Image source={{ uri: lh.image }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
                    <LinearGradient colors={['transparent', 'rgba(0,0,0,0.78)']} style={StyleSheet.absoluteFillObject} />
                    <View style={styles.localGuideContent}>
                      <Text style={styles.localGuideDest}>{lh.destination}</Text>
                      <Text style={styles.localGuideCount}>{lh.guides} Certified Guides Active</Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            )}

            {/* â”€â”€ AI TRAVEL MATCH FORM OR RESULTS â”€â”€ */}
            <View style={styles.connectSectionCard}>
              <Text style={styles.connectSectionTitle}>🤖 AI Smart Companion Finder</Text>
              <Text style={styles.connectSectionSubtitle}>Match travel dates, budget limits, and hobbies automatically.</Text>
              
              <View style={styles.aiMatchForm}>
                <View style={styles.aiMatchFormGroup}>
                  <Text style={styles.aiMatchFormLabel}>Age Criterion (Years)</Text>
                  <TextInput style={styles.aiMatchFormInput} keyboardType="numeric" placeholder="e.g. 24" value={aiMatchAge} onChangeText={setAiMatchAge} />
                </View>
                <View style={styles.aiMatchFormGroup}>
                  <Text style={styles.aiMatchFormLabel}>Budget Target (INR)</Text>
                  <TextInput style={styles.aiMatchFormInput} keyboardType="numeric" placeholder="e.g. 35000" value={aiMatchBudget} onChangeText={setAiMatchBudget} />
                </View>
                <View style={styles.aiMatchFormGroup}>
                  <Text style={styles.aiMatchFormLabel}>Ideal Destination</Text>
                  <TextInput style={styles.aiMatchFormInput} placeholder="e.g. Bali" value={aiMatchDestination} onChangeText={setAiMatchDestination} />
                </View>
              </View>

              <Pressable style={styles.aiMatchSubmitBtn} onPress={runAiTravelMatch}>
                <MaterialCommunityIcons name="creation" size={18} color="#FFF" style={{ marginRight: 6 }} />
                <Text style={styles.aiMatchSubmitText}>Suggest Matching Travelers</Text>
              </Pressable>

              {aiMatchResults && (
                <View style={styles.aiMatchResultsWrapper}>
                  <Text style={styles.aiMatchResultsHeading}>Best Matches Found ({aiMatchResults.length})</Text>
                  {aiMatchResults.length === 0 ? (
                    <Text style={styles.aiMatchEmptyText}>No matching profiles. Try adjusting criteria.</Text>
                  ) : (
                    aiMatchResults.map((res, index) => (
                      <View key={index} style={styles.aiMatchResultItem}>
                        <View style={styles.aiMatchResultDetails}>
                          <Text style={styles.aiMatchResultTitle}>
                            {res.destination || res.name} ({res.matchType})
                          </Text>
                          <Text style={styles.aiMatchResultSubtitle}>
                            Budget: {res.budget}  •  Match Score: {res.match}
                          </Text>
                        </View>
                        <Pressable style={styles.aiMatchActionBtn} onPress={() => {
                          if (res.matchType === 'Group') {
                            setJoinedGroupId(res.id);
                            Alert.alert('Joined Crew', `Successfully joined ${res.destination}`);
                          } else {
                            setConnectedSolos((prev) => ({ ...prev, [res.id]: true }));
                            Alert.alert('Connected', `Connection request sent to ${res.name}`);
                          }
                        }}>
                          <Text style={styles.aiMatchActionBtnText}>Quick Join</Text>
                        </Pressable>
                      </View>
                    ))
                  )}
                </View>
              )}
            </View>

            {/* â”€â”€ TRAVEL FEED SOCIAL GRID â”€â”€ */}
            <View style={styles.connectSectionCard}>
              <Text style={styles.connectSectionTitle}>ðŸ“¸ Travel Connect Social Feed</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterPillsRow}>
                {feedCategories.map((cat) => (
                  <Pressable key={cat} style={[styles.filterPill, feedFilter === cat && styles.filterPillActive]} onPress={() => setFeedFilter(cat)}>
                    <Text style={[styles.filterPillText, feedFilter === cat && styles.filterPillTextActive]}>{cat}</Text>
                  </Pressable>
                ))}
              </ScrollView>

              <View style={styles.feedGrid}>
                {travelFeedPosts.filter((post) => feedFilter === 'All' || post.category === feedFilter).map((post) => {
                  const userLiked = feedLikedByUser[post.id] || false;
                  const currentLikes = post.likes + (feedLikes[post.id] || 0);
                  return (
                    <View key={post.id} style={styles.feedCard}>
                      <Image source={{ uri: post.image }} style={styles.feedCardImg} contentFit="cover" />
                      <View style={styles.feedCardFooter}>
                        <Text style={styles.feedAuthor}>{post.author}</Text>
                        <Text style={styles.feedLoc}>{post.location}</Text>
                        <View style={styles.feedSocialStats}>
                          <Pressable style={styles.feedSocialIconRow} onPress={() => handleLikeFeed(post.id)}>
                            <MaterialCommunityIcons name={userLiked ? 'heart' : 'heart-outline'} size={14} color={userLiked ? '#EF4444' : '#FFF'} />
                            <Text style={styles.feedLikesText}>{currentLikes}</Text>
                          </Pressable>
                          <View style={styles.feedSocialIconRow}>
                            <MaterialCommunityIcons name="eye-outline" size={14} color="#FFF" />
                            <Text style={styles.feedLikesText}>{post.views}</Text>
                          </View>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* â”€â”€ TRAVEL CHALLENGES â”€â”€ */}
            <View style={styles.connectSectionCard}>
              <Text style={styles.connectSectionTitle}>ðŸŽ¯ Challenges & Trust center</Text>
              
              <View style={styles.challengesWrapper}>
                {travelChallenges.map((ch) => {
                  const claimed = completedChallenges[ch.id] || false;
                  const progressVal = claimed ? ch.target : ch.progress;
                  const isReadyToClaim = progressVal >= ch.target && !claimed;
                  return (
                    <View key={ch.id} style={[styles.challengeRowItem, claimed && styles.challengeRowItemClaimed]}>
                      <View style={styles.challengeInfoCol}>
                        <Text style={styles.challengeTitle}>{ch.title}</Text>
                        <Text style={styles.challengeDesc}>{ch.desc}</Text>
                        <Text style={styles.challengeCoins}>💰 Reward: {ch.coins} Coins</Text>
                        <View style={styles.progressBarBg}>
                          <View style={[styles.progressBarFill, { width: `${(progressVal / ch.target) * 100}%` }]} />
                        </View>
                        <Text style={styles.challengeProgressText}>{progressVal}/{ch.target} Completed</Text>
                      </View>
                      
                      <Pressable style={[styles.challengeClaimBtn, claimed && styles.challengeClaimBtnDisabled, isReadyToClaim && styles.challengeClaimBtnReady]} disabled={claimed} onPress={() => {
                        if (isReadyToClaim) {
                          setCoinsBalance((prev) => prev + ch.coins);
                          setCompletedChallenges((prev) => ({ ...prev, [ch.id]: true }));
                          Alert.alert('Coins Reward Claimed!', `Added ${ch.coins} Gozy coins to your balance.`);
                        } else {
                          Alert.alert('Challenge Progress', `Complete the challenge requirements first! Progress: ${progressVal}/${ch.target}`);
                        }
                      }}>
                        <Text style={styles.challengeClaimBtnText}>{claimed ? 'Claimed' : 'Claim Reward'}</Text>
                      </Pressable>
                    </View>
                  );
                })}
              </View>

              {/* Safety & Verifications */}
              <View style={styles.safetyBox}>
                <View style={styles.safetyItem}>
                  <MaterialCommunityIcons name="shield-check" size={24} color="#10B981" />
                  <View style={{ marginLeft: 8, flex: 1 }}>
                    <Text style={styles.safetyTitle}>Aadhaar/Govt Verified Profiles</Text>
                    <Text style={styles.safetyDesc}>Every member undergoes strict KYC before joining group chats.</Text>
                  </View>
                </View>
                <View style={styles.safetyItem}>
                  <MaterialCommunityIcons name="account-voice" size={24} color="#10B981" />
                  <View style={{ marginLeft: 8, flex: 1 }}>
                    <Text style={styles.safetyTitle}>24/7 SOS Travel Helpline</Text>
                    <Text style={styles.safetyDesc}>In-app distress button alerts local authorities and emergency contacts instantly.</Text>
                  </View>
                </View>
              </View>

            </View>

          </ScrollView>

          {/* CREATE GROUP MODAL (Nested here to overlay properly) */}
          <Modal visible={createGroupModalVisible} transparent animationType="fade" onRequestClose={() => setCreateGroupModalVisible(false)}>
            <View style={styles.modalOverlayCenter}>
              <View style={styles.modalOverlayContentCard}>
                <View style={styles.modalOverlayHeader}>
                  <Text style={styles.modalOverlayTitle}>👥 Create Travel Crew</Text>
                  <Pressable onPress={() => setCreateGroupModalVisible(false)}>
                    <MaterialCommunityIcons name="close" size={24} color="#1E293B" />
                  </Pressable>
                </View>

                <ScrollView contentContainerStyle={{ gap: 12 }} style={{ maxHeight: 380 }} nestedScrollEnabled>
                  <View style={styles.forexInputGroup}>
                    <Text style={styles.inputFieldLabel}>Destination (City, Country)</Text>
                    <TextInput 
                      style={styles.forexTextInputField} 
                      placeholder="e.g. Bali, Indonesia" 
                      value={createGroupDest} 
                      onChangeText={setCreateGroupDest} 
                    />
                  </View>

                  <View style={styles.forexInputGroup}>
                    <Text style={styles.inputFieldLabel}>Travel Dates</Text>
                    <TextInput 
                      style={styles.forexTextInputField} 
                      placeholder="e.g. 15 Jul â€“ 20 Jul" 
                      value={createGroupDate} 
                      onChangeText={setCreateGroupDate} 
                    />
                  </View>

                  <View style={styles.forexInputGroup}>
                    <Text style={styles.inputFieldLabel}>Target Budget (INR)</Text>
                    <TextInput 
                      style={styles.forexTextInputField} 
                      keyboardType="numeric" 
                      placeholder="e.g. 25000" 
                      value={createGroupBudget} 
                      onChangeText={setCreateGroupBudget} 
                    />
                  </View>

                  <View style={styles.forexInputGroup}>
                    <Text style={styles.inputFieldLabel}>Trip Category / Type</Text>
                    <View style={styles.operatorRow}>
                      {['Mixed Trip', 'Adventure', 'Leisure', 'Girls Only'].map((type) => (
                        <Pressable 
                          key={type} 
                          style={[styles.operatorChip, createGroupType === type && styles.operatorChipActive]} 
                          onPress={() => setCreateGroupType(type)}
                        >
                          <Text style={[styles.operatorChipText, createGroupType === type && styles.operatorChipTextActive]}>
                            {type}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>

                  <View style={styles.forexInputGroup}>
                    <Text style={styles.inputFieldLabel}>Open Slots (e.g. 3 open slots)</Text>
                    <TextInput 
                      style={styles.forexTextInputField} 
                      placeholder="e.g. 3 open slots" 
                      value={createGroupSlots} 
                      onChangeText={setCreateGroupSlots} 
                    />
                  </View>
                </ScrollView>

                <Pressable style={[styles.modalSubmitBtn, { marginTop: 14 }]} onPress={() => {
                  if (!createGroupDest.trim()) {
                    Alert.alert('Missing Field', 'Please enter a travel destination.');
                    return;
                  }
                  const newGroupId = 'tg_' + Date.now();
                  const newGroup = {
                    id: newGroupId,
                    destination: createGroupDest,
                    match: '100% Owner',
                    date: createGroupDate || 'Flexible Dates',
                    budget: `₹${(parseInt(createGroupBudget) / 1000).toFixed(0)}K â€“ Flexible`,
                    type: createGroupType,
                    slots: createGroupSlots || '4 open slots',
                    members: 1,
                    avatars: ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80'],
                    image: createGroupImage,
                    budgetOk: true,
                    datesOk: true,
                    adventureOk: createGroupType === 'Adventure',
                  };
                  setTravelGroups([newGroup, ...travelGroups]);
                  setCreateGroupModalVisible(false);
                  setCreateGroupDest('');
                  setCreateGroupDate('');
                  Alert.alert('Success', `Travel crew for ${createGroupDest} created successfully!`);
                }}>
                  <Text style={styles.modalSubmitBtnText}>Create Travel Crew</Text>
                </Pressable>
              </View>
            </View>
          </Modal>
        </View>
      </Modal>

      {/* ðŸ› ï¸ TRIP ROOM DIALOG PANEL overlay (Stateful Chat/Polls/Expenses) ðŸ› ï¸ */}
      <Modal visible={joinedGroupId !== null} animationType="slide" onRequestClose={() => setJoinedGroupId(null)}>
        <View style={[styles.modalLayout, { paddingTop: insets.top, backgroundColor: '#FFFFFF' }]}>
          
          {/* Header */}
          <View style={styles.tripRoomHeader}>
            <Pressable onPress={() => setJoinedGroupId(null)} style={styles.closeBtn}>
              <MaterialCommunityIcons name="arrow-left" size={24} color="#1E293B" />
            </Pressable>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.tripRoomTitle}>
                {initialTravelGroups.find((g) => g.id === joinedGroupId)?.destination || 'Trip Room'}
              </Text>
              <Text style={styles.tripRoomSubtitle}>Dynamic Collaboration Crew</Text>
            </View>
            <Pressable style={styles.leaveCrewBtn} onPress={() => {
              setJoinedGroupId(null);
              Alert.alert('Left Room', 'Room states saved.');
            }}>
              <Text style={styles.leaveCrewBtnText}>Close</Text>
            </Pressable>
          </View>

          {/* Sub-tab selection row inside Trip Room */}
          <View style={styles.tripRoomTabsRow}>
            {['Chat', 'Itinerary', 'Expenses', 'Polls'].map((tab) => (
              <Pressable key={tab} style={[styles.tripRoomTabBtn, tripRoomTab === tab && styles.tripRoomTabBtnActive]} onPress={() => setTripRoomTab(tab)}>
                <Text style={[styles.tripRoomTabBtnText, tripRoomTab === tab && styles.tripRoomTabBtnTextActive]}>{tab}</Text>
              </Pressable>
            ))}
          </View>

          {/* TRIP ROOM CONTENT SHEETS */}

          {/* 1. CHAT SHEET */}
          {tripRoomTab === 'Chat' && joinedGroupId && (
            <View style={{ flex: 1 }}>
              <FlatList
                data={chatMessages[joinedGroupId] || []}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => {
                  const isMe = item.sender === 'You';
                  return (
                    <View style={[styles.chatBubbleContainer, isMe ? styles.chatBubbleContainerMe : styles.chatBubbleContainerThem]}>
                      <View style={[styles.chatBubble, isMe ? styles.chatBubbleMe : styles.chatBubbleThem]}>
                        <Text style={styles.chatSender}>{item.sender}</Text>
                        <Text style={styles.chatText}>{item.text}</Text>
                        <Text style={styles.chatTime}>{item.time}</Text>
                      </View>
                    </View>
                  );
                }}
              />
              <View style={styles.chatInputArea}>
                <TextInput style={styles.chatTextInput} placeholder="Type a message to travel crew..." value={chatInput} onChangeText={setChatInput} />
                <Pressable style={styles.chatSendBtn} onPress={() => sendTripRoomMessage(joinedGroupId)}>
                  <MaterialCommunityIcons name="send" size={20} color="#FFF" />
                </Pressable>
              </View>
            </View>
          )}

          {/* 2. ITINERARY SHEET */}
          {tripRoomTab === 'Itinerary' && (
            <ScrollView contentContainerStyle={{ padding: 16 }}>
              <Text style={styles.itinerarySubheading}>Group Trip Planner & Attractions</Text>
              {[
                { day: 'Day 1: Arrival & Welcome Dinner', desc: 'Transfer from airport, check-in to resort, evening beachfront welcome drinks.' },
                { day: 'Day 2: Cultural Exploration', desc: 'Explore heritage temples, local artisan workshops, authentic traditional lunch.' },
                { day: 'Day 3: Adventure Outing', desc: 'Water sports, coastal hikes, sunset cruise and group dinner.' },
                { day: 'Day 4: Checkout & Departure', desc: 'Souvenir shopping, local cafe brunch, transfer to airport.' },
              ].map((it, idx) => (
                <View key={idx} style={styles.itineraryItemCard}>
                  <View style={styles.itineraryDayMarker}>
                    <Text style={styles.itineraryDayText}>DAY {idx + 1}</Text>
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.itineraryItemTitle}>{it.day}</Text>
                    <Text style={styles.itineraryItemDesc}>{it.desc}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          )}

          {/* 3. EXPENSES SHEET */}
          {tripRoomTab === 'Expenses' && joinedGroupId && (
            <View style={{ flex: 1 }}>
              <ScrollView contentContainerStyle={{ padding: 16 }}>
                <Text style={styles.expenseTitleHeader}>Split-Free Ledger Ledger</Text>
                
                {/* Total balance split breakdown */}
                <View style={styles.expenseBalanceBox}>
                  <Text style={styles.expenseBalanceLabel}>Total Expenses</Text>
                  <Text style={styles.expenseBalanceValue}>
                    ₹{(groupExpenses[joinedGroupId] || []).reduce((acc, curr) => acc + curr.amount, 0).toLocaleString('en-IN')}
                  </Text>
                  <Text style={styles.expenseBalanceSplit}>
                    Split between {(initialTravelGroups.find((g) => g.id === joinedGroupId)?.members || 1) + 1} travelers
                  </Text>
                </View>

                {/* List of expenses */}
                {(groupExpenses[joinedGroupId] || []).map((exp) => (
                  <View key={exp.id} style={styles.expenseLedgerItem}>
                    <View>
                      <Text style={styles.expenseLedgerTitle}>{exp.title}</Text>
                      <Text style={styles.expenseLedgerPaidBy}>Paid by {exp.paidBy}</Text>
                    </View>
                    <Text style={styles.expenseLedgerAmt}>₹{exp.amount.toLocaleString('en-IN')}</Text>
                  </View>
                ))}
              </ScrollView>

              {/* Add expense inputs */}
              <View style={styles.addExpenseBox}>
                <TextInput style={styles.expenseInput} placeholder="Expense Title (e.g. Dinner)" value={expenseTitle} onChangeText={setExpenseTitle} />
                <TextInput style={[styles.expenseInput, { width: 100 }]} placeholder="Amount" keyboardType="numeric" value={expenseAmount} onChangeText={setExpenseAmount} />
                <Pressable style={styles.addExpenseBtn} onPress={() => addTripExpense(joinedGroupId)}>
                  <Text style={styles.addExpenseBtnText}>Split</Text>
                </Pressable>
              </View>
            </View>
          )}

          {/* 4. POLLS SHEET */}
          {tripRoomTab === 'Polls' && joinedGroupId && (
            <ScrollView contentContainerStyle={{ padding: 16 }}>
              <Text style={styles.pollsHeading}>Interactive Group Decisions</Text>
              
              {[
                { id: 'poll1', question: 'Where should we go on Day 3 morning?', options: [{ key: 'option1', label: 'Ubud Waterfall Hike' }, { key: 'option2', label: 'Beachside Club Relaxing' }] },
                { id: 'poll2', question: 'Preferred mode of local transport?', options: [{ key: 'option1', label: 'Rent Scooters (Adventure)' }, { key: 'option2', label: 'Hire Private Mini-Van' }] },
              ].map((poll) => {
                const totalVotes = poll.options.reduce((sum, opt) => sum + (pollsVotes[`${joinedGroupId}-${poll.id}-${opt.key}`] || 0), 0) || 1;
                return (
                  <View key={poll.id} style={styles.pollCard}>
                    <Text style={styles.pollQuestion}>{poll.question}</Text>
                    
                    {poll.options.map((opt) => {
                      const vKey = `${joinedGroupId}-${poll.id}-${opt.key}`;
                      const votes = pollsVotes[vKey] || 0;
                      const percentage = Math.round((votes / totalVotes) * 100);
                      
                      return (
                        <Pressable key={opt.key} style={styles.pollOptionBtn} onPress={() => castVote(vKey)}>
                          <View style={[styles.pollOptionBgFill, { width: `${percentage}%` }]} />
                          <View style={styles.pollOptionContentRow}>
                            <Text style={styles.pollOptionLabel}>{opt.label}</Text>
                            <Text style={styles.pollOptionVotes}>{votes} votes ({percentage}%)</Text>
                          </View>
                        </Pressable>
                      );
                    })}
                  </View>
                );
              })}
            </ScrollView>
          )}

        </View>
      </Modal>


    </View>
  );
}

const styles: any = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  // â”€â”€ HEADER â”€â”€
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 3,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6F3DFF12',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginRight: 12,
  },
  walletText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#6F3DFF',
    marginLeft: 4,
  },
  notifBtn: {
    position: 'relative',
    padding: 2,
  },
  notifDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },

  // â”€â”€ SEARCH BAR â”€â”€
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 8,
  },

  // â”€â”€ QUICK SERVICES GRID â”€â”€
  gridCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '25%',
    alignItems: 'center',
    paddingVertical: 10,
  },
  gridIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  gridLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#334155',
    marginTop: 6,
    textAlign: 'center',
  },

  // â”€â”€ SECTION HEADER â”€â”€
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1E293B',
  },
  sectionSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  viewAllText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#6F3DFF',
    marginRight: 4,
  },

  // â”€â”€ EXCLUSIVE OFFERS â”€â”€
  offersRow: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 12,
  },
  offerCard: {
    width: screenWidth * 0.78,
    height: 145,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
  },
  offerCardImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  offerBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#FFFFFFEE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  offerBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#1E293B',
  },
  offerContent: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
  },
  offerTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 18,
  },
  couponRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  couponLabel: {
    fontSize: 9.5,
    color: '#CBD5E1',
    fontWeight: '700',
  },
  couponCopyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6F3DFF99',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 6,
  },
  couponCode: {
    fontSize: 9.5,
    fontWeight: '900',
    color: '#FFFFFF',
  },

  // â”€â”€ TRENDING GRID â”€â”€
  filterPillsRow: {
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 12,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterPillActive: {
    backgroundColor: '#6F3DFF12',
    borderColor: '#6F3DFF',
  },
  filterPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#64748B',
  },
  filterPillTextActive: {
    color: '#6F3DFF',
  },
  trendingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  trendingGridItem: {
    width: '47%',
    height: 120,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 10,
    marginHorizontal: '1.5%',
  },
  trendingImage: {
    width: '100%',
    height: '100%',
  },
  trendingContent: {
    position: 'absolute',
    bottom: 8,
    left: 8,
  },
  trendingTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  trendingSubtitle: {
    color: '#CBD5E1',
    fontSize: 9,
    fontWeight: '500',
  },

  // â”€â”€ BRANDS SCROLL ROW â”€â”€
  brandsScrollRow: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 12,
  },
  airlineCard: {
    width: 135,
    height: 90,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E2E8F0',
  },
  tailColorBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 4,
    height: '100%',
  },
  airlineCardName: {
    position: 'absolute',
    bottom: 8,
    left: 10,
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '950',
  },

  // â”€â”€ HOTEL LARGE/SMALL LAYOUT â”€â”€
  hotelsLayoutRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
  },
  hotelLargeCard: {
    flex: 1.2,
    height: 150,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E2E8F0',
  },
  hotelLogo: {
    position: 'absolute',
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  hotelLogoText: {
    fontSize: 8,
    fontWeight: '900',
    textAlign: 'center',
  },
  hotelLargeTitle: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  hotelSmallCol: {
    flex: 1,
    gap: 10,
  },
  hotelSmallCard: {
    height: 70,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E2E8F0',
  },
  hotelSmallLogo: {
    position: 'absolute',
    top: 6,
    left: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  hotelSmallLogoText: {
    fontSize: 7,
    fontWeight: '900',
    textAlign: 'center',
  },
  hotelSmallTitle: {
    position: 'absolute',
    bottom: 6,
    left: 10,
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },

  // â”€â”€ PRODUCTS & EVENTS SCROLL ROW â”€â”€
  productsScrollRow: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 12,
  },
  productCard: {
    width: 125,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  productCardImage: {
    width: '100%',
    height: 100,
  },
  productBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#6F3DFF',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  productBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '900',
  },
  productContent: {
    padding: 8,
  },
  productBrand: {
    fontSize: 8,
    color: '#64748B',
    fontWeight: '800',
  },
  productName: {
    fontSize: 11,
    color: '#1E293B',
    fontWeight: '900',
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  productPrice: {
    fontSize: 10,
    color: '#6F3DFF',
    fontWeight: '850',
  },
  productRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
  },
  productRatingText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#1E293B',
  },
  eventCard: {
    width: 120,
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#1E293B',
    position: 'relative',
  },
  eventBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FFFFFFAA',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  eventBadgeText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#1E293B',
  },
  eventInfo: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
  },
  eventTitle: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '900',
  },
  eventDetails: {
    color: '#CBD5E1',
    fontSize: 9,
    marginTop: 2,
  },

  // â”€â”€ STORIES ROW â”€â”€
  storiesScrollRow: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 12,
  },
  storyWrap: {
    alignItems: 'center',
    width: 75,
  },
  storyBorder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    padding: 2.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyImageInner: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  storyLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#334155',
    textAlign: 'center',
    marginTop: 5,
  },

  // â”€â”€ DISCOVER ROW â”€â”€
  discoverRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 16,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  discoverItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discoverDivider: {
    width: 1,
    height: '60%',
    backgroundColor: '#E2E8F0',
    alignSelf: 'center',
  },
  discoverLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#475569',
    textAlign: 'center',
    marginTop: 5,
  },

  // â”€â”€ FOREX AD BANNER â”€â”€
  forexBannerAd: {
    height: 120,
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E2E8F0',
  },
  forexAdBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#0084FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  forexAdBadgeText: {
    color: '#FFF',
    fontSize: 8,
    fontWeight: '900',
  },
  forexAdContent: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
  },
  forexAdTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '900',
  },
  forexAdSubtitle: {
    color: '#E2E8F0',
    fontSize: 9.5,
    marginTop: 2,
  },

  // â”€â”€ WHERE2GO GRID â”€â”€
  where2GoContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  w2gCard: {
    width: '47%',
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 10,
    marginHorizontal: '1.5%',
    position: 'relative',
    backgroundColor: '#E2E8F0',
  },
  w2gImage: {
    width: '100%',
    height: '100%',
  },
  w2gTextContainer: {
    position: 'absolute',
    bottom: 10,
    left: 10,
  },
  w2gLocation: {
    color: '#FFF',
    fontSize: 12.5,
    fontWeight: '900',
  },
  w2gSubtitle: {
    color: '#E2E8F0',
    fontSize: 9.5,
  },

  // â”€â”€ TOP BRANDS HORIZONTAL ROW â”€â”€
  brandLogosScroll: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 16,
  },
  brandCircleWrap: {
    alignItems: 'center',
    width: 65,
  },
  brandCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 2,
  },
  brandLogoSymbol: {
    fontSize: 13,
    fontWeight: '900',
  },
  brandCircleLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#475569',
    marginTop: 5,
  },

  // â”€â”€ POPULAR FOOD CHAINS â”€â”€
  foodChainsScroll: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 12,
  },
  foodChainCard: {
    width: 200,
    height: 85,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    overflow: 'hidden',
  },
  foodChainImage: {
    width: 75,
    height: '100%',
  },
  foodChainDetails: {
    flex: 1,
    padding: 8,
    justifyContent: 'space-between',
  },
  foodChainName: {
    fontSize: 11,
    fontWeight: '900',
    color: '#1E293B',
  },
  foodChainCuisine: {
    fontSize: 8.5,
    color: '#64748B',
  },
  orderNowBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#6F3DFF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  orderNowBtnText: {
    color: '#FFF',
    fontSize: 8.5,
    fontWeight: '800',
  },

  // â”€â”€ INTERNATIONAL DESTINATIONS â”€â”€
  intlDestCard: {
    width: 140,
    height: 110,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E2E8F0',
  },
  intlDestTitle: {
    position: 'absolute',
    bottom: 18,
    left: 10,
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
  intlDestSubtitle: {
    position: 'absolute',
    bottom: 6,
    left: 10,
    color: '#CBD5E1',
    fontSize: 8.5,
  },

  // â”€â”€ TOP HOTEL COLLECTIONS â”€â”€
  hotelCollectionsList: {
    paddingHorizontal: 16,
    gap: 10,
  },
  hotelCollectionCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  hotelColImage: {
    width: 90,
    height: 90,
  },
  hotelColDetails: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  hotelColHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hotelColName: {
    fontSize: 12,
    fontWeight: '900',
    color: '#1E293B',
    flex: 1,
    marginRight: 6,
  },
  hotelColRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  hotelColRatingText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1E293B',
  },
  hotelColLoc: {
    fontSize: 9.5,
    color: '#64748B',
  },
  hotelColPrice: {
    fontSize: 11.5,
    fontWeight: '850',
    color: '#6F3DFF',
  },

  // â”€â”€ AI GRID HUB â”€â”€
  aiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  aiGridCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    marginHorizontal: '1.5%',
  },
  aiIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#6F3DFF12',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  aiCardTitle: {
    fontSize: 11.5,
    fontWeight: '900',
    color: '#1E293B',
  },
  aiCardDesc: {
    fontSize: 9,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 12,
  },

  // â”€â”€ TRAVEL CONNECT OVERVIEW CARD â”€â”€
  connectPromoCard: {
    height: 175,
    marginHorizontal: 16,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E2E8F0',
    shadowColor: '#6F3DFF',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  connectPromoContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  connectPromoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  connectPromoTag: {
    color: '#E0F2FE',
    fontSize: 11,
    fontWeight: '900',
    marginLeft: 6,
    textTransform: 'uppercase',
  },
  connectPromoTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
  },
  connectPromoDesc: {
    color: '#E2E8F0',
    fontSize: 10.5,
    marginTop: 6,
    lineHeight: 15,
  },
  connectPromoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 10,
  },
  connectPromoBtnText: {
    color: '#6F3DFF',
    fontSize: 10.5,
    fontWeight: '900',
    marginRight: 4,
  },

  // â”€â”€ REWARDS & COMPASS SPIN â”€â”€
  rewardsCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  rewardsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
    paddingBottom: 12,
  },
  rewardsBalanceLabel: {
    fontSize: 10.5,
    color: '#64748B',
    fontWeight: '700',
  },
  rewardsCoinsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  rewardsBalanceValue: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1E293B',
    marginLeft: 6,
  },
  spinTriggerBtn: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  spinTriggerText: {
    color: '#FFF',
    fontSize: 11.5,
    fontWeight: '900',
  },
  spinWheelContainer: {
    alignItems: 'center',
    paddingTop: 16,
  },
  spinWheelFrame: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFAFA',
    position: 'relative',
  },
  spinWheelIndicator: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  wheelCenterPin: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#6F3DFF',
  },
  spinWheelHelp: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 8,
    textAlign: 'center',
  },
  spinResultBox: {
    backgroundColor: '#10B98115',
    borderWidth: 1,
    borderColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 8,
  },
  spinResultText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#10B981',
  },

  // â”€â”€ UNIVERSAL CART â”€â”€
  cartCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#6F3DFF22',
  },
  cartTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#1E293B',
  },
  cartSubtitle: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  cartSelectorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  cartSelectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#6F3DFF33',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
  cartSelectItemActive: {
    backgroundColor: '#6F3DFF',
    borderColor: '#6F3DFF',
  },
  cartSelectLabel: {
    fontSize: 8.5,
    fontWeight: '900',
    color: '#6F3DFF',
    marginLeft: 4,
  },
  cartSelectLabelActive: {
    color: '#FFF',
  },
  cartTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#F1F5F9',
    marginTop: 14,
    paddingTop: 12,
  },
  cartTotalLabel: {
    fontSize: 10,
    color: '#64748B',
  },
  cartTotalVal: {
    fontSize: 16,
    fontWeight: '950',
    color: '#6F3DFF',
  },
  cartCheckoutBtn: {
    backgroundColor: '#6F3DFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  cartCheckoutText: {
    color: '#FFF',
    fontSize: 11.5,
    fontWeight: '900',
  },

  // â”€â”€ COMING SOON BADGES â”€â”€
  comingSoonBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#64748B',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 6,
  },
  comingSoonBadgeText: {
    color: '#FFF',
    fontSize: 6.5,
    fontWeight: '900',
  },
  bellStatusDot: {
    position: 'absolute',
    bottom: 22,
    right: 22,
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 1.5,
  },

  // â”€â”€ PREMIUM FOOTER â”€â”€
  premiumBannerCard: {
    height: 140,
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 20,
    overflow: 'hidden',
    padding: 16,
    justifyContent: 'center',
    backgroundColor: '#1E293B',
  },
  premiumTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFF',
  },
  premiumSubtitle: {
    fontSize: 10,
    color: '#CBD5E1',
    marginTop: 4,
  },
  premiumBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 10,
  },
  premiumBtnText: {
    fontSize: 10.5,
    fontWeight: '900',
    color: '#6F3DFF',
  },

  // â•â•â•â• MODAL STYLING â•â•â•â•
  modalLayout: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  closeBtn: {
    padding: 4,
  },
  modalTitleText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#1E293B',
    marginLeft: 12,
  },
  modalSearchInput: {
    flex: 1,
    height: 38,
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 12.5,
    marginLeft: 8,
  },
  modalBody: {
    flex: 1,
  },

  // Search details
  searchPromptBox: {
    padding: 16,
  },
  searchHeaderTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: 10,
  },
  searchHistoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
  },
  searchHistoryText: {
    fontSize: 12.5,
    color: '#334155',
    marginLeft: 10,
  },
  searchResultsBox: {
    padding: 16,
  },
  searchResultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
  },
  searchResultText: {
    fontSize: 12.5,
    color: '#1E293B',
    fontWeight: '600',
    marginLeft: 10,
  },

  // Forex exchange overlay
  modalOverlayCenter: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalOverlayContentCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },
  modalOverlayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
    paddingBottom: 10,
    marginBottom: 14,
  },
  modalOverlayTitle: {
    fontSize: 14.5,
    fontWeight: '900',
    color: '#1E293B',
  },
  forexInputGroup: {
    marginBottom: 12,
  },
  inputFieldLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 6,
  },
  forexTextInputField: {
    height: 40,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 13,
  },
  forexCurrenciesPickers: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  forexPickerWrap: {
    flex: 1,
  },
  currencyChips: {
    flexDirection: 'row',
  },
  currencyChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 4,
  },
  currencyChipActive: {
    backgroundColor: '#6F3DFF',
    borderColor: '#6F3DFF',
  },
  currencyChipText: {
    fontSize: 9.5,
    color: '#64748B',
    fontWeight: '700',
  },
  currencyChipTextActive: {
    color: '#FFF',
  },
  swapCurrenciesBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  forexConversionResultBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  forexConversionRateText: {
    fontSize: 10.5,
    color: '#94A3B8',
  },
  forexResultValue: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
  },
  forexFinalConvertedAmount: {
    fontSize: 18,
    fontWeight: '950',
    color: '#1E293B',
    marginTop: 2,
  },
  modalSubmitBtn: {
    backgroundColor: '#6F3DFF',
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  modalSubmitBtnText: {
    color: '#FFF',
    fontSize: 12.5,
    fontWeight: '900',
  },

  // Visa Checker Box
  visaStatusBox: {
    borderWidth: 1.5,
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 10,
  },
  visaStatusHeadingLine: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  visaStatusTitle: {
    fontSize: 12.5,
    fontWeight: '900',
  },
  visaStatusDesc: {
    padding: 12,
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 16,
  },
  visaPopularSuggestionsBox: {
    marginVertical: 10,
  },
  suggestionsTitle: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: 6,
  },
  suggestionDestinationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
  },
  suggestionDestinationText: {
    fontSize: 12,
    color: '#1E293B',
    fontWeight: '700',
  },

  // Recharge packs
  operatorRow: {
    flexDirection: 'row',
    gap: 8,
  },
  operatorChip: {
    flex: 1,
    height: 32,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  operatorChipActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  operatorChipText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '700',
  },
  operatorChipTextActive: {
    color: '#FFF',
  },
  packItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 6,
  },
  packItemRowActive: {
    borderColor: '#3B82F6',
    backgroundColor: '#3B82F610',
  },
  packDataText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#1E293B',
  },
  packValidityText: {
    fontSize: 9,
    color: '#64748B',
    marginTop: 2,
  },
  packPriceText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#3B82F6',
  },

  // Refer Gift box
  referGiftHeader: {
    alignItems: 'center',
    marginBottom: 14,
  },
  referGiftTitle: {
    fontSize: 14.5,
    fontWeight: '900',
    color: '#F59E0B',
    marginTop: 6,
  },
  referGiftDesc: {
    fontSize: 10.5,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 14,
    marginTop: 4,
  },
  referralCodeBox: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  referralCodeText: {
    fontSize: 16,
    fontWeight: '950',
    color: '#1E293B',
    letterSpacing: 1,
  },
  copyReferralBtn: {
    backgroundColor: '#6F3DFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  copyReferralText: {
    color: '#FFF',
    fontSize: 10.5,
    fontWeight: '900',
  },

  // Offers view all list
  offerCardList: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  offerCardListImage: {
    width: 100,
    height: 90,
  },
  offerCardListContent: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  offerBadgeTextInline: {
    fontSize: 8.5,
    fontWeight: '950',
  },
  offerCardListTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1E293B',
  },
  couponRowInline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  couponCodeTextInline: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#64748B',
  },
  copyBadgeInline: {
    backgroundColor: '#CBD5E1',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  copyBadgeTextInline: {
    fontSize: 8,
    fontWeight: '900',
    color: '#1E293B',
  },

  // Stories details overlay
  storyDetailOverlay: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
  },
  storyDetailContent: {
    width: '100%',
    height: '80%',
    position: 'relative',
  },
  storyDetailImg: {
    width: '100%',
    height: '100%',
  },
  storyDetailHeader: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  storyDetailTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '900',
  },
  storyDetailFooter: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
  storyDetailLabel: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 24,
  },
  storyDetailCTA: {
    backgroundColor: '#6F3DFF',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 14,
  },
  storyDetailCTAText: {
    color: '#FFF',
    fontSize: 12.5,
    fontWeight: '900',
  },

  // 👥 TRAVEL CONNECT BANNER DETAILS
  connectModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
  },
  connectHeaderTitle: {
    fontSize: 15,
    fontWeight: '950',
    color: '#1E293B',
    marginLeft: 8,
  },
  connectHeaderSubtitle: {
    fontSize: 9.5,
    color: '#64748B',
    marginLeft: 8,
  },
  coinsCounterBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FCD34D',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    marginLeft: 'auto',
  },
  coinsCounterText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#D97706',
    marginLeft: 4,
  },
  connectHeroBanner: {
    height: 120,
    backgroundColor: '#0F172A',
    position: 'relative',
  },
  connectHeroContent: {
    position: 'absolute',
    bottom: 12,
    left: 16,
  },
  connectHeroTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '900',
  },
  connectHeroDesc: {
    color: '#CBD5E1',
    fontSize: 9.5,
    marginTop: 4,
    lineHeight: 14,
  },
  connectSearchFilterBox: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: -10,
    borderRadius: 14,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  connectSearchFormRow: {
    flexDirection: 'row',
    gap: 8,
  },
  connectSearchFieldWrap: {
    flex: 1,
  },
  connectSearchLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 4,
  },
  connectSearchInput: {
    height: 32,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    paddingHorizontal: 8,
    fontSize: 11,
  },
  connectFilterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: '#F1F5F9',
  },
  toggleRowWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 10.5,
    color: '#334155',
    fontWeight: '700',
    marginRight: 6,
  },
  createGroupBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6F3DFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  createGroupText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '900',
    marginLeft: 4,
  },
  connectTabsScrollRow: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 8,
    marginVertical: 14,
  },
  connectTabBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
  },
  connectTabBtnActive: {
    backgroundColor: '#6F3DFF',
  },
  interestMiniChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    marginRight: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  interestMiniChipActive: {
    backgroundColor: '#6F3DFF15',
    borderColor: '#6F3DFF',
  },
  interestMiniChipText: {
    fontSize: 9,
    color: '#64748B',
    fontWeight: '700',
  },
  interestMiniChipTextActive: {
    color: '#6F3DFF',
  },
  quickLinksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 14,
    gap: 8,
  },
  quickLinkItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 5,
    elevation: 1,
  },
  quickLinkLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#475569',
    marginTop: 4,
    textAlign: 'center',
  },
  connectTabBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
  },
  connectTabBtnTextActive: {
    color: '#FFF',
  },
  connectTabContent: {
    paddingHorizontal: 16,
  },

  // Groups listings
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    marginBottom: 12,
  },
  groupCardImg: {
    width: '100%',
    height: 100,
  },
  groupCardContent: {
    padding: 12,
  },
  groupHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  groupDestName: {
    fontSize: 13.5,
    fontWeight: '900',
    color: '#1E293B',
  },
  compatBadge: {
    backgroundColor: '#10B98115',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  compatBadgeText: {
    fontSize: 9.5,
    fontWeight: '900',
    color: '#10B981',
  },
  groupMetaText: {
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 4,
  },
  groupSlotsText: {
    fontSize: 9.5,
    color: '#EF4444',
    fontWeight: '700',
    marginTop: 2,
  },
  compatChecksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: '#F1F5F9',
  },
  compatCheckItem: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#10B981',
  },
  avatarsRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  avatarRing: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#FFF',
    backgroundColor: '#E2E8F0',
  },
  groupActionsRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  joinGroupButton: {
    flex: 1,
    height: 32,
    backgroundColor: '#6F3DFF',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinedGroupButton: {
    backgroundColor: '#EF4444',
  },
  joinGroupBtnText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '900',
  },
  tripRoomBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    borderRadius: 6,
    gap: 4,
  },
  tripRoomBtnText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '900',
  },

  // Solo profile cards
  soloCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    marginBottom: 12,
  },
  soloAvatar: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  soloDetails: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  soloHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  soloName: {
    fontSize: 12.5,
    fontWeight: '900',
    color: '#1E293B',
  },
  soloStyleTag: {
    fontSize: 8.5,
    fontWeight: '900',
    color: '#6F3DFF',
    backgroundColor: '#6F3DFF12',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  soloSubText: {
    fontSize: 9.5,
    color: '#64748B',
  },
  soloBadgesRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 4,
  },
  soloBadgeWrapper: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FCD34D',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  soloBadgeText: {
    fontSize: 8,
    color: '#D97706',
    fontWeight: '900',
  },
  connectSoloBtn: {
    backgroundColor: '#6F3DFF',
    height: 24,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  connectedSoloBtn: {
    backgroundColor: '#94A3B8',
  },
  connectSoloBtnText: {
    color: '#FFF',
    fontSize: 9.5,
    fontWeight: '900',
  },

  // Swipe Card Tinder
  tinderSwipeCard: {
    width: '100%',
    height: 280,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#000',
  },
  tinderSwipeImage: {
    width: '100%',
    height: '100%',
  },
  tinderSwipeContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  tinderSwipeName: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '950',
  },
  tinderSwipeDetails: {
    color: '#E2E8F0',
    fontSize: 11.5,
    marginTop: 4,
  },
  tinderSwipeButtons: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 14,
    justifyContent: 'center',
  },
  tinderSwipeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  emptySwipeBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptySwipeText: {
    fontSize: 12.5,
    color: '#64748B',
    marginVertical: 12,
  },
  resetSwipeBtn: {
    backgroundColor: '#6F3DFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  resetSwipeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '900',
  },

  // Upcoming Trips Expedition
  upcomingTripCard: {
    height: 120,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 12,
    backgroundColor: '#E2E8F0',
  },
  upcomingTripImg: {
    width: '100%',
    height: '100%',
  },
  upcomingTripContent: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  upcomingTripTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '900',
  },
  upcomingTripMeta: {
    color: '#CBD5E1',
    fontSize: 9.5,
    marginTop: 2,
  },
  upcomingTripBtn: {
    backgroundColor: '#6F3DFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  upcomingTripBtnActive: {
    backgroundColor: '#10B981',
  },

  // Local Guides list
  localSubheading: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 12,
    textAlign: 'center',
  },
  localGuideCard: {
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 10,
    backgroundColor: '#E2E8F0',
  },
  localGuideContent: {
    position: 'absolute',
    bottom: 10,
    left: 12,
  },
  localGuideDest: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '900',
  },
  localGuideCount: {
    color: '#10B981',
    fontSize: 9.5,
    fontWeight: '700',
    marginTop: 2,
  },

  // Connect Section details
  connectSectionCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 14,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  connectSectionTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#1E293B',
  },
  connectSectionSubtitle: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  aiMatchForm: {
    gap: 8,
    marginTop: 10,
  },
  aiMatchFormGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 36,
  },
  aiMatchFormLabel: {
    fontSize: 10.5,
    fontWeight: '750',
    color: '#475569',
  },
  aiMatchFormInput: {
    width: 120,
    height: '100%',
    textAlign: 'right',
    fontSize: 11.5,
    color: '#1E293B',
    fontWeight: '900',
  },
  aiMatchSubmitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6F3DFF',
    height: 34,
    borderRadius: 8,
    marginTop: 12,
  },
  aiMatchSubmitText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '900',
  },
  aiMatchResultsWrapper: {
    marginTop: 14,
    borderTopWidth: 1,
    borderColor: '#F1F5F9',
    paddingTop: 10,
  },
  aiMatchResultsHeading: {
    fontSize: 11.5,
    fontWeight: '900',
    color: '#6F3DFF',
    marginBottom: 8,
  },
  aiMatchEmptyText: {
    fontSize: 10.5,
    color: '#94A3B8',
    textAlign: 'center',
  },
  aiMatchResultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
  },
  aiMatchResultDetails: {
    flex: 1,
  },
  aiMatchResultTitle: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#1E293B',
  },
  aiMatchResultSubtitle: {
    fontSize: 9.5,
    color: '#64748B',
    marginTop: 1,
  },
  aiMatchActionBtn: {
    backgroundColor: '#10B981',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  aiMatchActionBtnText: {
    color: '#FFF',
    fontSize: 9.5,
    fontWeight: '900',
  },

  // Social Grid Connect
  feedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  feedCard: {
    width: '48%',
    height: 150,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 10,
    backgroundColor: '#E2E8F0',
  },
  feedCardImg: {
    width: '100%',
    height: '100%',
  },
  feedCardFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  feedAuthor: {
    color: '#FFF',
    fontSize: 10.5,
    fontWeight: '900',
  },
  feedLoc: {
    color: '#CBD5E1',
    fontSize: 8.5,
  },
  feedSocialStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    borderTopWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.3)',
    paddingTop: 4,
  },
  feedSocialIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  feedLikesText: {
    color: '#FFF',
    fontSize: 8,
    fontWeight: '700',
  },

  // Challenges section
  challengesWrapper: {
    gap: 10,
    marginTop: 12,
  },
  challengeRowItem: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  challengeRowItemClaimed: {
    opacity: 0.6,
  },
  challengeInfoCol: {
    flex: 1,
  },
  challengeTitle: {
    fontSize: 11.5,
    fontWeight: '900',
    color: '#1E293B',
  },
  challengeDesc: {
    fontSize: 9.5,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 12,
  },
  challengeCoins: {
    fontSize: 9.5,
    fontWeight: '900',
    color: '#D97706',
    marginTop: 2,
  },
  progressBarBg: {
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    marginTop: 6,
    position: 'relative',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#F59E0B',
  },
  challengeProgressText: {
    fontSize: 8.5,
    color: '#94A3B8',
    marginTop: 2,
    fontWeight: '700',
  },
  challengeClaimBtn: {
    backgroundColor: '#94A3B8',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    marginLeft: 8,
  },
  challengeClaimBtnReady: {
    backgroundColor: '#F59E0B',
  },
  challengeClaimBtnDisabled: {
    backgroundColor: '#E2E8F0',
  },
  challengeClaimBtnText: {
    color: '#FFF',
    fontSize: 9.5,
    fontWeight: '900',
  },
  safetyBox: {
    marginTop: 14,
    gap: 10,
    borderTopWidth: 1,
    borderColor: '#F1F5F9',
    paddingTop: 12,
  },
  safetyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  safetyTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#1E293B',
  },
  safetyDesc: {
    fontSize: 9,
    color: '#64748B',
    marginTop: 2,
  },

  // ðŸ› ï¸ TRIP ROOM CHAT OVERLAYS
  tripRoomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  tripRoomTitle: {
    fontSize: 14.5,
    fontWeight: '950',
    color: '#1E293B',
  },
  tripRoomSubtitle: {
    fontSize: 9.5,
    color: '#64748B',
  },
  leaveCrewBtn: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  leaveCrewBtnText: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '800',
  },
  tripRoomTabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
  },
  tripRoomTabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderColor: 'transparent',
  },
  tripRoomTabBtnActive: {
    borderColor: '#6F3DFF',
  },
  tripRoomTabBtnText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#64748B',
  },
  tripRoomTabBtnTextActive: {
    color: '#6F3DFF',
  },

  // Chat room details
  chatBubbleContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  chatBubbleContainerMe: {
    justifyContent: 'flex-end',
  },
  chatBubbleContainerThem: {
    justifyContent: 'flex-start',
  },
  chatBubble: {
    maxWidth: '75%',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chatBubbleMe: {
    backgroundColor: '#6F3DFF',
    borderBottomRightRadius: 2,
  },
  chatBubbleThem: {
    backgroundColor: '#F1F5F9',
    borderBottomLeftRadius: 2,
  },
  chatSender: {
    fontSize: 9,
    fontWeight: '900',
    color: '#CBD5E1',
    marginBottom: 2,
  },
  chatText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  chatTime: {
    fontSize: 8,
    color: '#E2E8F0',
    textAlign: 'right',
    marginTop: 4,
  },
  chatInputArea: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  chatTextInput: {
    flex: 1,
    height: 36,
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    paddingHorizontal: 14,
    fontSize: 12.5,
    marginRight: 8,
  },
  chatSendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#6F3DFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Itinerary detail cards
  itinerarySubheading: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: 14,
  },
  itineraryItemCard: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginBottom: 10,
  },
  itineraryDayMarker: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6F3DFF12',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itineraryDayText: {
    fontSize: 9.5,
    fontWeight: '900',
    color: '#6F3DFF',
  },
  itineraryItemTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#1E293B',
  },
  itineraryItemDesc: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 3,
    lineHeight: 14,
  },

  // Expenses splits
  expenseTitleHeader: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: 12,
  },
  expenseBalanceBox: {
    backgroundColor: '#6F3DFF10',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#6F3DFF33',
    padding: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  expenseBalanceLabel: {
    fontSize: 10.5,
    color: '#6F3DFF',
    fontWeight: '850',
  },
  expenseBalanceValue: {
    fontSize: 22,
    fontWeight: '950',
    color: '#1E293B',
    marginTop: 4,
  },
  expenseBalanceSplit: {
    fontSize: 9.5,
    color: '#64748B',
    marginTop: 2,
  },
  expenseLedgerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
  },
  expenseLedgerTitle: {
    fontSize: 12,
    fontWeight: '850',
    color: '#1E293B',
  },
  expenseLedgerPaidBy: {
    fontSize: 9.5,
    color: '#64748B',
    marginTop: 1,
  },
  expenseLedgerAmt: {
    fontSize: 13,
    fontWeight: '900',
    color: '#1E293B',
  },
  addExpenseBox: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
    alignItems: 'center',
  },
  expenseInput: {
    flex: 1,
    height: 36,
    backgroundColor: '#F8FAFC',
    borderRadius: 6,
    paddingHorizontal: 10,
    fontSize: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  addExpenseBtn: {
    backgroundColor: '#6F3DFF',
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addExpenseBtnText: {
    color: '#FFF',
    fontSize: 11.5,
    fontWeight: '900',
  },

  // Interactive Polls
  pollsHeading: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: 14,
  },
  pollCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginBottom: 14,
  },
  pollQuestion: {
    fontSize: 12.5,
    fontWeight: '900',
    color: '#1E293B',
    marginBottom: 10,
  },
  pollOptionBtn: {
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 8,
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  pollOptionBgFill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#6F3DFF15',
  },
  pollOptionContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    zIndex: 2,
  },
  pollOptionLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1E293B',
  },
  pollOptionVotes: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '800',
  },
});

