import Header from "@/src/components/dashboard/header"
import {ScrollView} from "react-native";
import Overview from "@/src/components/dashboard/overview";


export default function Dashboard(){
    return(
        <>
            <Header />
            <ScrollView>
                <Overview/>
            </ScrollView>
        </>
    );
}