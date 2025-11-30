import React from 'react';
import { FiPlus, FiX } from 'react-icons/fi';

const ClassroomForm = ({
  formData,
  handleInputChange,
  handleEquipmentChange,
  handleSubmit,
  isEditing,
  setShowAddForm,
  setFormData,
  setIsEditing,
  equipmentOptions = []
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6 transition-all duration-300 border border-blue-100">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center">
          <FiPlus className="mr-2" /> {isEditing ? 'Edit Classroom' : 'Add New Classroom'}
        </h2>
        <button 
          onClick={() => {
            setShowAddForm(false);
            setIsEditing(false);
          }}
          className="text-gray-500 hover:text-gray-700"
        >
          <FiX className="h-5 w-5" />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Classroom Code *</label>
            <input
              type="text"
              name="roomCode"
              value={formData.roomCode}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              required
              placeholder="Enter classroom code (e.g., A101)"
              pattern="[A-Za-z]\d{2,4}"
              title="Format like A101"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Classroom Name *</label>
            <input
              type="text"
              name="classroomName"
              value={formData.classroomName}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              required
              placeholder="Enter classroom name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Building *</label>
            <select
              name="building"
              value={formData.building}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              required
            >
              <option value="">Select Building</option>
              <option value="New Gallary">New Gallary</option>
              <option value="DOMS Building">DOMS Building</option>
              <option value="Old Gallary">Old Gallary</option>
              <option value="Indovation Building">Indovation Building</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Capacity *</label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              required
              placeholder="Enter capacity"
              min="1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Floor *</label>
            <input
              type="number"
              name="floor"
              value={formData.floor}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              required
              placeholder="Enter floor number"
              min="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Classroom Type *</label>
            <select
              name="classroomType"
              value={formData.classroomType}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              required
            >  
              <option value="">Select Classroom Type</option>
              <option value="Lecture Hall">Lecture Hall</option>
              <option value="Laboratory">Laboratory</option>
              <option value="Seminar Room">Seminar Room</option>
              <option value="Computer Lab">Computer Lab</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Equipment</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {equipmentOptions && equipmentOptions.length > 0 ? equipmentOptions.map((item) => (
                <label key={item} className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name={item}
                    checked={formData.equipment && formData.equipment[item]}
                    onChange={(e) => handleEquipmentChange(item, e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700 capitalize">
                    {item.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                </label>
              )) : (
                <div className="text-gray-500 text-sm">No equipment options available</div>
              )}
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              placeholder="Optional description"
              rows="3"
            />
          </div>
        </div>
        <div className="flex justify-end pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={() => {
              setShowAddForm(false);
              setIsEditing(false);
              setFormData({
                roomCode: '',
                classroomName: '',
                building: '',
                capacity: '',
                floor: '',
                classroomType: 'Lecture Hall',
                equipment: {
                  projector: false,
                  whiteboard: false,
                  blackboard: false,
                  air_conditioning: false,
                  fans: false,
                  lights: false,
                  computers: false,
                  internet: false,
                  audio_system: false,
                  video_system: false,
                  furniture: false,
                  storage: false,
                  security_camera: false
                },
                description: ''
              });
            }}
            className="mr-3 px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 shadow-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:opacity-90 transition shadow-md"
          >
            {isEditing ? 'Update Classroom' : 'Add Classroom'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClassroomForm;