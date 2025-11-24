import { View, Text } from "react-native";
import { PopularBook } from "@/src/types/popular-books";

interface PopularBooksProps {
    books: PopularBook[];
    onViewAll?: () => void;
}

export default function PopularBooks({ books, onViewAll }: PopularBooksProps) {
    return (
        <View
            style={{
                backgroundColor: "white",
                borderRadius: 16,
                padding: 18,
                marginTop: 16,
                marginHorizontal: 16,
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
                    marginBottom: 14,
                }}
            >
                <Text style={{ fontSize: 18, fontWeight: "700" }}>Popular Books</Text>
                <Text
                    style={{ color: "#3B82F6", fontSize: 14, fontWeight: "600" }}
                    onPress={onViewAll}
                >
                    View All
                </Text>
            </View>


            {books.map((book, index) => (
                <View key={index} style={{ marginBottom: 18 }}>
                    <Text style={{ fontSize: 14, color: "#333", marginBottom: 4 }}>
                        {book.title}
                    </Text>

                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                        }}
                    >
                        <View
                            style={{
                                flex: 1,
                                height: 14,
                                backgroundColor: "#E5E7EB",
                                borderRadius: 7,
                                overflow: "hidden",
                                marginRight: 10,
                            }}
                        >
                            <View
                                style={{
                                    width: `${book.percentage * 100}%`,
                                    height: "100%",
                                    backgroundColor: "#3B82F6",
                                }}
                            />
                        </View>

                        <Text style={{ fontSize: 14, fontWeight: "600" }}>
                            {book.count}
                        </Text>
                    </View>
                </View>
            ))}
        </View>
    );
}
