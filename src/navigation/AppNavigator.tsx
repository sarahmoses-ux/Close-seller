// AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import NotificationsScreen from '../screens/Notifications/NotificationsScreen';
import BuyerProfileScreen from '../screens/ProfileSettings/BuyerProfileScreen';
import UpdateProfileScreen from '../screens/ProfileSettings/UpdateProfileScreen';
import ResetPasswordScreen from '../screens/ProfileSettings/ResetPasswordScreen';
import SecuritySettingsScreen from '../screens/SecurityPrivacy/SecuritySettingsScreen';
import ChooseSecurityMethodScreen from '../screens/SecurityPrivacy/ChooseSecurityMethodScreen';
import TwoFactorEnabledScreen from '../screens/SecurityPrivacy/TwoFactorEnabledScreen';
import EnterOtpCodeScreen from '../screens/SecurityPrivacy/EnterOtpCodeScreen';
import AuthenticatorAppScreen from '../screens/SecurityPrivacy/AuthenticatorAppScreen';
import RaiseDisputeScreen from '../screens/RaiseDispute/RaiseDisputeScreen';
import PointsRewardScreen from '../screens/PointsRewards/PointsRewardScreen';
import MyVouchersScreen from '../screens/Vouchers/VouchersScreen';

export type RootStackParamList = {
  Notifications: undefined;
  BuyerProfile: undefined;
  UpdateProfile: undefined;
  ResetPassword: undefined;
  SecuritySettings: undefined;
  ChooseSecurityMethod: undefined;
  TwoFactorEnabled: undefined;
  EnterOtpCode: { method: string };
  AuthenticatorApp: undefined;
  RaiseDispute: { orderId: string };
  MyVouchers: undefined;
  PointsReward: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="BuyerProfile"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="BuyerProfile" component={BuyerProfileScreen} />
        <Stack.Screen name="UpdateProfile" component={UpdateProfileScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
        <Stack.Screen name="SecuritySettings" component={SecuritySettingsScreen} />
        <Stack.Screen name="ChooseSecurityMethod" component={ChooseSecurityMethodScreen} />
        <Stack.Screen name="TwoFactorEnabled" component={TwoFactorEnabledScreen} />
        <Stack.Screen name="EnterOtpCode" component={EnterOtpCodeScreen} />
        <Stack.Screen name="AuthenticatorApp" component={AuthenticatorAppScreen} />
        <Stack.Screen name="RaiseDispute" component={RaiseDisputeScreen} />
        <Stack.Screen name="MyVouchers" component={MyVouchersScreen} />
        <Stack.Screen name="PointsReward" component={PointsRewardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;