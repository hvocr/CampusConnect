export const AVAILABLE_INTERESTS = [
  'Python',
  'JavaScript',
  'Sustainability',
  'Robotics',
  'Design',
  'Business',
  'AI',
  'Machine Learning',
  'Web Dev',
  'Mobile Dev',
  'Data Science',
  'Electronics',
  'IoT',
  'Blockchain',
  'Cybersecurity',
  'Game Development',
  'AR/VR',
  'Cloud Computing',
  'DevOps',
  'UI/UX',
] as const;

export const ITEM_CATEGORIES = [
  { value: 'BOOKS', label: 'Books' },
  { value: 'NOTES', label: 'Notes' },
  { value: 'LAB_EQUIPMENT', label: 'Lab Equipment' },
  { value: 'TOOLS', label: 'Tools' },
  { value: 'OTHER', label: 'Other' },
] as const;

export const BORROW_STATUS_LABELS = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  RETURNED: 'Returned',
  CANCELLED: 'Cancelled',
} as const;
