export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  hospital: string;
  location: string;
  experience: number;
  rating: number;
  reviews: number;
  fee: number;
  slots: string[];
  photo: string;
  availableToday: boolean;
}

const baseDoctors: Omit<Doctor, 'id'>[] = [
  {
    name: 'Dr. Rajesh Mehta',
    specialization: 'Cardiology',
    hospital: 'Fortis Hospital',
    location: 'Delhi NCR',
    experience: 16,
    rating: 4.9,
    reviews: 182,
    fee: 1500,
    slots: ['10:00 AM', '02:00 PM', '04:30 PM'],
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Sunita Krishnan',
    specialization: 'Cardiology',
    hospital: 'Max Hospital',
    location: 'Gurugram',
    experience: 14,
    rating: 4.8,
    reviews: 124,
    fee: 1400,
    slots: ['09:30 AM', '03:00 PM', '05:30 PM'],
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Ananya Sharma',
    specialization: 'Neurology',
    hospital: 'Max Hospital',
    location: 'Delhi NCR',
    experience: 12,
    rating: 4.8,
    reviews: 95,
    fee: 1800,
    slots: ['11:30 AM', '03:00 PM'],
    photo: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Sanjay Goel',
    specialization: 'Neurology',
    hospital: 'Apollo Hospital',
    location: 'Delhi NCR',
    experience: 18,
    rating: 4.9,
    reviews: 210,
    fee: 2000,
    slots: ['10:00 AM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face',
    availableToday: false
  },
  {
    name: 'Dr. Vikram Singh',
    specialization: 'Orthopedics',
    hospital: 'Medanta Hospital',
    location: 'Gurugram',
    experience: 15,
    rating: 4.7,
    reviews: 140,
    fee: 1200,
    slots: ['09:00 AM', '01:00 PM', '05:00 PM'],
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Preeti Agrawal',
    specialization: 'Orthopedics',
    hospital: 'Fortis Hospital',
    location: 'Delhi NCR',
    experience: 11,
    rating: 4.6,
    reviews: 88,
    fee: 1100,
    slots: ['11:00 AM', '03:30 PM'],
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Pooja Verma',
    specialization: 'Dermatology',
    hospital: 'BLK Hospital',
    location: 'Delhi NCR',
    experience: 10,
    rating: 4.8,
    reviews: 110,
    fee: 1000,
    slots: ['12:00 PM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=200&h=200&fit=crop&crop=face',
    availableToday: false
  },
  {
    name: 'Dr. Vivek Oberoi',
    specialization: 'Dermatology',
    hospital: 'Medanta Hospital',
    location: 'Gurugram',
    experience: 13,
    rating: 4.7,
    reviews: 94,
    fee: 1200,
    slots: ['10:00 AM', '02:00 PM'],
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Ritu Sethi',
    specialization: 'ENT',
    hospital: 'Fortis Hospital',
    location: 'Delhi NCR',
    experience: 9,
    rating: 4.5,
    reviews: 64,
    fee: 900,
    slots: ['09:30 AM', '01:30 PM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Manoj Pandey',
    specialization: 'ENT',
    hospital: 'Max Hospital',
    location: 'Gurugram',
    experience: 14,
    rating: 4.8,
    reviews: 120,
    fee: 1100,
    slots: ['11:00 AM', '03:00 PM'],
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Alok Gupta',
    specialization: 'Ophthalmology',
    hospital: 'Medanta Hospital',
    location: 'Gurugram',
    experience: 17,
    rating: 4.9,
    reviews: 195,
    fee: 1400,
    slots: ['10:00 AM', '02:00 PM', '05:00 PM'],
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Neha Kapoor',
    specialization: 'Ophthalmology',
    hospital: 'Apollo Hospital',
    location: 'Delhi NCR',
    experience: 12,
    rating: 4.7,
    reviews: 110,
    fee: 1200,
    slots: ['09:00 AM', '12:00 PM', '03:30 PM'],
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Harish Chandra',
    specialization: 'Pulmonology',
    hospital: 'BLK Hospital',
    location: 'Delhi NCR',
    experience: 16,
    rating: 4.8,
    reviews: 135,
    fee: 1500,
    slots: ['10:30 AM', '02:30 PM'],
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face',
    availableToday: false
  },
  {
    name: 'Dr. Priya Nair',
    specialization: 'Pulmonology',
    hospital: 'Max Hospital',
    location: 'Gurugram',
    experience: 10,
    rating: 4.6,
    reviews: 74,
    fee: 1200,
    slots: ['09:00 AM', '01:00 PM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Amit Kulkarni',
    specialization: 'Gastroenterology',
    hospital: 'Medanta Hospital',
    location: 'Gurugram',
    experience: 14,
    rating: 4.6,
    reviews: 80,
    fee: 1300,
    slots: ['10:30 AM', '02:30 PM'],
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Kavita Rao',
    specialization: 'Gastroenterology',
    hospital: 'Fortis Hospital',
    location: 'Delhi NCR',
    experience: 15,
    rating: 4.8,
    reviews: 102,
    fee: 1400,
    slots: ['12:00 PM', '04:30 PM'],
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Suresh Raina',
    specialization: 'Nephrology',
    hospital: 'Max Hospital',
    location: 'Delhi NCR',
    experience: 13,
    rating: 4.7,
    reviews: 90,
    fee: 1300,
    slots: ['10:00 AM', '03:00 PM'],
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Meenakshi Sen',
    specialization: 'Nephrology',
    hospital: 'Apollo Hospital',
    location: 'Gurugram',
    experience: 11,
    rating: 4.6,
    reviews: 62,
    fee: 1200,
    slots: ['11:30 AM', '02:30 PM', '05:00 PM'],
    photo: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Vijay Shekhar',
    specialization: 'Urology',
    hospital: 'BLK Hospital',
    location: 'Delhi NCR',
    experience: 15,
    rating: 4.8,
    reviews: 114,
    fee: 1600,
    slots: ['09:00 AM', '01:00 PM', '04:30 PM'],
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Divya Dutta',
    specialization: 'Urology',
    hospital: 'Fortis Hospital',
    location: 'Gurugram',
    experience: 9,
    rating: 4.5,
    reviews: 58,
    fee: 1300,
    slots: ['10:30 AM', '03:30 PM'],
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Anil Kapoor',
    specialization: 'Endocrinology',
    hospital: 'Apollo Hospital',
    location: 'Delhi NCR',
    experience: 20,
    rating: 4.9,
    reviews: 240,
    fee: 1800,
    slots: ['10:00 AM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Shalini Vats',
    specialization: 'Endocrinology',
    hospital: 'Max Hospital',
    location: 'Gurugram',
    experience: 11,
    rating: 4.7,
    reviews: 82,
    fee: 1400,
    slots: ['09:00 AM', '01:30 PM', '05:00 PM'],
    photo: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=200&h=200&fit=crop&crop=face',
    availableToday: false
  },
  {
    name: 'Dr. Archana Goel',
    specialization: 'Gynecology',
    hospital: 'Fortis Hospital',
    location: 'Delhi NCR',
    experience: 18,
    rating: 4.9,
    reviews: 198,
    fee: 1500,
    slots: ['09:30 AM', '12:30 PM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Sunita Reddy',
    specialization: 'Gynecology',
    hospital: 'Apollo Hospital',
    location: 'Gurugram',
    experience: 14,
    rating: 4.8,
    reviews: 130,
    fee: 1600,
    slots: ['10:00 AM', '02:00 PM', '05:30 PM'],
    photo: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Shruti Iyer',
    specialization: 'Pediatrics',
    hospital: 'Apollo Hospital',
    location: 'Delhi NCR',
    experience: 11,
    rating: 4.9,
    reviews: 160,
    fee: 900,
    slots: ['08:30 AM', '11:00 AM', '03:30 PM'],
    photo: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Rohan Joshi',
    specialization: 'Pediatrics',
    hospital: 'Medanta Hospital',
    location: 'Gurugram',
    experience: 8,
    rating: 4.5,
    reviews: 70,
    fee: 800,
    slots: ['10:00 AM', '02:00 PM', '04:30 PM'],
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Sameer Malhotra',
    specialization: 'Psychiatry',
    hospital: 'Max Hospital',
    location: 'Delhi NCR',
    experience: 17,
    rating: 4.9,
    reviews: 185,
    fee: 2000,
    slots: ['10:00 AM', '03:30 PM', '06:00 PM'],
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Rashmi Roy',
    specialization: 'Psychiatry',
    hospital: 'BLK Hospital',
    location: 'Gurugram',
    experience: 12,
    rating: 4.7,
    reviews: 98,
    fee: 1500,
    slots: ['09:30 AM', '01:30 PM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Vinod Raina',
    specialization: 'Oncology',
    hospital: 'Fortis Hospital',
    location: 'Delhi NCR',
    experience: 22,
    rating: 4.9,
    reviews: 290,
    fee: 2200,
    slots: ['09:00 AM', '12:00 PM', '03:00 PM'],
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Kiran Mazumdar',
    specialization: 'Oncology',
    hospital: 'Medanta Hospital',
    location: 'Gurugram',
    experience: 19,
    rating: 4.8,
    reviews: 215,
    fee: 1800,
    slots: ['11:00 AM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Nitin Arora',
    specialization: 'Dentistry',
    hospital: 'Apollo Hospital',
    location: 'Delhi NCR',
    experience: 11,
    rating: 4.7,
    reviews: 112,
    fee: 800,
    slots: ['09:30 AM', '02:30 PM', '05:00 PM'],
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  },
  {
    name: 'Dr. Sneha Singhal',
    specialization: 'Dentistry',
    hospital: 'Max Hospital',
    location: 'Gurugram',
    experience: 14,
    rating: 4.8,
    reviews: 146,
    fee: 1000,
    slots: ['10:00 AM', '01:00 PM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=200&h=200&fit=crop&crop=face',
    availableToday: true
  }
];

const targetCounts: Record<string, number> = {
  Cardiology: 32,
  Neurology: 18,
  Orthopedics: 24,
  Dermatology: 14,
  ENT: 11,
  Ophthalmology: 15,
  Pulmonology: 20,
  Gastroenterology: 16,
  Nephrology: 9,
  Urology: 12,
  Endocrinology: 10,
  Gynecology: 22,
  Pediatrics: 28,
  Psychiatry: 13,
  Oncology: 17,
  Dentistry: 15
};

const firstNamesMale = ['Arjun', 'Pranav', 'Karan', 'Aditya', 'Vikram', 'Rajesh', 'Sanjay', 'Alok', 'Amit', 'Harish', 'Vijay', 'Anil', 'Rohan', 'Sameer', 'Vinod', 'Nitin', 'Manish', 'Dev', 'Rahul', 'Abhishek'];
const firstNamesFemale = ['Priya', 'Kavita', 'Meenakshi', 'Divya', 'Shalini', 'Archana', 'Shruti', 'Rashmi', 'Kiran', 'Sneha', 'Sunita', 'Ananya', 'Pooja', 'Preeti', 'Ritu', 'Neha', 'Priti', 'Swati', 'Tanvi', 'Anjali'];
const lastNames = ['Mehta', 'Sharma', 'Singh', 'Verma', 'Kulkarni', 'Iyer', 'Sethi', 'Pandey', 'Gupta', 'Kapoor', 'Chandra', 'Nair', 'Rao', 'Raina', 'Sen', 'Shekhar', 'Dutta', 'Vats', 'Goel', 'Reddy', 'Joshi', 'Malhotra', 'Roy', 'Arora', 'Singhal', 'Chawla', 'Saxena', 'Mishra', 'Prasad', 'Trivedi'];
const hospitals = ['Fortis Hospital', 'Max Hospital', 'Medanta Hospital', 'BLK Hospital', 'Apollo Hospital'];
const locations = ['Delhi NCR', 'Gurugram'];
const photosMale = [
  'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face'
];
const photosFemale = [
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=200&h=200&fit=crop&crop=face'
];

export function getDoctors(): Doctor[] {
  const allDoctors: Doctor[] = [];
  
  // Add base hand-crafted doctors first, assigning stable IDs
  baseDoctors.forEach((doc, idx) => {
    allDoctors.push({
      ...doc,
      id: `doc-base-${idx + 1}`
    });
  });

  // For each department, generate up to target count
  Object.entries(targetCounts).forEach(([dept, targetCount]) => {
    const existing = allDoctors.filter(d => d.specialization === dept);
    const countNeeded = targetCount - existing.length;

    for (let i = 0; i < countNeeded; i++) {
      // Deterministic generation based on dept name and index to be stable
      const seed = dept.charCodeAt(0) + dept.charCodeAt(dept.length - 1) + i;
      const isMale = seed % 2 === 0;
      
      const firstName = isMale 
        ? firstNamesMale[seed % firstNamesMale.length]
        : firstNamesFemale[seed % firstNamesFemale.length];
      const lastName = lastNames[(seed * 3) % lastNames.length];
      const name = `Dr. ${firstName} ${lastName}`;
      
      const hospital = hospitals[(seed * 7) % hospitals.length];
      const location = locations[(seed * 11) % locations.length];
      const experience = 5 + (seed % 20); // 5 to 25 years
      const rating = parseFloat((4.2 + ((seed % 8) / 10)).toFixed(1)); // 4.2 to 4.9
      const reviews = 20 + (seed % 180);
      const fee = 600 + ((seed % 15) * 100); // 600 to 2000

      const slotSets = [
        ['09:00 AM', '12:00 PM', '03:00 PM'],
        ['10:00 AM', '02:00 PM', '04:30 PM'],
        ['11:30 AM', '03:00 PM', '05:30 PM'],
        ['08:30 AM', '11:00 AM', '03:30 PM']
      ];
      const slots = slotSets[seed % slotSets.length];
      
      const photo = isMale
        ? photosMale[seed % photosMale.length]
        : photosFemale[seed % photosFemale.length];

      const availableToday = seed % 3 !== 0;

      allDoctors.push({
        id: `doc-gen-${dept.toLowerCase()}-${i + 1}`,
        name,
        specialization: dept,
        hospital,
        location,
        experience,
        rating,
        reviews,
        fee,
        slots,
        photo,
        availableToday
      });
    }
  });

  return allDoctors;
}
