import React from "react";
import { View, type ViewProps } from "react-native-web";

export const SafeAreaProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return <View style={{ flex: 1, width: "100%", height: "100%" }}>{children}</View>;
};

export const SafeAreaView: React.FC<ViewProps & { edges?: string[] }> = ({
  children,
  style,
  ...props
}) => {
  return (
    <View style={[{ flex: 1 }, style]} {...props}>
      {children}
    </View>
  );
};

export const useSafeAreaInsets = () => ({ top: 0, bottom: 0, left: 0, right: 0 });
