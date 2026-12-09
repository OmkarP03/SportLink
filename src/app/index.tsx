import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-slate-950">
      <SafeAreaView style={{ flex: 1 }}>
        <View className="flex-1 justify-center gap-3 px-8">
          <Text accessibilityRole="header" className="text-4xl font-bold text-white">
            SportLink
          </Text>
          <Text className="text-base text-slate-300">
            Find players, organize matches, and host games.
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
