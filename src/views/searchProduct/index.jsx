import { useState } from 'react';
import { Text, TextInput, Button, ActivityIndicator, View, Keyboard, StyleSheet } from 'react-native';
import axios from 'axios';
import CardProduct from '../../components/cardProduct/cardProduct';
import { useNavigation } from '@react-navigation/native';

export default function SearchProduct() {
    
    const instance = axios.create({baseURL: 'https://fakestoreapi.com'});
    const [query, setQuery] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigation = useNavigation();

    const buscarProducto = () => {

        if (!query.trim()) return;

        setLoading(true);
        setError(null);
        setResult(null);
        Keyboard.dismiss();

        instance({
        url: `/products/${query}`,
        method: 'get'})
        .then(response => {
            if (response.data) {
                setResult(response.data);
            } else {
                setError('No se encontró ningún producto con ese nombre');
            }
        })
        .catch(() => {

            setError('Error al buscar el producto');
        })
        .finally(() => {

            setLoading(false);
        });
    };

    return (
        <View style={ {flex: 1, alignItems: 'center', justifyContent: 'flex-start', padding: 20, backgroundColor: '#d1f3ffff'} }>
            <Text style={ {fontSize: 22, marginVertical: 20} }>Buscar Producto</Text>
                <TextInput
                    placeholder="ID del producto"
                    value={ query }
                    onChangeText={ setQuery }
                    style={ styles.input }
                    onSubmitEditing={ buscarProducto }
                    returnKeyType="search"
                />
            <Button title="Buscar" onPress={ buscarProducto } disabled={ loading } />
            <View style={ {height: 20} } />

            {loading && 
                <ActivityIndicator size="large" color="#333" />
            }

            {error && 
                <Text style={ { color: 'red', marginVertical: 20 } }>{ error }</Text>
            }

            {result && (
                <CardProduct
                    nombre={ result.title }
                    descripcion={ result.description }
                    imagen={ result.image }
                    precio= {result.price }
                    categoria={ result.category }
                />
            )}
            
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
        padding: 15,
        marginBottom: 15, 
        backgroundColor: 'white',
    }
});
