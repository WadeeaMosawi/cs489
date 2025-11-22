import { View, Text, Pressable } from "react-native";

export default function CTABox() {
    return (
        <View
            style={{
                backgroundColor: "#2563EB",
                borderRadius: 20,
                paddingVertical: 10,
                paddingHorizontal: 20,
                margin: 20,
                alignItems: "center",
                width: "90%",
            }}
        >

            <Text
                style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 20,
                    color: "#FFFFFF",
                    textAlign: "center",
                    marginBottom: 8,
                }}
            >
                Ready to Get Started?
            </Text>

            <Text
                style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 14,
                    color: "#E3EAFD",
                    textAlign: "center",
                    marginBottom: 20,
                    lineHeight: 20,
                }}
            >
                Join thousands of libraries already using our{`\n`}system
            </Text>


            <Pressable
                onPress={() => console.log("Start Free Trial")}
                style={{
                    backgroundColor: "#FFFFFF",
                    paddingVertical: 12,
                    paddingHorizontal: 40,
                    borderRadius: 20,
                }}
            >
                <Text
                    style={{
                        color: "#2563EB",
                        fontFamily: "Inter_700Bold",
                        fontSize: 16,
                        textAlign: "center",
                    }}
                >
                    Start Free Trial
                </Text>
            </Pressable>
        </View>
    );
}
