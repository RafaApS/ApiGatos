import { useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Detail() {
  const { id, url } = useLocalSearchParams<{ id: string; url: string }>();

  return (
    <View style={styles.container}>
      <Image source={{ uri: String(url) }} style={styles.img} />
      <Text style={styles.text}>ID do gato: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  img: { width: 300, height: 300, borderRadius: 15, marginBottom: 20 },
  text: { fontSize: 16, fontWeight: "bold", color: "#ff0080ff" },
});
