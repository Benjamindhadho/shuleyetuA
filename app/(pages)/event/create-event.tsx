import { LayeredHeader } from "@/common/comps/LayeredHeader";
import { COLORS, FONT, RADIUS, SHADOW, SPACING } from "@/constants/constants";
import { useCreateEvent } from "@/event/hooks/useCreateEvent";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import DatePicker from "react-native-date-picker";
import { ActivityIndicator, Text, TextInput } from "react-native-paper";

type PickerField = "start" | "end";
type PickerMode = "datetime";

export default function CreateEventPage() {
  const router = useRouter();
  const { createEvent, loading } = useCreateEvent();

  const [title, setTitle] = useState("");
  const [startDatetime, setStartDatetime] = useState<Date | null>(null);
  const [endDatetime, setEndDatetime] = useState<Date | null>(null);
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Picker state
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerField, setPickerField] = useState<PickerField>("start");
  const [tempDate, setTempDate] = useState(new Date());

  const formatDisplay = (date: Date | null) => {
    if (!date) return null;
    return date.toLocaleString("en-KE", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const toISO = (date: Date | null) =>
    date ? date.toISOString().slice(0, 16) : "";

  const openPicker = (field: PickerField) => {
    setPickerField(field);
    setTempDate(
      field === "start"
        ? (startDatetime ?? new Date())
        : (endDatetime ?? startDatetime ?? new Date()),
    );
    setPickerOpen(true);
  };

  const handleConfirm = (date: Date) => {
    setPickerOpen(false);
    if (pickerField === "start") setStartDatetime(date);
    else setEndDatetime(date);
  };

  const isValid = !!title && !!startDatetime && !!endDatetime;

  const handleSubmit = async () => {
    setError(null);
    try {
      await createEvent({
        title,
        startDatetime: toISO(startDatetime),
        endDatetime: toISO(endDatetime),
        description,
      });
      setSuccess(true);
      setTimeout(() => router.back(), 1200);
    } catch (err: any) {
      setError(err?.message || "Failed to create event");
    }
  };

  return (
    <View style={styles.container}>
      <LayeredHeader
        label="Events"
        title="Create Event"
        iconName="calendar-plus"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ─── Title ─── */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Event Title</Text>
          <TextInput
            placeholder="e.g. Parent Open Day"
            mode="outlined"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
            outlineColor={COLORS.border}
            activeOutlineColor={COLORS.primary}
            outlineStyle={styles.inputOutline}
          />
        </View>

        {/* ─── Start DateTime ─── */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Start Date & Time</Text>
          <TouchableOpacity
            style={styles.dateChip}
            onPress={() => openPicker("start")}
          >
            <MaterialCommunityIcons
              name="calendar-clock"
              size={20}
              color={startDatetime ? COLORS.primary : COLORS.textMuted}
            />
            <Text
              style={[
                styles.dateChipText,
                !startDatetime && styles.dateChipPlaceholder,
              ]}
            >
              {formatDisplay(startDatetime) ?? "Select start date & time"}
            </Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={18}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        </View>

        {/* ─── End DateTime ─── */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>End Date & Time</Text>
          <TouchableOpacity
            style={styles.dateChip}
            onPress={() => openPicker("end")}
          >
            <MaterialCommunityIcons
              name="calendar-clock"
              size={20}
              color={endDatetime ? COLORS.primary : COLORS.textMuted}
            />
            <Text
              style={[
                styles.dateChipText,
                !endDatetime && styles.dateChipPlaceholder,
              ]}
            >
              {formatDisplay(endDatetime) ?? "Select end date & time"}
            </Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={18}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        </View>

        {/* ─── Description ─── */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Description (optional)</Text>
          <TextInput
            placeholder="Add details about the event..."
            mode="outlined"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            style={[styles.input, styles.multiline]}
            outlineColor={COLORS.border}
            activeOutlineColor={COLORS.primary}
            outlineStyle={styles.inputOutline}
          />
        </View>

        {/* ─── Feedback ─── */}
        {error && (
          <View style={styles.feedbackBanner}>
            <MaterialCommunityIcons
              name="alert-circle"
              size={16}
              color={COLORS.error}
            />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
        {success && (
          <View style={[styles.feedbackBanner, styles.successBanner]}>
            <MaterialCommunityIcons
              name="check-circle"
              size={16}
              color={COLORS.success}
            />
            <Text style={styles.successText}>Event created successfully!</Text>
          </View>
        )}

        {/* ─── Submit ─── */}
        <TouchableOpacity
          style={[styles.button, (!isValid || loading) && styles.disabled]}
          onPress={handleSubmit}
          disabled={!isValid || loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} size={20} />
          ) : (
            <>
              <MaterialCommunityIcons
                name="calendar-plus"
                size={18}
                color={COLORS.white}
              />
              <Text style={styles.buttonText}>Create Event</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>

      {/* ─── Modal Date Picker ─── */}
      <DatePicker
        modal
        open={pickerOpen}
        date={tempDate}
        mode="datetime"
        minimumDate={
          pickerField === "end" && startDatetime ? startDatetime : undefined
        }
        title={pickerField === "start" ? "Select Start" : "Select End"}
        confirmText="Confirm"
        cancelText="Cancel"
        onConfirm={handleConfirm}
        onCancel={() => setPickerOpen(false)}
        onChange={(date) => setTempDate(date)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: SPACING.pageGutter,
    paddingBottom: SPACING["10"],
    gap: SPACING.md,
  },

  // ─── Field ───
  fieldGroup: {
    gap: SPACING.xs,
  },
  label: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.textSecondary,
    textTransform: "uppercase",
    letterSpacing: FONT.wide,
  },
  input: {
    backgroundColor: COLORS.white,
    fontSize: FONT.base,
  },
  inputOutline: {
    borderRadius: RADIUS.input,
  },
  multiline: {
    minHeight: 100,
  },

  // ─── Date chip ───
  dateChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.input,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
    ...SHADOW.xs,
  },
  dateChipText: {
    flex: 1,
    fontSize: FONT.base,
    color: COLORS.textPrimary,
    fontWeight: FONT.medium,
  },
  dateChipPlaceholder: {
    color: COLORS.textMuted,
    fontWeight: FONT.regular,
  },

  // ─── Feedback ───
  feedbackBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.errorBg,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
  },
  successBanner: {
    backgroundColor: COLORS.successBg,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT.sm,
    fontWeight: FONT.medium,
    flex: 1,
  },
  successText: {
    color: COLORS.success,
    fontSize: FONT.sm,
    fontWeight: FONT.medium,
    flex: 1,
  },

  // ─── Button ───
  button: {
    marginTop: SPACING.sm,
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: RADIUS.button,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: SPACING.sm,
    ...SHADOW.colored(COLORS.primary),
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: FONT.bold,
    fontSize: FONT.base,
    letterSpacing: FONT.wide,
  },
});
