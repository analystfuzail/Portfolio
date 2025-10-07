import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import './App.css';

function App() {
  const [profile, setProfile] = useState({});
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [education, setEducation] = useState({});
  const [certifications, setCertifications] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data.json');
        const data = await response.json();
        setProfile(data.profile);
        setSkills(data.skills);
        setProjects(data.projects);
        setEducation(data.education);
        setCertifications(data.certifications);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="App fade-in">
      <Hero profile={profile} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Education education={education} />
      <Certifications certifications={certifications} />
      <Contact />
    </div>
  );
}

export default App;
