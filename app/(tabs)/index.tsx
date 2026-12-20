import { Text, View } from "react-native";
import React from  "react"
import "../../global.css";
import {Link} from "expo-router";

export default function Index() {
  return (
   <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
       <Link href = "/onboarding" className= "mt-4 rounded bg-primary text-white">Go to Onboarding</Link>
       <Link href = "/(auth)/sign-in" className= "mt-4 rounded bg-primary text-white">Go to Signin</Link>
       <Link href = "/(auth)/sign-up" className= "mt-4 rounded bg-primary text-white">Go to Signup</Link>
       <Link href = {{
           pathname: "/subcriptions/[id]",
           params: { id : "Claude"},
       }}>Claude Max Subscription</Link>
    </View>
  );
}
