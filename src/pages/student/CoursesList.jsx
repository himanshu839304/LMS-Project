import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import SearchBar from '../../components/student/SearchBar';
import { useParams } from 'react-router-dom';
import CourseCard from '../../components/student/CourseCard';
import { assets } from '../../assets/assets';
import Footer from '../../components/student/Footer';

const CoursesList = () => {
  const { navigate, allCourses } = useContext(AppContext);
  const { input } = useParams();
  const [filteredCourses, setFilteredCourses] = useState([]);

  useEffect(() => {
    if (allCourses?.length > 0) {
      const filtered = input
        ? allCourses.filter(course =>
          course.courseTitle.toLowerCase().includes(input.toLowerCase())
        )
        : allCourses;
      setFilteredCourses(filtered);
    }
  }, [allCourses, input]);

  return (
    <>
      <main className="relative md:px-36 px-8 pt-20 text-left">
        <div className="flex md:flex-row flex-col gap-6 items-start justify-between w-full">
          <div>
            <h1 className="text-4xl font-semibold text-gray-800">Course List</h1>
            <p className="text-gray-500">
              <span className="text-blue-600 cursor-pointer" onClick={() => navigate('/')}>Home</span> / <span>Course List</span>
            </p>
          </div>
          <SearchBar data={input} />
        </div>

        {input && (
          <div className="inline-flex items-center gap-4 px-4 py-2 border mt-8 mb-8 text-gray-600 rounded-md bg-white shadow-sm">
            <p className="capitalize">{input}</p>
            <img
              src={assets.cross_icon}
              alt="Clear search"
              className="cursor-pointer w-4 h-4"
              onClick={() => navigate('/course-list')}
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-16 gap-6 px-2 md:p-0">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course, index) => (
              <CourseCard key={index} course={course} />
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">No courses found matching "{input}".</p>
          )}
        </div>
      </main>

      <div className="w-full">
        <Footer />
      </div>
    </>
  );
};

export default CoursesList;