import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Course } from "../../utils/TypesAndInterface/TypesAndInterface";
import newCourseArray from "../../utils/Constants/newCourseArray";

const CUSTOM_COURSES_KEY = "@kc_custom_courses";

const initialState: Course[] = newCourseArray.map((c) => ({
  ...c,
  price: 0,
  isFree: true,
  instructorName: "Knowledge City",
  salesCount: 0,
}));

export const saveCustomCoursesToStorage = async (courses: Course[]) => {
  try {
    const builtInIds = new Set(newCourseArray.map((c) => c.id));
    const customOnly = courses.filter((c) => !builtInIds.has(c.id));
    await AsyncStorage.setItem(CUSTOM_COURSES_KEY, JSON.stringify(customOnly));
  } catch (error) {
    console.error("Failed to save custom courses:", error);
  }
};

export const loadCustomCoursesFromStorage = async (): Promise<Course[]> => {
  try {
    const raw = await AsyncStorage.getItem(CUSTOM_COURSES_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (error) {
    console.error("Failed to load custom courses:", error);
  }
  return [];
};

export const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    addCourse: (state, action: PayloadAction<Course[]>) => {
      const existingIds = new Set(state.map((c) => c.id));
      for (const course of action.payload) {
        if (!existingIds.has(course.id)) {
          state.push(course);
          existingIds.add(course.id);
        }
      }
      saveCustomCoursesToStorage(state);
    },
    removeCourse: (state, action: PayloadAction<string>) => {
      const next = state.filter((course) => course.id !== action.payload);
      saveCustomCoursesToStorage(next);
      return next;
    },
    updateCourse: (state, action: PayloadAction<Course>) => {
      const index = state.findIndex(
        (course) => course.id === action.payload.id
      );
      if (index !== -1) state[index] = action.payload;
      saveCustomCoursesToStorage(state);
    },
    incrementCourseSales: (state, action: PayloadAction<string>) => {
      const course = state.find((c) => c.id === action.payload);
      if (course) {
        course.salesCount = (course.salesCount || 0) + 1;
        saveCustomCoursesToStorage(state);
      }
    },
    setCourses: (state, action: PayloadAction<Course[]>) => {
      const map = new Map<string, Course>();
      for (const c of initialState) map.set(c.id, c);
      for (const c of action.payload) map.set(c.id, c);
      const merged = Array.from(map.values());
      saveCustomCoursesToStorage(merged);
      return merged;
    },
  },
});

export const {
  addCourse,
  removeCourse,
  updateCourse,
  incrementCourseSales,
  setCourses,
} = coursesSlice.actions;
export default coursesSlice.reducer;
