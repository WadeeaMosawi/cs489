import { View, Text } from "react-native";

export default function StatsCard() {
    return (
        <View
            style={{
                backgroundColor: "#F9FAFB",
                borderRadius: 16,
                padding: 20,
                flexDirection: "row",
                justifyContent: "space-around",
                alignItems: "center",
                marginVertical: 20,
                width: "100%",
            }}>

            <View style={{ alignItems: "center" }}>
                <Text
                    style={{
                        fontFamily: "Inter_700Bold",
                        fontSize: 24,
                        color: "#2563EB",
                    }}
                >
                    10K+
                </Text>
                <Text
                    style={{
                        fontFamily: "Inter_400Regular",
                        fontSize: 12,
                        color: "#4B5563",
                        marginTop: 4,
                    }}
                >
                    Books Managed
                </Text>
            </View>

            <View style={{ alignItems: "center" }}>
                <Text
                    style={{
                        fontFamily: "Inter_700Bold",
                        fontSize: 24,
                        color: "#2563EB",
                    }}
                >
                    5K+
                </Text>
                <Text
                    style={{
                        fontFamily: "Inter_400Regular",
                        fontSize: 12,
                        color: "#4B5563",
                        marginTop: 4,
                    }}
                >
                    Active Members
                </Text>
            </View>
        </View>
    );
}
