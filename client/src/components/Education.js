import React from 'react';

const Education = ({ education }) => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Education</h2>
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold mb-2">{education.degree}</h3>
          <p className="text-gray-600 mb-2">{education.institution}</p>
          <p className="text-gray-600">Graduation Year: {education.year}</p>
          <p className="text-gray-600">GPA: {education.gpa}</p>
        </div>
      </div>
    </section>
  );
};

export default Education;
