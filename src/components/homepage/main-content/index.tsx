import Welcome from "@/src/components/homepage/main-content/welcome";
import KeyFeatures from "@/src/components/homepage/main-content/key-features";
import {ScrollView} from "react-native";
import StatsCard from "@/src/components/homepage/main-content/statistics";
import CTABox from "@/src/components/homepage/main-content/cta-box";


export default function MainContent(){
    return(
        <>
            <Welcome />
            <KeyFeatures />
            <StatsCard />
            <CTABox />
        </>

    );
}