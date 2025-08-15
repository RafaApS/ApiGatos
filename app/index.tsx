import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Gato {
  id: string;
  url: string;
}

export default function HomeScreen() {
  const [gatos, setGatos] = useState<Gato[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigation = useNavigation<any>();

  useEffect(() => {
    buscarGatos();
  }, []);

  async function buscarGatos() {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(
        "https://api.thecatapi.com/v1/images/search?limit=10&page=2&order=ASC"
      );
      setGatos(response.data);
    } catch {
      setError("Não foi possível carregar os gatos 😿");
    }
    setLoading(false);
  }

  function renderItem({ item }: { item: Gato }) {
    return (
      <Link
        href={{
          pathname: "/Detail",
          params: { id: String(item.id), url: String(item.url) },
        }}
      >
        <Image source={{ uri: item.url }} style={styles.gatoImg} />
      </Link>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.Titulo}>Lista de Gatos</Text>

      {loading && <ActivityIndicator size="large" color="#ff0080ff" />}
      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {!loading && !error && (
        <FlatList
          data={gatos}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={2}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    alignItems: "center",
  },
  Titulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ff0080ff",
    marginVertical: 10,
    marginBottom: 40,
  },
  gatoImg: { width: 150, height: 150, borderRadius: 10, margin: 5 },

  error: { color: "#000", fontSize: 16 },
});
