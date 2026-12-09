declare module "react-native-web" {
  import type * as React from "react";

  export type StyleProp<T> = T | T[] | null | undefined | false;
  export type ViewStyle = Record<string, any>;
  export type TextStyle = Record<string, any>;
  export type ImageStyle = Record<string, any>;

  export interface ViewProps {
    style?: StyleProp<ViewStyle>;
    children?: React.ReactNode;
    pointerEvents?: "auto" | "none" | "box-none" | "box-only";
    onLayout?: (event: any) => void;
    [key: string]: any;
  }

  export const View: React.ComponentType<ViewProps>;
  export const Text: React.ComponentType<any>;
  export const TextInput: React.ComponentType<any>;
  export const TouchableOpacity: React.ComponentType<any>;
  export const Pressable: React.ComponentType<any>;
  export const ScrollView: React.ComponentType<any>;
  export const Image: React.ComponentType<any>;
  export const ActivityIndicator: React.ComponentType<any>;
  export const Modal: React.ComponentType<any>;
  export const StatusBar: React.ComponentType<any>;

  export interface FlatListProps<ItemT = any> {
    data: ReadonlyArray<ItemT> | null | undefined;
    renderItem: (info: { item: ItemT; index: number }) => React.ReactElement | null;
    keyExtractor?: (item: ItemT, index: number) => string;
    horizontal?: boolean;
    showsHorizontalScrollIndicator?: boolean;
    showsVerticalScrollIndicator?: boolean;
    contentContainerStyle?: StyleProp<ViewStyle>;
    style?: StyleProp<ViewStyle>;
    [key: string]: any;
  }
  export function FlatList<ItemT = any>(props: FlatListProps<ItemT>): React.ReactElement | null;

  export const StyleSheet: {
    create<T extends Record<string, any>>(styles: T): T;
    flatten(style: any): any;
    hairlineWidth: number;
    absoluteFill: ViewStyle;
    absoluteFillObject: ViewStyle;
  };

  export const Dimensions: {
    get(dim: "window" | "screen"): {
      width: number;
      height: number;
      scale: number;
      fontScale: number;
    };
    addEventListener(type: string, handler: (dims: any) => void): { remove: () => void };
  };

  export const Alert: {
    alert(title: string, message?: string, buttons?: any[], options?: any): void;
  };

  export const Animated: {
    Value: new (value: number) => any;
    View: React.ComponentType<any>;
    Text: React.ComponentType<any>;
    ScrollView: React.ComponentType<any>;
    timing(value: any, config: any): { start: (cb?: (result: any) => void) => void; stop: () => void };
    spring(value: any, config: any): { start: (cb?: (result: any) => void) => void; stop: () => void };
    sequence(animations: any[]): { start: (cb?: (result: any) => void) => void; stop: () => void };
    parallel(animations: any[]): { start: (cb?: (result: any) => void) => void; stop: () => void };
    loop(animation: any, config?: any): { start: (cb?: (result: any) => void) => void; stop: () => void };
  };

  export const Platform: {
    OS: "web" | "ios" | "android";
    select<T>(specifics: { web?: T; ios?: T; android?: T; default?: T }): T;
  };
}

declare module "expo" {
  import type * as React from "react";
  export function registerRootComponent(component: React.ComponentType<any>): void;
}

declare function require(id: string): any;
