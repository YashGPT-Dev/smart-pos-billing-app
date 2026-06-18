import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import BillingScreen from "../screens/BillingScreen";
import HistoryScreen from "../screens/HistoryScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Billing" component={BillingScreen} />

      <Tab.Screen name="History" component={HistoryScreen} />

      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
