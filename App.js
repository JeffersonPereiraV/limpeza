import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";

import ClientesScreen from "./src/screens/ClientesScreen";
import ProdutosScreen from "./src/screens/ProdutosScreen";
import VendasScreen from "./src/screens/VendasScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Vendas" component={VendasScreen} />
        <Tab.Screen name="Clientes" component={ClientesScreen} />
        <Tab.Screen name="Produtos" component={ProdutosScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
