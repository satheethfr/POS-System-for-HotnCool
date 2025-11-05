import React from 'react';
import { View } from 'react-native';
import { colors } from '../constants/theme';

/**
 * GradientHeader - Creates a smooth horizontal gradient from red (left) to blue (right)
 * Uses multiple overlapping Views to simulate a gradient effect
 */
const GradientHeader = ({ children, style }) => {
  return (
    <View style={[{ position: 'relative', overflow: 'hidden' }, style]}>
      {/* Base red background */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: colors.headerRed,
        }}
      />
      
      {/* Gradient layer 1 - Red to light red */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: colors.headerRedLight,
          opacity: 0.7,
        }}
      />
      
      {/* Gradient layer 2 - Transition area (left to center) */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: '25%',
          right: 0,
          bottom: 0,
          backgroundColor: colors.headerBlueLight,
          opacity: 0.5,
        }}
      />
      
      {/* Gradient layer 3 - Transition area (center to right) */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          right: 0,
          bottom: 0,
          backgroundColor: colors.headerBlueLight,
          opacity: 0.7,
        }}
      />
      
      {/* Gradient layer 4 - Blue overlay (right side) */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: '75%',
          right: 0,
          bottom: 0,
          backgroundColor: colors.headerBlue,
          opacity: 0.6,
        }}
      />
      
      {/* Gradient layer 5 - Final blue (rightmost) */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: '85%',
          right: 0,
          bottom: 0,
          backgroundColor: colors.headerBlue,
          opacity: 0.8,
        }}
      />
      
      {/* Content on top */}
      <View style={{ position: 'relative', zIndex: 10 }}>
        {children}
      </View>
    </View>
  );
};

export default GradientHeader;

