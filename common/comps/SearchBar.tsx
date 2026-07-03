import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  View,
  TextInput,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  Animated,
  TextInputProps,
  ViewStyle,
} from "react-native";
import { Feather } from "@expo/vector-icons";

// ─── Types ────────────────────────────────────────────────────────────────────

interface SearchBarProps {
  onSearch: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  loading?: boolean;
  autoFocus?: boolean;
  style?: ViewStyle;
  inputProps?: Omit<TextInputProps, "value" | "onChangeText" | "placeholder">;
}

// ─── Hook: useDebounce ────────────────────────────────────────────────────────

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function SearchBar({
  onSearch,
  placeholder = "Search...",
  debounceMs = 300,
  loading = false,
  autoFocus = false,
  style,
  inputProps,
}: SearchBarProps) {
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const debouncedValue = useDebounce(value, debounceMs);
  const inputRef = useRef<TextInput>(null);

  // Animated focus ring opacity
  const focusAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(focusAnim, {
      toValue: isFocused ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [isFocused]);

  // Fire onSearch when debounced value changes
  useEffect(() => {
    onSearch(debouncedValue);
  }, [debouncedValue]);

  const handleClear = useCallback(() => {
    setValue("");
    onSearch("");
    inputRef.current?.focus();
  }, [onSearch]);

  const borderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#e5e7eb", "#2563eb"],
  });

  // Right slot: spinner > clear button > nothing
  const renderRight = () => {
    if (loading) {
      return (
        <ActivityIndicator
          size="small"
          color="#6b7280"
          style={styles.rightSlot}
        />
      );
    }
    if (value.length > 0) {
      return (
        <Pressable
          onPress={handleClear}
          style={styles.rightSlot}
          hitSlop={8}
          accessibilityLabel="Clear search"
          accessibilityRole="button"
        >
          <View style={styles.clearBtn}>
            <Feather name="x" size={11} color="#6b7280" />
          </View>
        </Pressable>
      );
    }
    return <View style={styles.rightSlot} />;
  };

  return (
    <Animated.View style={[styles.container, { borderColor }, style]}>
      <Feather
        name="search"
        size={16}
        color={isFocused ? "#2563eb" : "#9ca3af"}
        style={styles.searchIcon}
      />

      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={setValue}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        autoFocus={autoFocus}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        returnKeyType="search"
        clearButtonMode="never"
        style={styles.input}
        accessibilityLabel="Search input"
        {...inputProps}
      />

      {renderRight()}
    </Animated.View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1.5,
    paddingHorizontal: 10,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
    paddingVertical: 0, // removes Android vertical offset
  },
  rightSlot: {
    width: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  clearBtn: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
  },
});
