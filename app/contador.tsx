import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function ContadorScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => setCount((c) => c + 1)}
        //Le agregue que si mantenes presionado se tire a 0
        onLongPress={() => setCount((c) => c=0)}
        style={({ pressed }) => [styles.boton, pressed && styles.botonPressed]}>
        <Text style={styles.botonTexto}>Add/Hold Reset</Text>
      </Pressable>
      <Pressable
        //Ahora un boton de resta
        onPress={() =>setCount((c) => {if (c > 0) {return c - 1;} return c;})}
        style={({ pressed }) => [styles.boton, pressed && styles.botonPressed]}>
        <Text style={styles.botonTexto}>Subtraction</Text>
      </Pressable>

      <Text style={styles.contadorTexto}>Value: {count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Layout con flexbox (ver guía) 
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#927a02ff",
  },
  boton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#400101ff",
    marginBottom: 12,
  },
  botonPressed: { opacity: 0.6 },
  botonTexto: { fontSize: 18, fontWeight: "600" },
  contadorTexto: { fontSize: 22, marginTop: 6 },
});
