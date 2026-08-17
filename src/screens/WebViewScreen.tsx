import React, { useCallback } from 'react';
import { View, StyleSheet, SafeAreaView, Platform, StatusBar, Text, TouchableOpacity, Image, Linking, ScrollView } from 'react-native';
import { WEBSITE_URL } from '../constants/config';

export const WebViewScreen: React.FC = () => {
  const handleOpenInBrowser = useCallback(async () => {
    try {
      const supported = await Linking.canOpenURL(WEBSITE_URL);
      if (supported) {
        await Linking.openURL(WEBSITE_URL);
      }
    } catch (error) {
      console.error('Error opening URL:', error);
    }
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#DC143C" />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.contentContainer}>
          <View style={styles.imageSection}>
            <View style={styles.imageContainer}>
              <Image 
                source={require('../../assets/app-icon.jpg')} 
                style={styles.mainImage}
                resizeMode="contain"
              />
            </View>
          </View>
          
          <View style={styles.textSection}>
            <Text style={styles.title}>Daman World</Text>
            <Text style={styles.subtitle}>Gaming Redefined</Text>
            <Text style={styles.description}>
              Experience the ultimate gaming platform with exciting games, 
              instant rewards, and a community of passionate players.
            </Text>
            
            <View style={styles.featuresContainer}>
              <View style={styles.featureCard}>
                <Text style={styles.featureEmoji}>🎮</Text>
                <Text style={styles.featureText}>100+ Games</Text>
              </View>
              <View style={styles.featureCard}>
                <Text style={styles.featureEmoji}>💰</Text>
                <Text style={styles.featureText}>Instant Rewards</Text>
              </View>
              <View style={styles.featureCard}>
                <Text style={styles.featureEmoji}>🔒</Text>
                <Text style={styles.featureText}>Secure & Safe</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.buttonSection}>
            <TouchableOpacity 
              style={styles.openButton}
              onPress={handleOpenInBrowser}
              activeOpacity={0.9}
            >
              <Text style={styles.openButtonText}>Open Now</Text>
              <Text style={styles.openButtonSubtext}>Start Playing Today</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F44336',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    paddingBottom: 60,
  },
  imageSection: {
    marginBottom: 40,
  },
  imageContainer: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 12,
    borderRadius: 30,
    padding: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(10px)',
  },
  mainImage: {
    width: 200,
    height: 200,
  },
  textSection: {
    marginBottom: 48,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.85)',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 36,
    paddingHorizontal: 16,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 8,
  },
  featureCard: {
    alignItems: 'center',
    backgroundColor: '#F44336',
    padding: 16,
    borderRadius: 16,
    minWidth: 90,
  },
  featureEmoji: {
    fontSize: 32,
    marginBottom: 10,
  },
  featureText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  buttonSection: {
    width: '100%',
    alignItems: 'center',
  },
  openButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 56,
    paddingVertical: 20,
    borderRadius: 20,
    minWidth: 280,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  openButtonText: {
    color: '#800000',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  openButtonSubtext: {
    color: '#800000',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
    opacity: 0.8,
    fontWeight: '500',
  },
});
