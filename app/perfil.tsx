import React, { useState } from "react";
import { View, Text, Pressable, TextInput, StyleSheet } from "react-native";

export default function PerfilScreen() {
  // Estado con el nombre mostrado en pantalla
  const [nombre, setNombre] = useState("Nombre Apellido");

  // Estado para saber si estoy editando o no
  const [editando, setEditando] = useState(false);

  // Estado para guardar lo que escribo en el input
  const [inputValor, setInputValor] = useState(nombre);

  // Función para guardar el nuevo nombre
  const guardar = () => {
    if (inputValor.trim() !== "") {
      setNombre(inputValor.trim()); // si no está vacío, lo actualizo
    }
    setEditando(false); // cierro el modo edición
  };

  return (
    <View style={styles.container}>
      {/* Texto que muestra el nombre actual */}
      <Text style={styles.nombre}>{nombre}</Text>

      {/* Si NO estoy editando -> muestro el botón "Cambiar nombre" */}
      {!editando && (
        <Pressable
          onPress={() => {
            setInputValor(nombre); // cargo el nombre actual en el input
            setEditando(true); // paso a modo edición
          }}
          style={({ pressed }) => [styles.boton, pressed && styles.botonPressed]}
        >
          <Text style={styles.botonTexto}>Cambiar nombre</Text>
        </Pressable>
      )}

      {/* Si estoy editando -> muestro el input + botón "Guardar" */}
      {editando && (
        <View style={styles.editor}>
          <TextInput
            value={inputValor}
            onChangeText={setInputValor} // actualiza el estado mientras escribo
            placeholder="Escribí tu nombre"
            style={styles.input}
          />

          <Pressable
            onPress={guardar} // guarda y cierra edición
            style={({ pressed }) => [styles.boton, pressed && styles.botonPressed]}
          >
            <Text style={styles.botonTexto}>Guardar</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Contenedor principal: ocupa toda la pantalla y centra su contenido
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#04fe4fff",
    padding: 16,
  },
  // Estilo del texto del nombre
  nombre: {
    fontSize: 22,
    marginBottom: 12,
    fontWeight: "600",
  },
  // Estilo del botón
  boton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#000",
    marginTop: 8,
  },
  // Efecto de apretado 
  botonPressed: {
    borderColor: "#f90594ff",
    opacity: 0.7,
  },
  // Texto dentro del botón
  botonTexto: {
    fontSize: 16,
    fontWeight: "600",
  },
  // Contenedor del editor (input + botón)
  editor: {
    width: "100%",
    alignItems: "center",
    gap: 12,
  },
  // Estilo del campo de texto
  input: {
    borderWidth: 1,
    borderColor: "#2e7a04ff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    width: "80%",
  },
});
