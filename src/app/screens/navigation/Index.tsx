import React, { useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import LaunchScreen from "../LaunchScreen";
import HomeScreen from "../HomeScreen";

// Courses
import CourseDescription from "../CourseDescriptionScreen";
import CoursePlayerScreen from "../courses/CoursePlayerScreen";
import ModuleOverviewScreen from "../courses/ModuleOverviewScreen";
import LessonPlayerScreen from "../courses/LessonPlayerScreen";
import CoursesCentralPage from "../CoursesCentralPage";
import LessonVideoMode from "../courses/LessonVideoMode";

import ChallengeCentralPage from "../ChallengeCentralPage";
import ReflectionsCentralPage from "../ReflectionsCentralPage";
import CityMapPage from "../CityMapPage";
import ProfileScreen from "../ProfileScreen";
import ChallengeDetailScreen from "../ChallengeDetailScreen";
import ChallengeGameMode from "../ChallengeGameMode";
import ChallengeCodingMode from "../ChallengeCodingMode";
import LoginScreen from "../LoginScreen";
import SignupScreen from "../SignupScreen";
import ForgotPasswordScreen from "../ForgotPasswordScreen";
import TestScreen from "../Testscreen";
import CreateCoursePage from "../CreateCoursePage";
import BecomeMentorScreen from "../BecomeMentorScreen";
import PathwayScreen from "../PathwayScreen";
import CareerHubScreen from "../CareerHubScreen";
import NotificationsScreen from "../NotificationsScreen";
import BackpackLiveScreen from "../BackpackLiveScreen";
import { authService } from "../../redux/configration/auth.service";

const Stack = createNativeStackNavigator();

const Index: React.FC = () => {
  useEffect(() => {
    let unsub: (() => void) | undefined;
    authService.restoreAuthSession().then((cleanup) => {
      unsub = cleanup;
    });
    return () => {
      unsub?.();
    };
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="LaunchScreen"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="LaunchScreen" component={LaunchScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CourseDescription" component={CourseDescription} />
        <Stack.Screen
          name="CoursePlayerScreen"
          component={CoursePlayerScreen}
        />
        <Stack.Screen
          name="ModuleOverviewScreen"
          component={ModuleOverviewScreen}
        />
        <Stack.Screen
          name="LessonPlayerScreen"
          component={LessonPlayerScreen}
        />

        <Stack.Screen name="LessonVideoMode" component={LessonVideoMode} />
        <Stack.Screen
          name="CoursesCentralPage"
          component={CoursesCentralPage}
        />
        <Stack.Screen
          name="ChallengeCentralPage"
          component={ChallengeCentralPage}
        />
        <Stack.Screen
          name="ReflectionsCentralPage"
          component={ReflectionsCentralPage}
        />
        <Stack.Screen name="CityMapPage" component={CityMapPage} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        <Stack.Screen
          name="ChallengeDetailScreen"
          component={ChallengeDetailScreen}
        />
        <Stack.Screen name="ChallengeGameMode" component={ChallengeGameMode} />
        <Stack.Screen
          name="ChallengeCodingMode"
          component={ChallengeCodingMode}
        />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="SignupScreen" component={SignupScreen} />
        <Stack.Screen
          name="ForgotPasswordScreen"
          component={ForgotPasswordScreen}
        />
        <Stack.Screen name="TestScreen" component={TestScreen} />
        <Stack.Screen name="CreateCoursePage" component={CreateCoursePage} />
        <Stack.Screen
          name="BecomeMentorScreen"
          component={BecomeMentorScreen}
        />
        <Stack.Screen name="PathwayScreen" component={PathwayScreen} />
        <Stack.Screen name="CareerHubScreen" component={CareerHubScreen} />
        <Stack.Screen
          name="NotificationsScreen"
          component={NotificationsScreen}
        />
        <Stack.Screen
          name="BackpackLiveScreen"
          component={BackpackLiveScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Index;
