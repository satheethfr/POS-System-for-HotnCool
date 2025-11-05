import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';

const FILTERS = ['All', 'Hot', 'Cool', 'Ice', 'Others', 'Best Selling'];

const FilterBar = ({ activeFilter, onFilterChange }) => {
  return (
    <View style={{ flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff' }}>
      {FILTERS.map((filter, index) => (
        <TouchableOpacity
          key={filter}
          onPress={() => onFilterChange(filter)}
          style={{
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 20,
            backgroundColor: activeFilter === filter ? '#3b82f6' : '#e5e7eb',
            marginRight: index < FILTERS.length - 1 ? 8 : 0,
          }}
        >
          <Text
            style={{
              fontWeight: '600',
              color: activeFilter === filter ? '#fff' : '#374151',
            }}
          >
            {filter}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default FilterBar;
