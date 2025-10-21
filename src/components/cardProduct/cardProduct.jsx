import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function CardProduct({ nombre, descripcion, imagen, precio, categoria }) {
    const img = { uri: imagen };

    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image source={img} style={styles.imagen} />
                <View style={{ flex: 1, marginLeft: 15 }}>
                    <Text style={styles.titulo}>{nombre}</Text>
                    <Text style={styles.categoria}>{categoria}</Text>
                    <Text numberOfLines={2} style={styles.descripcion}>{descripcion}</Text>
                    <Text style={styles.precio}>${precio}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderColor: '#e0e0e0',
        borderWidth: 1,
        padding: 15,
        marginVertical: 8,
        borderRadius: 16,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 2,
        color: '#222',
    },
    categoria: {
        fontSize: 13,
        color: '#888',
        marginBottom: 4,
    },
    descripcion: {
        fontSize: 14,
        color: '#444',
        marginBottom: 6,
    },
    precio: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#388e3c',
    },
    imagen: {
        width: 80,
        height: 80,
        borderRadius: 12,
        backgroundColor: '#f0f0f0',
    },
});
