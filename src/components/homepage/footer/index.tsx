import { View, Text, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";

export default function Footer() {
    return (
        <View
            style={{
                backgroundColor: "#1F2937",
                width: "100%",
                paddingVertical: 20,
                alignItems: "center",
                marginTop: 30,
            }}
        >

            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 8,
                }}
            >

                <View
                    style={{
                        backgroundColor: "#2563EB",
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 8,
                    }}
                >
                    <Feather name="book" size={16} color="#FFFFFF" />
                </View>

                <Text
                    style={{
                        fontFamily: "Inter_700Bold",
                        fontSize: 16,
                        color: "#FFFFFF",
                    }}
                >
                    LibMS
                </Text>
            </View>


            <Text
                style={{
                    color: "#D1D5DB", // gray-300
                    fontFamily: "Inter_400Regular",
                    fontSize: 12,
                    marginBottom: 12,
                    textAlign: "center",
                }}
            >
                © 2024 Library Management System. All rights reserved.
            </Text>


            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    gap: 30,
                }}
            >
                <Text style={{ color: "#9CA3AF", fontSize: 13 }}>Privacy</Text>
                <Text style={{ color: "#9CA3AF", fontSize: 13 }}>Terms</Text>
                <Text style={{ color: "#9CA3AF", fontSize: 13 }}>Support</Text>
            </View>
        </View>
    );
}
