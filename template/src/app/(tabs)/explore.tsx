import React, { useState } from "react";
import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { Header } from "@/components/layout/Header";
import { Input, Card, Typography } from "@/components/ui";
import { Search } from "lucide-react-native";
import { useTheme } from "@/hooks/useTheme";
import { useDebounce } from "@/hooks/useDebounce";

export default function ExploreScreen() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);
  const { colors } = useTheme();

  return (
    <Screen scrollable>
      <Header title="Explore" />
      <View className="gap-4 py-4">
        <Input
          placeholder="Search..."
          value={query}
          onChangeText={setQuery}
          leftIcon={<Search size={18} color={colors.muted} />}
        />

        {debouncedQuery.length > 0 && (
          <Card variant="flat">
            <Typography muted>
              Searching for: <Typography>{debouncedQuery}</Typography>
            </Typography>
          </Card>
        )}

        <Card>
          <Typography variant="label">useDebounce Demo</Typography>
          <Typography variant="bodySmall" muted className="mt-1">
            Type in the search box. The debounced value updates after 400ms pause.
          </Typography>
        </Card>
      </View>
    </Screen>
  );
}
