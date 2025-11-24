import { View } from "react-native";
import StatCard from "@/src/components/dashboard/overview/reusable-components/statistics-card";
import { Ionicons,MaterialCommunityIcons } from "@expo/vector-icons";
import WideStatCard from "@/src/components/dashboard/overview/reusable-components/wide-stat-card";

export default function StatsGrid() {
    return (
        <View style={{ marginTop: 20 , marginHorizontal:20 }}>
            <View style={{ flexDirection: "row" }}>
                <StatCard
                    icon={<Ionicons name="book-outline" size={24} color="#3D65F3" />}
                    iconColor="#3D65F3"
                    value="2,847"
                    label="Total Books"
                    change="+12% vs last month"
                    changeColor="#1BAE70"
                />

                <StatCard
                    icon={<Ionicons name="people-outline" size={24} color="#33C36F" />}
                    iconColor="#33C36F"
                    value="1,234"
                    label="Total Members"
                    change="+8% vs last month"
                    changeColor="#1BAE70"
                />
            </View>


            <View style={{ flexDirection: "row" }}>
                <StatCard
                    icon={
                        <MaterialCommunityIcons
                            name="book-open-variant"
                            size={24}
                            color="#A855F7"
                        />
                    }
                    iconColor="#A855F7"
                    value="456"
                    label="Books Borrowed"
                    change="+15% this week"
                    changeColor="#1BAE70"
                />

                <StatCard
                    icon={<MaterialCommunityIcons name="alert" size={24} color="#EF4444" />}
                    iconColor="#EF4444"
                    value="23"
                    label="Overdue Books"
                    change="-5% vs last week"
                    changeColor="#EF4444"
                />

            </View>
            <WideStatCard
                icon={<Ionicons name="cash-outline" size={24} color="#FBBF24" />}
                iconColor="#FBBF24"
                value="$1,567"
                label="Fines Collected"
                percent="+22%"
                percentColor="#22C55E"
                progress={0.75}
            />
        </View>
    );
}
