import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import { AppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
  const { currency, calculateRating } = useContext(AppContext);

  return (
    <Link
      to={'/courses/' + course._id}
      onClick={() => window.scrollTo(0, 0)}
      className="bg-white shadow rounded p-4 max-w-xs"
    >
      <img
        src={course.courseThumbnail}
        alt={course.courseTitle}
        className="w-full h-auto object-contain rounded"
      />
      <div className="mt-3">
        <h3 className="text-lg font-semibold text-gray-800">{course.courseTitle}</h3>
        <p className="text-sm text-gray-500">{course.educator?.name || 'Unknown Instructor'}</p>

        <div className="flex items-center mt-2">
          <p className="text-yellow-500 font-medium mr-2">{calculateRating(course)}</p>

          <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
              <img
                key={i}
                src={i < Math.floor(calculateRating(course)) ? assets.star : assets.star_blank}
                alt="star"
                className="w-4 h-4"
              />
            ))}
          </div>

          <p className="text-gray-400 text-sm ml-2">({course.courseRatings?.length || 0})</p>
        </div>

        <p className="text-base font-semibold text-gray-800">
          {currency}
          {(course.coursePrice - (course.discount * course.coursePrice) / 100).toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default CourseCard;
