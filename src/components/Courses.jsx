// src/components/Courses.jsx
import { useState, useMemo } from 'react';
import { coursesData } from '../data/coursesData';

const Courses = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedField, setSelectedField] = useState('All');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const categories = ['All', 'Class 1-5', 'Class 6-8', 'Class 9-10', 'Class 11-12', 'Degree'];
  const fields = ['All', 'General', 'Arts', 'Commerce', 'Science', 'Engineering', 'Medical', 'Technology'];

  const filteredCourses = useMemo(() => {
    return coursesData.filter(course => {
      const matchesSearch = 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.field.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      const matchesField = selectedField === 'All' || course.field === selectedField;

      return matchesSearch && matchesCategory && matchesField;
    });
  }, [searchQuery, selectedCategory, selectedField]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedField('All');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Explore Courses</h1>
          
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Filters
            </button>
          </div>

          <p className="text-gray-600 mt-3">
            Showing <span className="font-semibold">{filteredCourses.length}</span> of <span className="font-semibold">{coursesData.length}</span> courses
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:sticky top-[180px] left-0 h-[calc(100vh-180px)] w-64 bg-white rounded-lg shadow-sm border p-6 transition-transform duration-300 z-20 overflow-y-auto`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold">Filters</h2>
              <button onClick={resetFilters} className="text-sm text-blue-600 hover:text-blue-800">
                Clear All
              </button>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold mb-3">Class Level</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <label key={category} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === category}
                      onChange={() => setSelectedCategory(category)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-sm">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Field Filter */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Field of Study</h3>
              <div className="space-y-2">
                {fields.map(field => (
                  <label key={field} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="field"
                      checked={selectedField === field}
                      onChange={() => setSelectedField(field)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-sm">{field}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Overlay */}
          {isSidebarOpen && (
            <div onClick={() => setIsSidebarOpen(false)} className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-10" />
          )}

          {/* Course Grid */}
          <main className="flex-1">
            {filteredCourses.length === 0 ? (
              <div className="text-center py-12">
                <h3 className="text-lg font-medium text-gray-900">No courses found</h3>
                <p className="text-sm text-gray-500">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map(course => (
                  <div key={course.id} className="bg-white rounded-lg shadow-sm border hover:shadow-lg transition-shadow overflow-hidden group">
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {course.price}
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex gap-2 mb-2">
                        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">{course.category}</span>
                        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">{course.field}</span>
                      </div>

                      <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600">{course.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">By {course.instructor}</p>

                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center">
                          <span className="text-yellow-400 mr-1">★</span>
                          <span className="font-semibold">{course.rating}</span>
                        </div>
                        <span>{course.students.toLocaleString()} students</span>
                      </div>

                      <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        Enroll Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Courses;
