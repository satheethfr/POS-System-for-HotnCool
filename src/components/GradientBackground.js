import React from 'react';
import { View } from 'react-native';
import { colors } from '../constants/theme';

/**
 * GradientBackground - Clean minimal background with subtle light blue tint
 */
const GradientBackground = ({ children, style }) => {
  return (
    <View style={[{ 
      flex: 1, 
      backgroundColor: colors.bgPrimary, // White
    }, style]}>
      {children}
    </View>
  );
};

export default GradientBackground;
