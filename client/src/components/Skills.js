import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Skills = ({ skills }) => {
  // Group skills
  const categories = {
    'Languages': ['Python', 'C', 'C++'],
    'Databases': ['MySQL', 'MSSQL Server'],
    'BI and Visualization': ['Google Sheets', 'Advanced Excel', 'Power BI'],
    'Tools and Platforms': ['Jupiter Notebook', 'Google Collab', 'Git', 'GitHub', 'VS Code'],
    'AI/ML': ['Machine Learning Basics', 'Generative AI', 'Copilot', 'ChatGPT / OpenAI APIs'],
    'Soft Skills': ['Data Storytelling', 'Analytical Thinking', 'Problem-Solving', 'Requirement Gathering']
  };

  const data = {
    labels: Object.keys(categories),
    datasets: [{
      label: 'Skills Count',
      data: Object.values(categories).map(cat => cat.filter(skill => skills.some(s => s.includes(skill.split(' ')[0]))).length),
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 1,
    }],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Skills Overview',
      },
    },
  };

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>
        <div className="max-w-4xl mx-auto">
          <Bar data={data} options={options} />
        </div>
        <div className="mt-10">
          <h3 className="text-2xl font-semibold mb-4">Detailed Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-md">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
