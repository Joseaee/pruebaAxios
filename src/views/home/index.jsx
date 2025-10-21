import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp }from 'react-native-responsive-screen';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';

import CustomButton from '../../components/customButton/customButton';

function Home() {

    return (
        <View style={{ flex: 1, backgroundColor: '#d1f3ffff', alignItems: 'center' }}>
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={styles.title}>AllStore</Text>
                <FontAwesome5 name="store" size={wp('40%')} color="black" />
            </View>
            <View style={{ flex: 1, flexDirection: 'row' }}>
                <CustomButton 
                    text={ 'Añadir Producto' }
                    screen={ 'AddProduct' }
                    icon={<AntDesign name="plus-circle" size={wp('15%')} color="black" />}
                />
                <CustomButton
                    text={ 'Productos' }
                    screen={ 'ProductList' }
                    icon={ <AntDesign name="unordered-list" size={wp('15%')} color="black" /> }
                />
                <CustomButton
                    text={ 'Buscar Producto' }
                    screen={ 'SearchProduct' }
                    icon={ <Entypo name="magnifying-glass" size={wp('15%')}color="black" /> }
                />
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    title: {
        fontSize: 50,
        textAlign: 'center',
        marginTop: 8,
        letterSpacing: 1,
    },
    input: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#eaeaea',
        padding: hp('.8%'),
        borderWidth: 2,
        borderColor: '#bbb',
        borderRadius: 20,
        marginHorizontal: hp('2%'),
        marginVertical: hp('2%')
    },
    parrafo: {
        display: 'flex',
        width: wp('90%'),
        flexDirection: 'row',
        alignItems: 'flex-start',
        color: '#222',
        textAlign: 'start',
        marginHorizontal: hp('2%'),
        marginVertical: hp('2%'),
    },
    text: {
        color: '#383838',
        fontSize: 16,
        letterSpacing: 1,
    },
    redBlock: {
        backgroundColor: '#E31734',
        width: 6,
        height: 20,
        marginEnd: 6,
    },
    contenedor: {
        borderRadius: 10,
        marginHorizontal: hp('2%'), 
        marginVertical: hp('1%'),
        overflow: 'hidden'
    },
});

export default Home;
