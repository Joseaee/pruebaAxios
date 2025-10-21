import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp }from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

export default function CustomButton({ text, icon, screen}) {

    const navigation = useNavigation();

    return (
        <TouchableOpacity style={ styles.button } onPress={() => { navigation.navigate(screen) }}>
            <Text style={ styles.text }>{ text }</Text>
            <View style={ {marginTop: 10} }>
                { icon }
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#dadada50',
        borderColor: '#9d9d9dff',
        borderWidth: 5,
        padding: 20,
        margin: 5,
        borderRadius: 20,
        width: wp('30%'),
        height: hp('15%'),
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        fontSize: hp('1.7%'),
        textAlign: 'center'
    }
});
