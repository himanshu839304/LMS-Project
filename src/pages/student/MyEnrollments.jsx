import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../../context/AppContext';

const MyEnrollments = () => {
  const { enrolledCourses, calculateCourseDuration } = useContext(AppContext);

  // Handle the case when enrolledCourses is undefined or not loaded yet
  if (!enrolledCourses || !Array.isArray(enrolledCourses)) {
    return (
      <div className='md:px-36 px-8 pt-10'>
        <h1 className='text-2xl font-semibold'>My Enrollments</h1>
        <p className='mt-6 text-gray-500'>Loading courses...</p>
      </div>
    );
  }

  // Initialize progressArray dynamically based on enrolledCourses length
  const [progressArray, setProgressArray] = useState([]);

  useEffect(() => {
    const defaultProgress = enrolledCourses.map(() => ({
      lectureCompleted: 0,
      totalLectures: 1,
    }));
    setProgressArray(defaultProgress);
  }, [enrolledCourses]);

  // Helper function to determine course status
  const getCourseStatus = (completed, total) =>
    completed >= total ? 'Completed' : 'Ongoing';

  return (
    <div className='md:px-36 px-8 pt-10'>
      <h1 className='text-2xl font-semibold'>My Enrollments</h1>

      {enrolledCourses.length === 0 ? (
        <p className='mt-6 text-center text-gray-500'>
          You haven't enrolled in any courses yet.
        </p>
      ) : (
        <div className='overflow-x-auto mt-10'>
          <table className='w-full table-auto border'>
            <thead className='text-gray-900 border-b border-gray-500/20 text-sm text-left max-sm:hidden'>
              <tr>
                <th className='px-4 py-3 font-semibold truncate'>Course</th>
                <th className='px-4 py-3 font-semibold truncate'>Duration</th>
                <th className='px-4 py-3 font-semibold truncate'>Completed</th>
                <th className='px-4 py-3 font-semibold truncate'>Status</th>
              </tr>
            </thead>
            <tbody className='text-gray-700'>
              {enrolledCourses.map((course, index) => {
                const progress = progressArray[index] || {
                  lectureCompleted: 0,
                  totalLectures: 1,
                };
                const isCompleted =
                  progress.lectureCompleted >= progress.totalLectures;

                return (
                  <tr
                    key={course.id || index}
                    className='border-b border-gray-500/20'
                  >
                    <td className='md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3'>
                      <img
                        src={course.courseThumbnail || '/default-thumbnail.jpg'}
                        alt={course.courseTitle || 'Course Thumbnail'}
                        className='w-14 sm:w-24 md:w-28 object-cover rounded'
                      />
                      <div className='flex-1'>
                        <p className='mb-1 max-sm:text-sm'>
                          {course.courseTitle || 'Untitled Course'}
                        </p>
                      </div>
                    </td>
                    <td className='px-4 py-3 max-sm:hidden'>
                      {calculateCourseDuration(course)}
                    </td>
                    <td className='px-4 py-3 max-sm:hidden'>
                      {`${progress.lectureCompleted} / ${progress.totalLectures}`} Lectures
                    </td>
                    <td className='px-4 py-3 max-sm:text-right'>
                      <button
                        className={`px-3 sm:px-5 py-1.5 sm:py-2 text-white rounded ${
                          isCompleted ? 'bg-green-600' : 'bg-blue-600'
                        } max-sm:text-xs`}
                      >
                        {getCourseStatus(
                          progress.lectureCompleted,
                          progress.totalLectures
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyEnrollments;
