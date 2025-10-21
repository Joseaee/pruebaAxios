import { useState } from 'react';
import { Text, View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';

export default function AddProduct() {

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [loading, setLoading] = useState(false);
    const navigation = useNavigation();

    const agregarProducto = async () => {

        if (!name || !price) {

            Alert.alert("Error", "Completa todos los campos");
            return;
        }
        
        setLoading(true);
        const product = { title: name, price: parseFloat(price) };

        const response = await axios.post('https://fakestoreapi.com/products', product)
        .then(() =>{

            Alert.alert("Éxito", "Producto agregado correctamente");
            setName("");
            setPrice("");
        }).catch((error) => {

            Alert.alert("Error", "No se pudo agregar el producto");
        }).finally(() => {

            setLoading(false);
        });
    };

    return (
        <View style={ {flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20, backgroundColor: '#d1f3ffff'} }>
            <Text style={ {fontSize: 22, marginBottom: 20} }>Agregar Producto</Text>
            <TextInput
                placeholder="Nombre del producto"
                value={ name }
                onChangeText={setName}
                style={ styles.input }
            />
            <TextInput
                placeholder="Precio"
                value={ price }
                onChangeText={ setPrice }
                keyboardType="numeric"
                style={ styles.input }
            />
            <Button title={ loading ? "Agregando..." : "Agregar" } onPress={ agregarProducto } disabled={ loading } />
            <View style={ {height: 15} } />
            <Button title="Volver" onPress={ () => navigation.goBack() } color="#888" />
        </View>
    );
}

const styles = StyleSheet.create({
    input:{ 
        width: '100%',
        borderWidth: 1, 
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        marginBottom: 15,
        backgroundColor: 'white',
    }
});

