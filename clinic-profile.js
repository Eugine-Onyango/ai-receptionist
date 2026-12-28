// Single source of truth for Amani Dental Care's facts
// Later, our AI Receptionist and Dashboard will both read from here.

const clinicProfile = {
  name: 'Amani Dental Care',
  receptionistName: 'Grace',
  location: '3rd Floor, Westgate Plaza, Westlands, Nairobi',
  phone: '+254 712 345 678',
  hours: 'Mon-Fri: 8:00 AM - 6:00 PM | Sat: 9:00 AM - 4:00 PM | Sun: Closed',
  insurance: 'SHA, Jubilee, AAR, Britam, CIC, Madison, and APA Insurance',
  requireApproval: false,
  doctors: [
    'Dr. Wanjiku Kamau (Lead Dentist)',
    'Dr. Brian Ochieng (Orthodontist)'
  ],
  services: [
    { name: 'Dental Checkup & Consultation', price: 'KES 1,500', duration: '30 mins' },
    { name: 'Teeth Cleaning & Polishing', price: 'KES 3,500', duration: '45 mins' },
    { name: 'Tooth Extraction', price: 'KES 3,000', duration: '30 mins' },
    { name: 'Tooth Filling', price: 'KES 4,500', duration: '45 mins' },
    { name: 'Teeth Whitening', price: 'KES 15,000', duration: '60 mins' },
    { name: 'Braces Consultation', price: 'KES 2,000', duration: '30 mins' },
    { name: 'Emergency Toothache Relief', price: 'KES 2,500', duration: '30 mins' }
  ]
};

module.exports = clinicProfile;
