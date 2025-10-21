import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaView } from 'react-native-safe-area-context';

import Home from "../views/home";
import AddProduct from "../views/addProduct";
import ProductList from "../views/productsList";
import SearchProduct from "../views/searchProduct";

function Routes() {
    const Stack = createNativeStackNavigator();

    return (
        <SafeAreaView style={{flex: 1}}>
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
                    <>
                        <Stack.Screen
                            name="Home"
                            component={Home}
                            options={{animation: "fade" }}
                        />
                        <Stack.Screen
                            name="AddProduct"
                            component={AddProduct}
                            options={{animation: "slide_from_right" }}
                        />
                        <Stack.Screen
                            name="ProductList"
                            component={ProductList}
                            options={{ animation: "slide_from_right" }}
                        />
                        <Stack.Screen
                            name="SearchProduct"
                            component={SearchProduct}
                            options={{animation: "slide_from_right" }}
                        />
                    </>
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaView>
    );
}

export default Routes;
