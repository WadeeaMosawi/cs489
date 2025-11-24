import { View, Text } from "react-native";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

interface BorrowingTrendsProps {
    data: { day: string; value: number }[];
}

export default function BorrowingTrends({ data }: BorrowingTrendsProps) {
    return (
        <View
            style={{
                backgroundColor: "white",
                borderRadius: 16,
                padding: 18,
                marginTop: 16,
                shadowColor: "#000",
                shadowOpacity: 0.06,
                shadowRadius: 4,
                elevation: 2,
            }}
        >
            {/* Header */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 16,
                    alignItems: "center",
                }}
            >
                <Text style={{ fontSize: 18, fontWeight: "700" }}>
                    Borrowing Trends
                </Text>

                <View
                    style={{
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                        borderRadius: 10,
                        borderWidth: 1,
                        borderColor: "#E5E7EB",
                    }}
                >
                    <Text style={{ fontSize: 14, color: "#444" }}>Last 7 days</Text>
                </View>
            </View>

            {/* Chart Area */}
            <View style={{ flexDirection: "row", height: 220 }}>
                <YAxis
                    dataKey="value"
                    domain={[30, 80]}
                    tick={{ fontSize: 12 }}
                    style={{ marginRight: 10 }}
                />

                <View style={{ flex: 1 }}>
                    <LineChart width={300} height={220} data={data}>
                        <CartesianGrid stroke="#eee" />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#10B981"
                            strokeWidth={3}
                            dot={{ r: 5, strokeWidth: 2, stroke: "#10B981", fill: "white" }}
                        />
                        <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                    </LineChart>
                </View>
            </View>
        </View>
    );
}
