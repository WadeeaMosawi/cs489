import {ScrollView} from "react-native";
import StatsGrid from "@/src/components/dashboard/overview/stats-grid";
import PopularBooks from "@/src/components/dashboard/graphs/popular-books";
import {PopularBook} from "@/src/types/popular-books";
import BorrowingTrends from "@/src/components/dashboard/graphs/borrowing-trends";


const popularBooks: PopularBook[] = [
    { title: "The Great Gatsby", count: 89, percentage: 0.89 },
    { title: "1984", count: 76, percentage: 0.76 },
    { title: "To Kill a Mockingbird", count: 65, percentage: 0.65 },
    { title: "Pride and Prejudice", count: 58, percentage: 0.58 },
    { title: "The Catcher in the Rye", count: 45, percentage: 0.45 },
];

const borrowingData = [
    { day: "Mon", value: 45 },
    { day: "Tue", value: 52 },
    { day: "Wed", value: 38 },
    { day: "Thu", value: 71 },
    { day: "Fri", value: 60 },
    { day: "Sat", value: 42 },
    { day: "Sun", value: 33 },
];

export default function Overview(){
    return(
        <ScrollView>
            <StatsGrid/>
            <PopularBooks books={popularBooks} onViewAll={() => console.log("View all pressed!")} />
            <BorrowingTrends data={borrowingData} />
        </ScrollView>
    );
}