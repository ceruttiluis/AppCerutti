import { Drawer } from 'expo-router/drawer';
import { Colors } from '@/constants/colors';

export default function AppLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
        drawerActiveTintColor: Colors.primary,
      }}
    >
      <Drawer.Screen
        name="temperatura"
        options={{ title: 'Temperatura & Umidade', drawerLabel: 'Clima' }}
      />
      <Drawer.Screen
        name="energia"
        options={{ title: 'Energia', drawerLabel: 'Energia' }}
      />
      <Drawer.Screen
        name="caixa-agua"
        options={{ title: "Caixa d'Água", drawerLabel: "Caixa d'Água" }}
      />
    </Drawer>
  );
}
