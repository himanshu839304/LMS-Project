import { useState, useEffect, createContext } from "react";
import { dummyCourses } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";

// Create Context
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY || "USD"; // Fallback currency
  const navigate = useNavigate();

  const [allCourses, setAllCourses] = useState([
    {
      id: 1,
      courseTitle: "Example Course",
      subtitle: "Learn by Doing",
      description: "This is a mock course",
      rating: 4,
      reviews: 200,
      students: 3000,
      instructor: "John Doe",
      image: "https://via.placeholder.com/300",
      category: "Development",
      price: 19.99,
      originalPrice: 49.99,
      discount: 60,
      duration: "6 hours, 30 minutes",
      lessons: 25,
      keyPoints: ["Hands-on projects", "Expert guidance"],
      sections: [
        {
          title: "Introduction",
          lectures: [
            { title: "Welcome", duration: "5 minutes", preview: true, lectureDuration: 300 },
            { title: "Course Overview", duration: "10 minutes", lectureDuration: 600 },
          ],
        },
      ],
      daysLeft: 3,
      courseRatings: [
        { userId: 1, rating: 4 },
        { userId: 2, rating: 5 },
      ],
      courseContent: [
        {
          chapterTitle: "Introduction",
          chapterContent: [
            { lectureTitle: "Welcome", lectureDuration: 300 },
            { lectureTitle: "Course Overview", lectureDuration: 600 },
          ],
        },
      ],
      enrolledStudents: [1, 2, 3],
    },
  ]);

  const [isEducator, setIsEducator] = useState(true);

  const MIN_LECTURE_DURATION = 35 * 30; // 35 minutes in seconds

  // Calculate average course rating
  const calculateRating = (course) => {
    if (!course.courseRatings || course.courseRatings.length === 0) return 0;
    const total = course.courseRatings.reduce((acc, r) => acc + r.rating, 0);
    return total / course.courseRatings.length;
  };

  // Calculate total duration of a chapter with each lecture at least 35 minutes
  const calculateChapterTime = (chapter) => {
    let time = 0;
    chapter.chapterContent.forEach((lecture) => {
      if (typeof lecture.lectureDuration === "number") {
        time += Math.max(lecture.lectureDuration, MIN_LECTURE_DURATION);
      }
    });
    return humanizeDuration(time * 1000, { units: ["h", "m"], round: true });
  };

  // Calculate total duration of a course with each lecture at least 35 minutes
  const calculateCourseDuration = (course) => {
    let time = 0;
    course.courseContent?.forEach((chapter) => {
      chapter.chapterContent.forEach((lecture) => {
        if (typeof lecture.lectureDuration === "number") {
          time += Math.max(lecture.lectureDuration, MIN_LECTURE_DURATION);
        }
      });
    });
    return humanizeDuration(time * 1000, { units: ["h", "m"], round: true });
  };

  // Calculate total number of lectures in a course
  const calculateNoOfLecture = (course) => {
    let totalLectures = 0;
    course.courseContent?.forEach((chapter) => {
      if (Array.isArray(chapter.chapterContent)) {
        totalLectures += chapter.chapterContent.length;
      }
    });
    return totalLectures;
  };

  // Simulate fetching courses (replace with real API call)
  const fetchAllCourses = async () => {
    setAllCourses(dummyCourses);
  };

  useEffect(() => {
    fetchAllCourses();
  }, []);

  const value = {
    currency,
    allCourses,
    navigate,
    calculateRating,
    isEducator,
    setIsEducator,
    calculateChapterTime,
    calculateCourseDuration,
    calculateNoOfLecture,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};