const Classroom = require('../models/Classroom');
const { asyncHandler } = require('../middleware/error');

// @desc    Create new classroom
// @route   POST /api/classrooms
// @access  Private (Admin)
const createClassroom = asyncHandler(async (req, res) => {
  const {
    roomNumber,
    building,
    floor,
    capacity,
    type,
    facilities,
    seatingLayout,
  } = req.body;

  // Check if classroom already exists
  const existingClassroom = await Classroom.findOne({ roomNumber });
  if (existingClassroom) {
    return res.status(400).json({
      success: false,
      message: 'Classroom with this room number already exists',
    });
  }

  const classroom = await Classroom.create({
    roomNumber,
    building,
    floor,
    capacity,
    type,
    facilities,
    seatingLayout,
  });

  res.status(201).json({
    success: true,
    message: 'Classroom created successfully',
    data: classroom,
  });
});

// @desc    Get all classrooms
// @route   GET /api/classrooms
// @access  Private
const getClassrooms = asyncHandler(async (req, res) => {
  const { type, building, minCapacity } = req.query;

  const query = {};
  if (type) query.type = type;
  if (building) query.building = building;
  if (minCapacity) query.capacity = { $gte: parseInt(minCapacity) };

  const classrooms = await Classroom.find(query).sort({ building: 1, roomNumber: 1 });

  res.json({
    success: true,
    count: classrooms.length,
    data: classrooms,
  });
});

// @desc    Get all classrooms for assignment (no time filtering)
// @route   GET /api/classrooms/all-for-assignment
// @access  Private
const getAllClassroomsForAssignment = asyncHandler(async (req, res) => {
  const classrooms = await Classroom.find({ isActive: true })
    .select('roomNumber building capacity isActive alternateSeating')
    .sort({ building: 1, roomNumber: 1 });

  res.json({
    success: true,
    count: classrooms.length,
    data: classrooms,
  });
});

// @desc    Get single classroom
// @route   GET /api/classrooms/:id
// @access  Private
const getClassroom = asyncHandler(async (req, res) => {
  const classroom = await Classroom.findById(req.params.id);

  if (!classroom) {
    return res.status(404).json({
      success: false,
      message: 'Classroom not found',
    });
  }

  res.json({
    success: true,
    data: classroom,
  });
});

// @desc    Find available classrooms
// @route   POST /api/classrooms/available
// @access  Private
const findAvailableClassrooms = asyncHandler(async (req, res) => {
  const { date, startTime, endTime, minCapacity, alternateSeating } = req.body;

  if (!date || !startTime || !endTime) {
    return res.status(400).json({
      success: false,
      message: 'Date, start time, and end time are required',
    });
  }

  const requiredCapacity = alternateSeating ? minCapacity * 2 : minCapacity;

  const availableClassrooms = await Classroom.findAvailable(
    date,
    startTime,
    endTime,
    requiredCapacity,
  );

  res.json({
    success: true,
    count: availableClassrooms.length,
    data: availableClassrooms.map(classroom => ({
      ...classroom.toObject(),
      effectiveCapacity: alternateSeating ? classroom.alternateCapacity : classroom.capacity,
    })),
  });
});

// @desc    Book classroom
// @route   POST /api/classrooms/:id/book
// @access  Private
const bookClassroom = asyncHandler(async (req, res) => {
  const { date, startTime, endTime, purpose } = req.body;

  const classroom = await Classroom.findById(req.params.id);

  if (!classroom) {
    return res.status(404).json({
      success: false,
      message: 'Classroom not found',
    });
  }

  // Check if classroom is available
  if (!classroom.isAvailableForSlot(date, startTime, endTime)) {
    return res.status(400).json({
      success: false,
      message: 'Classroom is already booked for this time slot',
    });
  }

  // Add booking
  classroom.bookedSlots.push({
    date: new Date(date),
    startTime,
    endTime,
    purpose,
    bookedBy: req.user._id,
    bookedByModel: 'User',
  });

  await classroom.save();

  res.json({
    success: true,
    message: 'Classroom booked successfully',
    data: classroom,
  });
});

// @desc    Update classroom
// @route   PATCH /api/classrooms/:id
// @access  Private (Admin)
const updateClassroom = asyncHandler(async (req, res) => {
  const classroom = await Classroom.findById(req.params.id);

  if (!classroom) {
    return res.status(404).json({
      success: false,
      message: 'Classroom not found',
    });
  }

  const updatedClassroom = await Classroom.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true },
  );

  res.json({
    success: true,
    message: 'Classroom updated successfully',
    data: updatedClassroom,
  });
});

// @desc    Delete classroom
// @route   DELETE /api/classrooms/:id
// @access  Private (Admin)
const deleteClassroom = asyncHandler(async (req, res) => {
  const classroom = await Classroom.findById(req.params.id);

  if (!classroom) {
    return res.status(404).json({
      success: false,
      message: 'Classroom not found',
    });
  }

  await classroom.remove();

  res.json({
    success: true,
    message: 'Classroom deleted successfully',
  });
});

// @desc    Get classroom bookings
// @route   GET /api/classrooms/:id/bookings
// @access  Private
const getClassroomBookings = asyncHandler(async (req, res) => {
  const classroom = await Classroom.findById(req.params.id)
    .populate('bookedSlots.bookedBy', 'fullName email');

  if (!classroom) {
    return res.status(404).json({
      success: false,
      message: 'Classroom not found',
    });
  }

  res.json({
    success: true,
    data: {
      roomNumber: classroom.roomNumber,
      building: classroom.building,
      bookings: classroom.bookedSlots,
    },
  });
});

module.exports = {
  createClassroom,
  getClassrooms,
  getClassroom,
  getAllClassroomsForAssignment,
  findAvailableClassrooms,
  bookClassroom,
  updateClassroom,
  deleteClassroom,
  getClassroomBookings,
};

