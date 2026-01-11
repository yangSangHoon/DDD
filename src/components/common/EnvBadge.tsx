import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { env, isProd } from '../../config';

const ENV_COLORS: Record<string, string> = {
  development: '#4CAF50',
  staging: '#FF9800',
  production: '#F44336',
};

export const EnvBadge: React.FC = () => {
  // Don't show badge in production
  if (isProd) {
    return null;
  }

  const backgroundColor = ENV_COLORS[env.APP_ENV] || ENV_COLORS.development;

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.text}>{env.APP_ENV.toUpperCase()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    right: -30,
    transform: [{ rotate: '45deg' }],
    paddingVertical: 4,
    paddingHorizontal: 40,
    zIndex: 9999,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
