import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { View } from "react-native-web";

type StackEntry = {
  name: string;
  params: Record<string, any>;
  key: string;
};

type NavigationContextValue = {
  navigate: (name: string, params?: Record<string, any>) => void;
  push: (name: string, params?: Record<string, any>) => void;
  replace: (name: string, params?: Record<string, any>) => void;
  goBack: () => void;
  popToTop: () => void;
  canGoBack: () => boolean;
  reset: (state: { index: number; routes: Array<{ name: string; params?: Record<string, any> }> }) => void;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);
const RouteContext = createContext<{ name: string; params: Record<string, any>; key: string }>({
  name: "Home",
  params: {},
  key: "Home-0",
});

type ScreenConfig = {
  name: string;
  component: React.ComponentType<any>;
};

const ROUTE_ALIASES: Record<string, string> = {
  Login: "LoginScreen",
  Signup: "SignupScreen",
  ForgotPassword: "ForgotPasswordScreen",
  Profile: "ProfileScreen",
};

export const NavigationContainer: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return <View style={{ flex: 1, width: "100%", height: "100%" }}>{children}</View>;
};

export function createNativeStackNavigator() {
  const Navigator: React.FC<{
    initialRouteName?: string;
    screenOptions?: Record<string, any>;
    children?: React.ReactNode;
  }> = ({ initialRouteName, children }) => {
    const screens: ScreenConfig[] = [];
    React.Children.forEach(children, (child) => {
      if (React.isValidElement<{ name: string; component: React.ComponentType<any> }>(child)) {
        if (child.props?.name && child.props?.component) {
          screens.push({
            name: child.props.name,
            component: child.props.component,
          });
        }
      }
    });

    const firstRoute = initialRouteName || screens[0]?.name || "Home";
    const [stack, setStack] = useState<StackEntry[]>([
      { name: firstRoute, params: {}, key: `${firstRoute}-0` },
    ]);

    const resolveName = (name: string) => {
      if (screens.some((s) => s.name === name)) return name;
      if (ROUTE_ALIASES[name] && screens.some((s) => s.name === ROUTE_ALIASES[name])) {
        return ROUTE_ALIASES[name];
      }
      return name;
    };

    const navigate = useCallback((name: string, params: Record<string, any> = {}) => {
      const target = resolveName(name);
      setStack((prev) => [
        ...prev,
        { name: target, params, key: `${target}-${prev.length}-${Date.now()}` },
      ]);
    }, []);

    const push = navigate;

    const replace = useCallback((name: string, params: Record<string, any> = {}) => {
      const target = resolveName(name);
      setStack((prev) => [
        ...prev.slice(0, -1),
        { name: target, params, key: `${target}-${prev.length}-${Date.now()}` },
      ]);
    }, []);

    const goBack = useCallback(() => {
      setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    }, []);

    const popToTop = useCallback(() => {
      setStack((prev) => (prev.length > 1 ? [prev[0]] : prev));
    }, []);

    const canGoBack = useCallback(() => stack.length > 1, [stack.length]);

    const reset = useCallback(
      (state: { index: number; routes: Array<{ name: string; params?: Record<string, any> }> }) => {
        if (!state?.routes?.length) return;
        setStack(
          state.routes.map((r, i) => ({
            name: resolveName(r.name),
            params: r.params ?? {},
            key: `${r.name}-${i}-${Date.now()}`,
          }))
        );
      },
      []
    );

    const navValue: NavigationContextValue = {
      navigate,
      push,
      replace,
      goBack,
      popToTop,
      canGoBack,
      reset,
    };

    const currentEntry = stack[stack.length - 1];
    const activeScreen = screens.find((s) => s.name === currentEntry.name) || screens[0];

    if (!activeScreen) return null;
    const ScreenComponent = activeScreen.component;

    return (
      <NavigationContext.Provider value={navValue}>
        <RouteContext.Provider value={currentEntry}>
          <View
            key={currentEntry.key}
            style={{ flex: 1, width: "100%", height: "100%", position: "relative", overflow: "hidden" }}
          >
            <ScreenComponent navigation={navValue} route={currentEntry} />
          </View>
        </RouteContext.Provider>
      </NavigationContext.Provider>
    );
  };

  const Screen: React.FC<{
    name: string;
    component: React.ComponentType<any>;
    options?: Record<string, any>;
  }> = () => null;

  return { Navigator, Screen };
}

export function useNavigation<T = NavigationContextValue>(): T {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    return {
      navigate: () => {},
      push: () => {},
      replace: () => {},
      goBack: () => {},
      popToTop: () => {},
      canGoBack: () => false,
      reset: () => {},
    } as unknown as T;
  }
  return ctx as unknown as T;
}

export function useRoute() {
  return useContext(RouteContext);
}

export function useFocusEffect(effect: () => void | (() => void)) {
  useEffect(() => {
    return effect();
  }, [effect]);
}
