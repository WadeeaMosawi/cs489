import {Feather} from "@expo/vector-icons";
import {View, Text} from "react-native";


export default function Header(){
    return(
        <View style={{flexDirection: "row", alignItems:"center",justifyContent: "space-between",padding: 16,backgroundColor:"#FFFFFF"}}>
            <View><Feather name="menu" size={32} color="#4B5563"/></View>
            <Text style={{fontFamily: "Inter_700Bold" , fontSize:18 , color: "#111827"}}>Dashboard</Text>
            <Feather name="bell" size={26} color="black" />

        </View>
    );
}