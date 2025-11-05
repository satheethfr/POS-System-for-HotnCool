import React from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { colors, typography, spacing, borderRadius, shadows, icons } from '../constants/theme';

const ImagePickerComponent = ({ imageUri, onImageSelected, onRemove }) => {
  const handleImagePicker = () => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        { text: 'Camera', onPress: () => openCamera() },
        { text: 'Gallery', onPress: () => openGallery() },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const openCamera = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      saveToPhotos: false,
    };

    launchCamera(options, (response) => {
      if (response.didCancel) {
        return;
      }
      if (response.errorMessage) {
        Alert.alert('Error', response.errorMessage);
        return;
      }
      if (response.assets && response.assets[0]) {
        onImageSelected(response.assets[0].uri);
      }
    });
  };

  const openGallery = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        return;
      }
      if (response.errorMessage) {
        Alert.alert('Error', response.errorMessage);
        return;
      }
      if (response.assets && response.assets[0]) {
        onImageSelected(response.assets[0].uri);
      }
    });
  };

  const renderImage = () => {
    if (imageUri && imageUri !== 'placeholder') {
      return (
        <View style={{ position: 'relative' }}>
          <Image
            source={{ uri: imageUri }}
            style={{
              width: '100%',
              height: 192,
              borderRadius: borderRadius.lg,
            }}
            resizeMode="cover"
          />
          {onRemove && (
            <TouchableOpacity
              onPress={onRemove}
              style={{
                position: 'absolute',
                top: spacing.sm,
                right: spacing.sm,
                backgroundColor: colors.secondary,
                borderRadius: borderRadius.full,
                width: 36,
                height: 36,
                alignItems: 'center',
                justifyContent: 'center',
                ...shadows.md,
              }}
              activeOpacity={0.8}
            >
              <Text style={{
                color: colors.textLight,
                fontWeight: typography.bold,
                fontSize: typography.xl,
              }}>
                {icons.close}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      );
    } else {
      return (
        <View style={{
          backgroundColor: colors.bgTertiary,
          width: '100%',
          height: 192,
          borderRadius: borderRadius.lg,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 2,
          borderStyle: 'dashed',
          borderColor: colors.border,
        }}>
          <Text style={{
            color: colors.textTertiary,
            textAlign: 'center',
            paddingHorizontal: spacing.lg,
            fontSize: typography.base,
            fontWeight: typography.medium,
          }}>
            No image selected{'\n'}Tap to add image
          </Text>
        </View>
      );
    }
  };

  return (
    <View style={{ marginBottom: spacing.lg }}>
      <Text style={{
        fontSize: typography.base,
        fontWeight: typography.semibold,
        marginBottom: spacing.sm,
        color: colors.textPrimary,
      }}>
        Image
      </Text>
      <TouchableOpacity onPress={handleImagePicker} activeOpacity={0.85}>
        {renderImage()}
      </TouchableOpacity>
    </View>
  );
};

export default ImagePickerComponent;
