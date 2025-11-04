import React from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';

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
            style={{ width: '100%', height: 192, borderRadius: 8 }}
            resizeMode="cover"
          />
          {onRemove && (
            <TouchableOpacity
              onPress={onRemove}
              style={{ position: 'absolute', top: 8, right: 8, backgroundColor: '#ef4444', borderRadius: 16, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>×</Text>
            </TouchableOpacity>
          )}
        </View>
      );
    } else {
      return (
        <View style={{ backgroundColor: '#e5e7eb', width: '100%', height: 192, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderStyle: 'dashed', borderColor: '#9ca3af' }}>
          <Text style={{ color: '#6b7280', textAlign: 'center', paddingHorizontal: 16 }}>
            No image selected{'\n'}Tap to add image
          </Text>
        </View>
      );
    }
  };

  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8 }}>Image</Text>
      <TouchableOpacity onPress={handleImagePicker} activeOpacity={0.7}>
        {renderImage()}
      </TouchableOpacity>
    </View>
  );
};

export default ImagePickerComponent;
