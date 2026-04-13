import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-success">
                Welcome to Nativewind!
            </Text>
            <Link href="/onboarding" className="mt-4 px-4 py-2 bg-primary rounded">
                <Text className="text-white">Go to Onboarding</Text>
            </Link>
            <Link href="/(auth)/signIn" className="mt-4 px-4 py-2 bg-primary rounded">
                <Text className="text-white">Go to Sign In</Text>
            </Link>
            <Link href="/(auth)/signUp" className="mt-4 px-4 py-2 bg-primary rounded">
                <Text className="text-white">Go to Sign Up</Text>
            </Link>
            

            <Link href="/subscriptions/Spotify">Go to Spotify</Link>
            <Link href = {{pathname : "/subscriptions/[id]", params : {id : "SPOT-143"}}}>Go to Netflix</Link>
        </View>
    );
}