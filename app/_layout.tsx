import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="contador"
        options={{ title: "Contador" }} //Para que aparesca arriba 
      />
      <Tabs.Screen
        name="tarjetas"
        options={{ title: "Tarjetas" }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ title: "Perfil" }}
      />
    </Tabs>
  );
}
