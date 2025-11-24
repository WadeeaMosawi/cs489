import { View, Text } from "react-native";
import { ReactNode } from "react";

interface StatCardProps {
    icon: ReactNode;
    iconColor?: string;
    bgColor?: string;
    value: string | number;
    label: string;
    change: string;
    changeColor: string;
}

export default function StatCard({
                                     icon,
                                     iconColor = "#000",
                                     bgColor = "#F5F7FF",
                                     value,
                                     label,
                                     change,
                                     changeColor,
                                 }: StatCardProps) {
    return (
        <View
            style={{
                flex: 1,
                backgroundColor: bgColor,
                borderRadius: 14,
                padding: 16,
                margin: 6,
                shadowColor: "#000",
                shadowOpacity: 0.06,
                shadowRadius: 4,
                elevation: 2,
            }}
        >
            <View
                style={{
                    backgroundColor: `${iconColor}20`,
                    padding: 8,
                    borderRadius: 10,
                    alignSelf: "flex-start",
                    marginBottom: 10,
                }}
            >
                {icon}
            </View>

            <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 4 }}>
                {value}
            </Text>

            <Text style={{ fontSize: 14, color: "#7A7A7A", marginBottom: 6 }}>
                {label}
            </Text>

            <Text style={{ fontSize: 12, fontWeight: "600", color: changeColor }}>
                {change}
            </Text>
        </View>
    );
}
