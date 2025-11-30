import React, { useState, useEffect } from 'react';
import { FiHome, FiPlus, FiEdit2, FiTrash2, FiSearch, FiCalendar, FiMapPin } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { classroomAPI } from '../services/api';

const Classrooms = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedClassroom, setSelectedClassroom] = useState(null);
  const [formData, setFormData] = useState({
    roomNumber: '',
    building: '',
    floor: 1,
    capacity: 60,
    type: 'Classroom',
    facilities: [],
    rows: 10,
    seatsPerRow: 6
  });

  const facilityOptions = ['Projector', 'AC', 'Microphone', 'Smart Board', 'WiFi', 'Computers'];
  const classroomTypes = ['Classroom', 'Lab', 'Lecture Theatre', 'Seminar Hall'];

  useEffect(() => {
    fetchClassrooms();
  }, []);

  const fetchClassrooms = async () => {
    setLoading(true);
    try {
      const response = await classroomAPI.getClassrooms();
      if (response.data.success) {
        setClassrooms(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching classrooms:', error);
      toast.error('Failed to fetch classrooms');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFacilityToggle = (facility) => {
    const facilities = formData.facilities.includes(facility)
      ? formData.facilities.filter(f => f !== facility)
      : [...formData.facilities, facility];
    setFormData({ ...formData, facilities });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const classroomData = {
      ...formData,
      seatingLayout: {
        rows: parseInt(formData.rows),
        seatsPerRow: parseInt(formData.seatsPerRow),
        totalSeats: parseInt(formData.capacity)
      }
    };

    try {
      if (selectedClassroom) {
        const response = await classroomAPI.updateClassroom(selectedClassroom._id, classroomData);
        if (response.data.success) {
          toast.success('Classroom updated successfully');
          fetchClassrooms();
          resetForm();
        }
      } else {
        const response = await classroomAPI.createClassroom(classroomData);
        if (response.data.success) {
          toast.success('Classroom created successfully');
          fetchClassrooms();
          resetForm();
        }
      }
    } catch (error) {
      console.error('Error saving classroom:', error);
      toast.error(error.response?.data?.message || 'Failed to save classroom');
    }
  };

  const handleEdit = (classroom) => {
    setSelectedClassroom(classroom);
    setFormData({
      roomNumber: classroom.roomNumber,
      building: classroom.building,
      floor: classroom.floor,
      capacity: classroom.capacity,
      type: classroom.type,
      facilities: classroom.facilities || [],
      rows: classroom.seatingLayout?.rows || 10,
      seatsPerRow: classroom.seatingLayout?.seatsPerRow || 6
    });
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this classroom?')) return;

    try {
      const response = await classroomAPI.deleteClassroom(id);
      if (response.data.success) {
        toast.success('Classroom deleted successfully');
        fetchClassrooms();
      }
    } catch (error) {
      console.error('Error deleting classroom:', error);
      toast.error('Failed to delete classroom');
    }
  };

  const resetForm = () => {
    setFormData({
      roomNumber: '',
      building: '',
      floor: 1,
      capacity: 60,
      type: 'Classroom',
      facilities: [],
      rows: 10,
      seatsPerRow: 6
    });
    setSelectedClassroom(null);
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center">
              <FiHome className="mr-3 text-blue-600" />
              Classroom Management
            </h1>
            <p className="text-gray-600 mt-2">Manage exam halls and classrooms</p>
          </div>

          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:opacity-90 transition shadow-md"
          >
            <FiPlus className="mr-2" />
            Add Classroom
          </button>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                {selectedClassroom ? 'Edit Classroom' : 'Add New Classroom'}
              </h2>
              <button
                onClick={resetForm}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room Number *
                </label>
                <input
                  type="text"
                  name="roomNumber"
                  value={formData.roomNumber}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 307, LT-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Building *
                </label>
                <input
                  type="text"
                  name="building"
                  value={formData.building}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Main Block"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Floor *
                </label>
                <input
                  type="number"
                  name="floor"
                  value={formData.floor}
                  onChange={handleInputChange}
                  required
                  min="0"
                  max="10"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type *
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {classroomTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Capacity *
                </label>
                <input
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  required
                  min="10"
                  max="1000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rows
                </label>
                <input
                  type="number"
                  name="rows"
                  value={formData.rows}
                  onChange={handleInputChange}
                  min="1"
                  max="50"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seats Per Row
                </label>
                <input
                  type="number"
                  name="seatsPerRow"
                  value={formData.seatsPerRow}
                  onChange={handleInputChange}
                  min="1"
                  max="50"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Facilities
                </label>
                <div className="flex flex-wrap gap-2">
                  {facilityOptions.map(facility => (
                    <button
                      key={facility}
                      type="button"
                      onClick={() => handleFacilityToggle(facility)}
                      className={`px-4 py-2 rounded-lg transition ${
                        formData.facilities.includes(facility)
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {facility}
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 flex gap-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:opacity-90 transition"
                >
                  {selectedClassroom ? 'Update Classroom' : 'Create Classroom'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Classrooms Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : classrooms.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <FiHome className="mx-auto text-6xl text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">No classrooms added yet</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="mt-4 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Add First Classroom
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classrooms.map((classroom) => (
              <div
                key={classroom._id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{classroom.roomNumber}</h3>
                    <p className="text-sm text-gray-600">
                      <FiMapPin className="inline mr-1" />
                      {classroom.building} - Floor {classroom.floor}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    {classroom.type}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Capacity:</span>
                    <span className="font-semibold">{classroom.capacity} seats</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Alternate Capacity:</span>
                    <span className="font-semibold">{Math.floor(classroom.capacity / 2)} seats</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Layout:</span>
                    <span className="font-semibold">
                      {classroom.seatingLayout?.rows || 0} × {classroom.seatingLayout?.seatsPerRow || 0}
                    </span>
                  </div>
                </div>

                {classroom.facilities && classroom.facilities.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">Facilities:</p>
                    <div className="flex flex-wrap gap-1">
                      {classroom.facilities.map((facility, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                        >
                          {facility}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleEdit(classroom)}
                    className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
                  >
                    <FiEdit2 className="mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(classroom._id)}
                    className="flex-1 flex items-center justify-center px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                  >
                    <FiTrash2 className="mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Classrooms;
