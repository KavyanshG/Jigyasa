import React, { useState, useEffect } from 'react';

const AdminAddVolunteer = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [selectedVolunteer, setSelectedVolunteer] = useState('');

  useEffect(() => {
    // Fetch volunteers from API or database (replace with your actual data fetching)
    const fetchVolunteers = async () => {
      try {
        // Example:
        const response = await fetch('/api/volunteers'); // Replace with your API endpoint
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
      // Send the selected volunteer ID to the server to add to the project
      try {
        // Example:
        const response = await fetch('/api/addVolunteerToProject', { // Replace with your API endpoint
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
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
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-full max-w-sm">
        <h2 className="block text-gray-700 text-xl font-bold mb-6 text-center">Add Volunteer to Project</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="volunteerSelect" className="block text-gray-700 text-sm font-bold mb-2">
              Select Volunteer:
            </label>
            <div className="relative">
              <select
                id="volunteerSelect"
                value={selectedVolunteer}
                onChange={handleVolunteerChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              >
                <option value="">-- Select a Volunteer --</option>
                {volunteers.map((volunteer) => (
                  <option key={volunteer.id} value={volunteer.id}>
                    {volunteer.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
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