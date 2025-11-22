import Header from "@/src/components/homepage/header";
import MainContent from "@/src/components/homepage/main-content";
import Footer from "@/src/components/homepage/footer";
import {ScrollView} from "react-native";

export default function HomePage(){
    return(
        <>
            <Header />
            <ScrollView>
                <MainContent />
                <Footer />
            </ScrollView>
        </>
    );
}