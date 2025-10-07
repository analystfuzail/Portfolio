import React from 'react';

const Hero = ({ profile }) => {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/3 mb-8 md:mb-0">
<img src={profile.image} alt={profile.name} className="w-48 h-48 rounded-full mx-auto border-4 border-white shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl" />
        </div>
        <div className="md:w-2/3 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{profile.name}</h1>
          <p className="text-xl mb-6">{profile.summary}</p>
          <div className="flex flex-wrap justify-center md:justify-start space-x-4">
            <a href={`mailto:${profile.email}`} className="bg-white text-blue-600 px-4 py-2 rounded-full hover:bg-gray-100 transition">Email</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="bg-white text-blue-600 px-4 py-2 rounded-full hover:bg-gray-100 transition ">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="bg-white text-blue-600 px-4 py-2 rounded-full hover:bg-gray-100 transition">GitHub</a>
            {profile.portfolio && <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="bg-white text-blue-600 px-4 py-2 rounded-full hover:bg-gray-100 transition">Portfolio</a>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
