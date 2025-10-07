import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

// Defino las estrucuturs de las tarjetas
type tarjeta = {
  id: string;
  label: string;
};

// Lista de tarjetas que aparecen en lista
const tarjetas: tarjeta[] = [
  { id: '1', label: 'Tarjeta 1' },
  { id: '2', label: 'Tarjeta 2' },
  { id: '3', label: 'Tarjeta 3' },
  { id: '4', label: 'Tarjeta 4' },
];

// Props que recibe cada tarjeta
//Tengo que definirlos pq sino me da error segun entendi en type 
//hay que definir el tipo que es en js no PREGUNTAR
type propsTarjeta = {
  label: string; //El label que aparece en la tarjeta propiamente
  estaSelecionada: boolean; //Un booleano que indica si se selecciono la tarjeta o no
  onPress: () => void;
};

function Tar({ label, estaSelecionada, onPress }: propsTarjeta) {
  const bg = estaSelecionada ? '#0ea5e9' : '#fff';   // fondo
  //estaSelecionada ? true:false -> hace esa pregunta y se fija si es true o false
  const fg = estaSelecionada ? '#fff' : '#111827';   // texto

  return (
    <Pressable onPress={onPress} style={[styles.EstiloTarjeta, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: fg }]}>{label}</Text>
    </Pressable>
  );
}

export default function App() {
  // Estado: lista de IDs seleccionados
  const [estaSelecionada, setSelected] = useState<string[]>([]);

  // Alternar selección
  const toggle = (id: string) => {
    if (estaSelecionada.includes(id)) {
      // si ya estaba -> lo saco
      setSelected(estaSelecionada.filter(x => x !== id));
    } else {
      // si no estaba -> lo agrego
      setSelected([...estaSelecionada, id]);
    }
  };

  return (
    <View style={styles.container}>
      {tarjetas.map((item) => (
        <Tar
          key={item.id}
          label={item.label}                       // texto como prop
          estaSelecionada={estaSelecionada.includes(item.id)}    // chequeo si está en la lista
          onPress={() => toggle(item.id)}          // alternar
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#161616ff', padding: 16, gap: 12},
  EstiloTarjeta: {
    minHeight: 90,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  label: { fontSize: 18, fontWeight: '600', textAlign: 'center' },
});
