import React, { useState, useEffect } from 'react';
import bgImage from '../images/image2.jpeg'; 

const AdminAddVolunteer = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [selectedVolunteer, setSelectedVolunteer] = useState('');

  useEffect(() => {
    const fetchVolunteers = async () => {
      try {
        const response = await fetch('/api/volunteers');
        const data = await response.json();
        setVolunteers(data);
      } catch (error) {
        console.error('Error fetching volunteers:', error);
        setVolunteers([
          { id: '1', name: 'John Doe' },
          { id: '2', name: 'Jane Smith' },
          { id: '3', name: 'Alice Johnson' },
        ]);
      }
    };

    fetchVolunteers();
  }, []);

  const handleVolunteerChange = (event) => {
    setSelectedVolunteer(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (selectedVolunteer) {
      try {
        const response = await fetch('/api/addVolunteerToProject', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ volunteerId: selectedVolunteer }),
        });

        if (response.ok) {
          alert('Volunteer added successfully!');
        } else {
          alert('Failed to add volunteer.');
        }
      } catch (error) {
        console.error('Error adding volunteer:', error);
        alert('An error occurred while adding the volunteer.');
      }
    } else {
      alert('Please select a volunteer.');
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center relative p-4"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-0"></div>

      <div className="relative z-10 bg-white shadow-lg rounded-xl px-8 pt-6 pb-8 w-full max-w-sm">
        <h2 className="text-blue-800 text-xl font-bold mb-6 text-center">Add Volunteer to Project</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="volunteerSelect" className="block text-blue-700 text-sm font-semibold mb-1">
              Select Volunteer:
            </label>
            <div className="relative">
              <select
                id="volunteerSelect"
                value={selectedVolunteer}
                onChange={handleVolunteerChange}
                className="shadow appearance-none border border-blue-300 rounded w-full py-2 px-3 text-blue-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">-- Select a Volunteer --</option>
                {volunteers.map((volunteer) => (
                  <option key={volunteer.id} value={volunteer.id}>
                    {volunteer.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-blue-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="text-center">
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              type="submit"
            >
              Add Volunteer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminAddVolunteer;
