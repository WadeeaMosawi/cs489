import {View, Text} from "react-native";
import {FeatureCard} from "@/src/components/homepage/main-content/reusable-components/feature-card";
import {Feather, MaterialIcons} from "@expo/vector-icons";


export default function KeyFeatures(){
    return(
        <View>
            <View>
            <Text
                style={{color : "#1F2937",fontFamily: "Inter_700Bold", fontSize: 20 ,textAlign: "center", marginTop: 40 }}>
                Key Features
            </Text>
            <Text
                style={{color : "#4B5563",fontFamily: "Inter_400Regular", fontSize: 14 ,textAlign: "center" ,marginTop:10}}>
                Everything you need to manage your library{"\n"}
                efficiently
            </Text>
            </View>

            <View>
                <FeatureCard
                    title="Book Management"
                    description="Catalog, organize, and track your entire book collection with ease"
                    bgColor="#E0F2FE"
                    icon={<Feather name="book" size={24} color="#0284C7" />}
                />

                <FeatureCard
                    title="Member Management"
                    description="Register and manage library members with comprehensive profiles"
                    bgColor="#DCFCE7"
                    icon={<MaterialIcons name="groups" size={24} color="#16A34A" />}
                />

                <FeatureCard
                    title="Transactions"
                    description="Handle borrowing, returns, and renewals seamlessly"
                    bgColor="#F3E8FF"
                    icon={<Feather name="repeat" size={24} color="#8B5CF6" />}
                />

                <FeatureCard
                    title="Reports"
                    description="Generate detailed reports on library usage and performance"
                    bgColor="#FEF3C7"
                    icon={<Feather name="bar-chart" size={24} color="#D97706" />}
                />

                <FeatureCard
                    title="Analytics"
                    description="Gain insights with powerful analytics and visualizations"
                    bgColor="#FEE2E2"
                    icon={<Feather name="trending-up" size={24} color="#DC2626" />}
                />
            </View>
        </View>
    );

}