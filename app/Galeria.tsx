import React, { useEffect, useState } from "react";
import { FlatList, Image, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { createProduct, fetchProducts } from "./api/productos";

type Producto = {
  id: string;
  titulo: string;
  precio: number;
  descripcion: string;
  uri?: string | null;
};

export default function Galeria() {
  const [items, setItems] = useState<Producto[]>([]);
  const [q, setQ] = useState("");
  const [fav, setFav] = useState<Record<string, boolean>>({});
  const [detailOpen, setDetailOpen] = useState(false);
  const [sel, setSel] = useState<Producto | null>(null);
  const [mode, setMode] = useState<"cover" | "contain" | "stretch">("contain");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ titulo: "", precio: "", descripcion: "", uri: "" });

  useEffect(() => {
    fetchProducts().then(setItems);
  }, []);

  const data = items.filter((p) => p.titulo.toLowerCase().includes(q.toLowerCase()));

  return (
    <View style={s.c}>
      <TextInput style={s.in} placeholder="Buscar..." value={q} onChangeText={setQ} />
      <Pressable style={s.new} onPress={() => setFormOpen(true)}>
        <Text style={s.btnText}>Nuevo producto</Text>
      </Pressable>

      <FlatList
        data={data}
        keyExtractor={(it) => it.id}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              setSel(item);
              setMode("contain");
              setDetailOpen(true);
            }}
            onLongPress={() => setFav((f) => ({ ...f, [item.id]: !f[item.id] }))}
            style={[s.card, fav[item.id] && s.fav]}
          >
            <Image
              source={item.uri ? { uri: item.uri } : require("./assets/chocolate.png")}
              style={s.img}
            />
            <View style={{ flex: 1 }}>
              <Text style={s.t}>{item.titulo}</Text>
              <Text>${item.precio}</Text>
            </View>
            {fav[item.id] && <Text style={s.star}>★</Text>}
          </Pressable>
        )}
      />

      <Modal visible={detailOpen} transparent animationType="slide">
        <View style={s.back}>
          <View style={s.modal}>
            <Text style={s.h}>{sel?.titulo}</Text>
            {sel && (
              <Image
                source={sel.uri ? { uri: sel.uri } : require("./assets/chocolate.png")}
                style={s.hero}
                resizeMode={mode}
              />
            )}
            <Text style={s.desc}>{sel?.descripcion}</Text>
            <View style={s.row}>
              <Pressable style={[s.btn, mode === "cover" && s.btnA]} onPress={() => setMode("cover")}>
                <Text style={s.btnTextSm}>cover</Text>
              </Pressable>
              <Pressable style={[s.btn, mode === "contain" && s.btnA]} onPress={() => setMode("contain")}>
                <Text style={s.btnTextSm}>contain</Text>
              </Pressable>
              <Pressable style={[s.btn, mode === "stretch" && s.btnA]} onPress={() => setMode("stretch")}>
                <Text style={s.btnTextSm}>stretch</Text>
              </Pressable>
            </View>
            <Pressable style={s.close} onPress={() => setDetailOpen(false)}>
              <Text>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={formOpen} transparent animationType="slide">
        <View style={s.back}>
          <View style={s.modal}>
            <Text style={s.h}>Nuevo producto</Text>
            <TextInput style={s.in} placeholder="Título" value={form.titulo} onChangeText={(v) => setForm({ ...form, titulo: v })} />
            <TextInput style={s.in} placeholder="Precio" keyboardType="numeric" value={form.precio} onChangeText={(v) => setForm({ ...form, precio: v })} />
            <TextInput style={s.in} placeholder="Descripción" value={form.descripcion} onChangeText={(v) => setForm({ ...form, descripcion: v })} />
            <TextInput style={s.in} placeholder="URI (opcional)" value={form.uri} onChangeText={(v) => setForm({ ...form, uri: v })} />
            <View style={s.rowEnd}>
              <Pressable style={s.btn} onPress={() => setFormOpen(false)}>
                <Text>Cancelar</Text>
              </Pressable>
              <Pressable
                style={[s.btn, s.btnA]}
                onPress={async () => {
                  const nuevo = await createProduct({
                    titulo: form.titulo.trim(),
                    precio: Number(form.precio || 0),
                    descripcion: form.descripcion.trim(),
                    uri: form.uri.trim() || null,
                  } as Omit<Producto, "id">);
                  setItems((prev) => [nuevo, ...prev]);
                  setForm({ titulo: "", precio: "", descripcion: "", uri: "" });
                  setFormOpen(false);
                }}
              >
                <Text style={s.btnText}>Guardar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  c: { flex: 1, padding: 12, backgroundColor: "#fff" },
  in: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8, marginBottom: 10 },
  new: { alignSelf: "flex-start", paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, marginBottom: 10 },
  card: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#eee", padding: 8, borderRadius: 10, gap: 10 },
  fav: { borderColor: "#f5b301" },
  img: { width: 64, height: 64, borderRadius: 8, resizeMode: "contain", backgroundColor: "#f0f0f0" },
  t: { fontSize: 16, fontWeight: "600" },
  star: { fontSize: 18, color: "#f5b301" },
  back: { flex: 1, backgroundColor: "rgba(0,0,0,0.3)", justifyContent: "center", padding: 16 },
  modal: { backgroundColor: "#fff", borderRadius: 12, padding: 12 },
  h: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  hero: { width: "100%", height: 240, borderRadius: 8, backgroundColor: "#eee", marginBottom: 8 },
  desc: { marginBottom: 8 },
  row: { flexDirection: "row", gap: 8, justifyContent: "space-between", marginBottom: 8 },
  rowEnd: { flexDirection: "row", gap: 8, justifyContent: "flex-end" },
  btn: { paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: "#ccc", borderRadius: 8 },
  btnA: { backgroundColor: "#e8f7f0", borderColor: "#0b7d4e" },
  btnText: { fontWeight: "700" },
  btnTextSm: { textTransform: "capitalize" },
  close: { alignSelf: "center", paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: "#ccc", borderRadius: 8 }
});
