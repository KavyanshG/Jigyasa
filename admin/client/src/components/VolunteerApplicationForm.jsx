import React, { useState } from 'react';
import bgImage from '../images/image2.jpeg'; 
const VolunteerApplicationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    qualification: '',
    location: '',
    email: '',
    phone: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const transformedData = {
      ...formData,
      age: parseInt(formData.age),
      qualification: formData.qualification.split(',').map(q => q.trim()),
      gender: formData.gender === 'male' ? 'M' : formData.gender === 'female' ? 'F' : 'O',
    };

    try {
      const response = await fetch('/api/volunteerApplications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transformedData),
      });

      if (response.ok) {
        alert('Application submitted successfully!');
        setFormData({
          name: '', age: '', gender: '', qualification: '',
          location: '', email: '', phone: '',
        });
      } else {
        alert('Failed to submit application.');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('An error occurred while submitting the application.');
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center relative p-4"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-0"></div>

      <div className="relative z-10 bg-white shadow-md rounded-xl px-8 pt-6 pb-8 w-full max-w-md">
        <h2 className="text-blue-800 text-2xl font-bold mb-6 text-center">Volunteer Application</h2>
        <form onSubmit={handleSubmit}>
          {[
            { label: 'Name', id: 'name', type: 'text' },
            { label: 'Age', id: 'age', type: 'number' },
            { label: 'Location', id: 'location', type: 'text' },
            { label: 'Email', id: 'email', type: 'email' },
            { label: 'Phone Number', id: 'phone', type: 'tel' },
          ].map(({ label, id, type }) => (
            <div className="mb-4" key={id}>
              <label htmlFor={id} className="block text-blue-700 text-sm font-semibold mb-1">
                {label}:
              </label>
              <input
                type={type}
                id={id}
                name={id}
                value={formData[id]}
                onChange={handleChange}
                required
                className="shadow appearance-none border border-blue-300 rounded w-full py-2 px-3 text-blue-900 bg-white leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          ))}

          {/* Gender */}
          <div className="mb-4">
            <label htmlFor="gender" className="block text-blue-700 text-sm font-semibold mb-1">Gender:</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="shadow appearance-none border border-blue-300 rounded w-full py-2 px-3 text-blue-900 bg-white leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">-- Select Gender --</option>
              <option value="male">Male (M)</option>
              <option value="female">Female (F)</option>
              <option value="other">Other (O)</option>
            </select>
          </div>

          {/* Qualification */}
          <div className="mb-6">
            <label htmlFor="qualification" className="block text-blue-700 text-sm font-semibold mb-1">
              Qualification (comma-separated):
            </label>
            <input
              type="text"
              id="qualification"
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              required
              placeholder="e.g. B.Sc, M.Sc, Ph.D"
              className="shadow appearance-none border border-blue-300 rounded w-full py-2 px-3 text-blue-900 bg-white leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VolunteerApplicationForm;
