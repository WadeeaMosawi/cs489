import { View, Text } from "react-native";
import { ReactNode } from "react";

interface WideStatCardProps {
    icon: ReactNode;
    iconColor?: string;
    value: string | number;
    label: string;
    percent: string;
    percentColor: string;
    progress: number;
}

export default function WideStatCard({
                                         icon,
                                         iconColor = "#000",
                                         value,
                                         label,
                                         percent,
                                         percentColor,
                                         progress,
                                     }: WideStatCardProps) {
    return (
        <View
            style={{
                backgroundColor: "white",
                borderRadius: 16,
                padding: 18,
                marginVertical: 8,
                shadowColor: "#000",
                shadowOpacity: 0.06,
                shadowRadius: 4,
                elevation: 2,
            }}
        >

            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 12,
                    alignItems: "center",
                }}
            >
                <View
                    style={{
                        backgroundColor: `${iconColor}20`,
                        padding: 10,
                        borderRadius: 10,
                    }}
                >
                    {icon}
                </View>

                <Text style={{ fontSize: 14, fontWeight: "600", color: percentColor }}>
                    {percent}
                </Text>
            </View>


            <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 4 }}>
                {value}
            </Text>


            <Text style={{ fontSize: 14, color: "#7A7A7A", marginBottom: 14 }}>
                {label}
            </Text>


            <View
                style={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: "#E5E7EB",
                    overflow: "hidden",
                }}
            >
                <View
                    style={{
                        width: `${progress * 100}%`,
                        height: "100%",
                        backgroundColor: "#FBBF24",
                    }}
                />
            </View>
        </View>
    );
}
