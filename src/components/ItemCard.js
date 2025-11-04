import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

const ItemCard = ({ item, onPress }) => {
  const renderImage = () => {
    if (item.imageUri && item.imageUri !== 'placeholder') {
      return (
        <Image
          source={{ uri: item.imageUri }}
          style={{ width: '100%', height: 128, borderTopLeftRadius: 8, borderTopRightRadius: 8 }}
          resizeMode="cover"
        />
      );
    } else {
      // Placeholder with initial
      const initial = item.name.charAt(0).toUpperCase();
      const bgColor = item.category === 'Hot' ? '#fee2e2' : '#dbeafe';
      return (
        <View style={{ backgroundColor: bgColor, width: '100%', height: 128, borderTopLeftRadius: 8, borderTopRightRadius: 8, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 36, fontWeight: 'bold', color: '#4b5563' }}>{initial}</Text>
        </View>
      );
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{ backgroundColor: '#fff', borderRadius: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3.84, elevation: 3, marginBottom: 16, overflow: 'hidden', flex: 1, marginHorizontal: 4 }}
      activeOpacity={0.7}
    >
      {renderImage()}
      <View style={{ padding: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 4 }} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#2563eb' }}>
          ${item.price.toFixed(2)}
        </Text>
        {item.isBestSelling && (
          <View style={{ position: 'absolute', top: 8, right: 8, backgroundColor: '#facc15', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}>
            <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#78350f' }}>★ Best</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ItemCard;
