import {View,Image,Text} from "react-native"
import { Feather } from "@expo/vector-icons";

export default function Header(){
    return(
        <View style={{flexDirection: "row", alignItems:"center",justifyContent: "space-between",padding: 16}}>
            <View style={{flexDirection: "row", alignItems:"center"}}>
                <View
                    style={{
                        backgroundColor: "#2563EB",
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 8,
                    }}
                >
                    <Feather name="book" size={20} color="#FFFFFF" />
                </View>
                <Text style={{fontFamily: "Inter_700Bold"}}>LibMs</Text>
            </View>
            <View><Feather name="menu" size={32} color="#4B5563"/></View>
        </View>
    );
}