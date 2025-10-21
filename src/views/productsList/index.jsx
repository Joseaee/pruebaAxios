import { useEffect, useState } from 'react';
import { Text, ScrollView, ActivityIndicator, View, Button } from 'react-native';
import axios from 'axios';
import CardProduct from '../../components/cardProduct/cardProduct';
import { useNavigation } from '@react-navigation/native';

export default function ProductList() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigation = useNavigation();

    useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
        .then(res => setProducts(res.data))
        .catch(() => setError('No se pudo cargar los productos'))
        .finally(() => setLoading(false));
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: '#d1f3ffff' }}>
            <Text style={{ fontSize: 22, textAlign: 'center', marginVertical: 15 }}>Lista de Productos</Text>

            {loading && 
                <ActivityIndicator size="large" color="#333" style={{ marginTop: 30 }} />
            }

            {error && 
                <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
            }

            <ScrollView  style={{ flex: 1 }} contentContainerStyle={{ padding: 10 }}>
                {products.map(product => (
                    <CardProduct
                        key={product.id}
                        nombre={product.title}
                        descripcion={product.description}
                        imagen={product.image}
                        precio={product.price}
                        categoria={product.category}
                    />
                ))}
                {(!loading && products.length === 0) && (
                    <Text style={{ textAlign: 'center', marginTop: 30 }}>No hay productos para mostrar</Text>
                )}
            </ScrollView>
            <View style={{ flex: 0.08, alignItems: 'center', justifyContent: 'center', borderColor: '#ccc', borderTopWidth: 4,}}>
                <Button title="Volver" onPress={ () => navigation.goBack() } color="#888" />
            </View>
        </View>
    );
}
