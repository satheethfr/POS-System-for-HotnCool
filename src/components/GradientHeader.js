import React from 'react';
import { View, ImageBackground } from 'react-native';
import { colors } from '../constants/theme';

/**
 * GradientHeader - Clean minimal header with solid Navy background
 * Supports optional header image (local or remote)
 */
const GradientHeader = ({ 
  children, 
  style, 
  imageSource, 
  imageStyle,
  imageOpacity = 1.0 
}) => {
  const containerStyle = [{ 
    backgroundColor: 'transparent', // No background color - only image visible
    position: 'relative',
    overflow: 'hidden',
  }, style];

  // If image is provided, use ImageBackground for better coverage
  if (imageSource) {
    return (
      <ImageBackground
        source={typeof imageSource === 'string' ? { uri: imageSource } : imageSource}
        style={containerStyle}
        imageStyle={[{
          opacity: imageOpacity,
          resizeMode: 'cover',
        }, imageStyle]}
        onError={(error) => {
          console.log('Header image load error:', error);
        }}
        onLoad={() => {
          console.log('Header image loaded successfully');
        }}
      >
        <View style={{ position: 'relative', zIndex: 10 }}>
          {children}
        </View>
      </ImageBackground>
    );
  }

  // Fallback to regular View if no image
  return (
    <View style={containerStyle}>
      <View style={{ position: 'relative', zIndex: 10 }}>
        {children}
      </View>
    </View>
  );
};

export default GradientHeader;
