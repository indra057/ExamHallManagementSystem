// CSV template for classrooms
export const generateClassroomCSVTemplate = () => {
  const headers = [
    'name',
    'roomNumber',
    'building',
    'capacity',
    'floor',
    'type',
    'facilities',
    'isAvailable',
    'description'
  ];

  const sample = [
    {
      name: 'CSE-101',
      roomNumber: '101',
      building: 'Main Block',
      capacity: '60',
      floor: '1',
      type: 'lecture',
      facilities: 'projector|whiteboard|fans|lights',
      isAvailable: 'true',
      description: 'Lecture hall with projector'
    },
    {
      name: 'LAB-CSE-1',
      roomNumber: 'L1',
      building: 'Lab Block',
      capacity: '30',
      floor: '2',
      type: 'computer',
      facilities: 'computers|internet|air_conditioning',
      isAvailable: 'true',
      description: 'Computer lab with 30 systems'
    }
  ];

  const csv = [
    headers.join(','),
    ...sample.map((row) => headers.map((h) => `"${(row[h] || '').toString().replace(/"/g, '""')}"`).join(','))
  ].join('\n');
  return csv;
};


