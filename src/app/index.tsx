import {
    Alert,
    StyleSheet,
    Text,
    Button,
    Pressable,
    TouchableOpacity,
    ScrollView,
    ActivityIndicator
} from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import {Image} from "expo-image";


export default function HomeScreen() {
    const click = () => {
        Alert.alert("Button Pressed");
    };
    const press = () => {
        Alert.alert("Image Pressed");
    };
    return (
        <SafeAreaView style={styles.container}>
            <ActivityIndicator/>
            <ActivityIndicator size={"large"}/>
            <ActivityIndicator size={"large"} color={"green"} />
            <Text style={
                {
                    textAlign: "center",
                    fontSize: 50,
                    fontWeight: "bold",
                    color: "red"
                }
            }>
                Hello World
            </Text>

            <Text
                style={
                    {
                        textDecorationLine: "underline",
                        color: "red",
                    }
                } onPress={() => Alert.alert("Text Pressed!")}>
                Press here
            </Text>
            <Text>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
                deserunt mollit anim id est laborum.
            </Text>

            <Image source={require('@/assets/apple.jpg')} style={styles.image}></Image>
            <Image
                source={{
                    uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5N0CWUl2YJ8pKBrFpipVA7irzrxrffou7tSpwpKAeQQ&s=10',
                }}
                style={styles.image}
            />
            <Button title="Click Me" onPress={click}/>


            <Pressable onPress={press}>
                <Image
                    source={{
                        uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwiSJ_4oIOONoWzzQn-RO_s624lGjQnHplHogEo1HZGA&s=10',
                    }}
                    style={styles.image}
                />
            </Pressable>


            <TouchableOpacity>
                <Image
                    source={{
                        uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvThhPGFMjmP2S2dCHaCYN1z6EgKraWFP2o4spRXXInA&s=10',
                    }}
                    style={styles.image}
                />
            </TouchableOpacity>

            <ScrollView style={{width: "100%"}} contentContainerStyle={{padding: 20}}>
                <Text style={{fontSize: 28, fontWeight: "bold", marginBottom: 20}}>
                    React Native Components
                </Text>

                <Image
                    source={require("@/assets/apple.jpg")}
                    style={{
                        width: 200,
                        height: 200,
                        alignSelf: "center",
                        marginBottom: 20,
                    }}
                />

                <Button
                    title="Click Me"
                    onPress={() => Alert.alert("Button Clicked!")}
                />

                <Text style={{marginTop: 20, fontSize: 18}}>
                    📱 Scroll down to see more content.
                </Text>

                <Text style={{marginTop: 15}}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </Text>

                <Text style={{marginTop: 15}}>
                    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </Text>

                <Text style={{marginTop: 15}}>
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                </Text>

                <Text style={{marginTop: 15}}>
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
                </Text>

                <Text style={{marginTop: 15}}>
                    Excepteur sint occaecat cupidatat non proident.
                </Text>

                <Image
                    source={{
                        uri: "https://picsum.photos/300/200",
                    }}
                    style={{
                        width: 300,
                        height: 200,
                        alignSelf: "center",
                        marginVertical: 20,
                    }}
                />

                <Text style={{fontSize: 20, fontWeight: "bold", marginBottom: 10}}>
                    More Items
                </Text>

                {Array.from({length: 20}).map((_, index) => (
                    <Text
                        key={index}
                        style={{
                            padding: 15,
                            marginBottom: 10,
                            backgroundColor: "#f2f2f2",
                            borderRadius: 10,
                        }}
                    >
                        Item #{index + 1}
                    </Text>
                ))}
            </ScrollView> </SafeAreaView>


    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
    },
    image: {
        width: 100,
        height: 100,

    }
});
