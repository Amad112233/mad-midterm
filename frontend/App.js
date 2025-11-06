import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";
import { StatusBar } from "expo-status-bar";

const BASE_URL = "http://localhost:3000"; // Adjust if needed

export default function App() {
  const [menu, setMenu] = useState([]);
  const [randomItem, setRandomItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchMenu() {
    setLoading(true);
    setError("");
    setRandomItem(null);
    try {
      const res = await fetch(`${BASE_URL}/menu`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load menu");
      setMenu(json.items || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function fetchRandom() {
    setLoading(true);
    setError("");
    setMenu([]);
    try {
      const res = await fetch(`${BASE_URL}/menu/random`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load random item");
      setRandomItem(json);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const renderItem = ({ item, index }) => {
    const opacity = new Animated.Value(0);
    const translateY = new Animated.Value(20);
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        delay: index * 50,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 400,
        delay: index * 50,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
    ]).start();

    return (
      <Animated.View style={[styles.itemCard, { opacity, transform: [{ translateY }] }]}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemCategory}>{item.category}</Text>
        </View>
        <View style={styles.itemFooter}>
          <Text style={styles.itemPrice}>Rs. {item.price.toFixed(2)}</Text>
          <Text style={[styles.itemStock, { backgroundColor: item.inStock ? "#dcfce7" : "#fee2e2", color: item.inStock ? "#15803d" : "#b91c1c" }]}>
            {item.inStock ? "In Stock" : "Out of Stock"}
          </Text>
        </View>
      </Animated.View>
    );
  };

  const renderRandom = () => {
    if (!randomItem) return null;
    const scale = new Animated.Value(0.95);
    Animated.spring(scale, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();

    return (
      <Animated.View style={[styles.randomCard, { transform: [{ scale }] }]}>
        <Text style={styles.randomName}>{randomItem.name}</Text>
        <Text style={styles.randomCategory}>{randomItem.category}</Text>
        <View style={styles.randomFooter}>
          <Text style={styles.randomPrice}>Rs. {Number(randomItem.price).toFixed(2)}</Text>
          <Text style={[styles.randomStock, { backgroundColor: randomItem.inStock ? "#dcfce7" : "#fee2e2", color: randomItem.inStock ? "#15803d" : "#b91c1c" }]}>
            {randomItem.inStock ? "In Stock" : "Out of Stock"}
          </Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appHeader}>
        <Text style={styles.appTitle}>Café Delight 🌟</Text>
      </View>
      <View style={styles.controls}>
        <TouchableOpacity style={styles.menuButton} onPress={fetchMenu} activeOpacity={0.8}>
          <Text style={styles.buttonLabel}>View Full Menu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.randomButton} onPress={fetchRandom} activeOpacity={0.8}>
          <Text style={styles.buttonLabel}>Pick Random ☘️</Text>
        </TouchableOpacity>
      </View>
      {loading && <ActivityIndicator size="large" color="#a21caf" style={styles.spinner} />}
      {!!error && <Text style={styles.errorMessage}>{error}</Text>}
      {!loading && randomItem && renderRandom()}
      {!loading && !randomItem && menu.length > 0 && (
        <FlatList
          data={menu}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.menuList}
          showsVerticalScrollIndicator={false}
        />
      )}
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fdf4ff",
  },
  appHeader: {
    backgroundColor: "#a21caf",
    paddingVertical: 22,
    paddingHorizontal: 28,
    alignItems: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  appTitle: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "900",
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  menuButton: {
    backgroundColor: "#a21caf",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 30,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  randomButton: {
    backgroundColor: "#d946ef",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 30,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  buttonLabel: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "700",
  },
  spinner: {
    marginTop: 28,
  },
  itemCard: {
    backgroundColor: "#ffffff",
    marginHorizontal: 24,
    marginVertical: 12,
    padding: 18,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 21,
    fontWeight: "800",
    color: "#2c1a4d",
  },
  itemCategory: {
    fontSize: 15,
    color: "#7e22ce",
    fontStyle: "italic",
  },
  itemFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemPrice: {
    fontSize: 19,
    color: "#4c1d95",
    fontWeight: "600",
  },
  itemStock: {
    fontSize: 14,
    fontWeight: "600",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  randomCard: {
    backgroundColor: "#f5d0fe",
    marginHorizontal: 24,
    marginVertical: 28,
    padding: 22,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#d946ef",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  randomName: {
    fontSize: 25,
    fontWeight: "900",
    color: "#a21caf",
    marginBottom: 6,
  },
  randomCategory: {
    fontSize: 17,
    color: "#6d28d9",
    marginBottom: 10,
  },
  randomFooter: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    alignItems: "center",
  },
  randomPrice: {
    fontSize: 21,
    color: "#4c1d95",
    fontWeight: "700",
  },
  randomStock: {
    fontSize: 15,
    fontWeight: "600",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 25,
  },
  errorMessage: {
    color: "#b91c1c",
    textAlign: "center",
    marginTop: 20,
    fontSize: 17,
  },
  menuList: {
    paddingBottom: 120,
  },
});