// teacher/hooks/useAddTeacherForm.ts
import { useState } from "react";
import { Alert } from "react-native";
import { useAddTeacher } from "@/teacher/hooks/useAddTeacher";

interface TeacherForm {
  name: string;
  email: string;
  password: string;
  tscNumber: string;
}

const INITIAL_FORM: TeacherForm = {
  name: "",
  email: "",
  password: "",
  tscNumber: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useAddTeacherForm() {
  const [form, setForm] = useState<TeacherForm>(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);

  const { addTeacher, loading } = useAddTeacher({
    onSuccess: () => {
      Alert.alert("Success", "Teacher created successfully");
      setForm(INITIAL_FORM);
    },
  });

  const handleChange = (key: keyof TeacherForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const isPasswordWeak =
    form.password.length > 0 && form.password.length < 6;

  const handleSubmit = () => {
    if (!form.email || !form.password || !form.tscNumber) {
      Alert.alert("Validation", "Email, password and TSC number are required");
      return;
    }

    if (!EMAIL_REGEX.test(form.email)) {
      Alert.alert("Invalid Email", "Please enter a valid email address");
      return;
    }

    if (form.password.length < 6) {
      Alert.alert("Weak Password", "Password must be at least 6 characters");
      return;
    }

    addTeacher({
      name: form.name,
      email: form.email,
      password: form.password,
      tscNumber: form.tscNumber,
    });
  };

  return {
    form,
    showPassword,
    isPasswordWeak,
    loading,
    handleChange,
    handleSubmit,
    togglePassword: () => setShowPassword((v) => !v),
  };
}
