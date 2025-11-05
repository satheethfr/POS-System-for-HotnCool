import React from 'react';
import { View } from 'react-native';
import { colors } from '../constants/theme';

/**
 * GradientBackground - Creates a red-blue gradient strip at 30% opacity for body background
 */
const GradientBackground = ({ children, style }) => {
  return (
    <View style={[{ flex: 1, position: 'relative' }, style]}>
      {/* Red-Blue Gradient Strip Background */}
      <View style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}>
        {/* Base red layer */}
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: colors.headerRed,
            opacity: 0.15, // 30% of 0.5 = 15% for red
          }}
        />
        
        {/* Gradient transition layer */}
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: '25%',
            right: 0,
            bottom: 0,
            backgroundColor: colors.headerRedLight,
            opacity: 0.1,
          }}
        />
        
        {/* Center transition */}
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: '40%',
            right: '40%',
            bottom: 0,
            backgroundColor: colors.headerBlueLight,
            opacity: 0.15,
          }}
        />
        
        {/* Blue transition layer */}
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            right: 0,
            bottom: 0,
            backgroundColor: colors.headerBlueLight,
            opacity: 0.1,
          }}
        />
        
        {/* Blue layer */}
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: '75%',
            right: 0,
            bottom: 0,
            backgroundColor: colors.headerBlue,
            opacity: 0.15, // 30% of 0.5 = 15% for blue
          }}
        />
      </View>
      
      {/* Content on top */}
      <View style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        {children}
      </View>
    </View>
  );
};

export default GradientBackground;

