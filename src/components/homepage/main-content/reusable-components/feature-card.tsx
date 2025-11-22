import { ReactNode } from "react";
import {View,Text} from "react-native";

interface FeatureCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    bgColor: string;
}

export function FeatureCard({ icon, title, description, bgColor }: FeatureCardProps) {
    return (
        <View
            style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 16,
                padding: 24,
                margin: 8,
                flexDirection: "row",
                alignItems: "center",
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 10,
                elevation: 2,
                borderWidth: 1,
                borderColor: "#F3F4F6",
            }}
        >
            {/* Icon container */}
            <View
                style={{
                    backgroundColor: bgColor,
                    padding: 12,
                    borderRadius: 12,
                    marginRight: 12,
                }}
            >
                {icon}
            </View>

            {/* Text */}
            <View style={{ flex: 1 }}>
                <Text
                    style={{
                        fontFamily: "Inter_700Bold",
                        fontSize: 16,
                        color: "#111827",
                        marginBottom: 4,
                    }}
                >
                    {title}
                </Text>

                <Text
                    style={{
                        fontFamily: "Inter_400Regular",
                        fontSize: 14,
                        color: "#4B5563",
                    }}
                >
                    {description}
                </Text>
            </View>
        </View>
    );
}
