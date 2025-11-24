import {View, Text, Pressable, Image} from "react-native";
import libraryImage from "@/assets/libraryImage.png"


export default function Welcome(){
    return(
            <View style={{alignItems: "center", marginTop: 40, backgroundColor: "#EFF6FF"}}>
                <Text
                    style={{color : "#1F2937",fontFamily: "Inter_700Bold", fontSize: 24 ,textAlign: "center" }}>
                    Welcome to Library{"\n"}Management System
                </Text>
                <Text
                    style={{color : "#4B5563",fontFamily: "Inter_400Regular", fontSize: 14 ,textAlign: "center" ,marginTop:15}}>
                    Streamline your library operations with our{"\n"}
                    comprehensive management solution. From book {"\n"}
                    cataloging to member registration and borrowing{"\n"}
                    tracking.
                </Text>
                <Pressable onPress={() => console.log("Pressed")}
                style={{
                    marginTop: 20,
                    backgroundColor: "#2563EB",
                    paddingVertical: 12,
                    paddingHorizontal: 120,
                    borderRadius: 8,
                }}>
                    <Text style={{ color: "white", fontWeight: "bold" }}>Get Started</Text>
                </Pressable>

                <Image source={libraryImage} style={{marginTop: 20}}></Image>
            </View>
    );
}