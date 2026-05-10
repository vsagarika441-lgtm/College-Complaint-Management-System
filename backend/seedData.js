const User = require('./models/User');
const Category = require('./models/Category');

const seedData = async () => {
  try {
    // Seed categories
    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      await Category.insertMany([
        { name: 'Hostel Complaints', description: 'Issues related to hostel facilities, rooms, cleanliness', icon: '🏠' },
        { name: 'College Maintenance', description: 'Infrastructure, electrical, plumbing issues in college', icon: '🔧' },
        { name: 'Academic Issues', description: 'Problems related to classes, faculty, syllabus', icon: '📚' },
        { name: 'Cafeteria & Food', description: 'Food quality, hygiene, pricing issues', icon: '🍽️' },
        { name: 'Transportation', description: 'Bus service, routes, driver behavior', icon: '🚌' },
        { name: 'Library', description: 'Books availability, study environment, timings', icon: '📖' },
        { name: 'Sports & Gym', description: 'Sports facilities, equipment, ground issues', icon: '⚽' },
        { name: 'Wi-Fi & Internet', description: 'Connectivity, speed, access point issues', icon: '📶' },
        { name: 'Examination', description: 'Exam schedules, hall tickets, results', icon: '📝' },
        { name: 'Other', description: 'General complaints not covered above', icon: '📋' }
      ]);
      console.log('✅ Categories seeded');
    }

    // Seed admin user
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@college.edu',
        password: 'admin123',
        role: 'admin'
      });
      console.log('✅ Admin user created: admin@college.edu / admin123');
    }

    // Seed demo student
    const studentExists = await User.findOne({ email: 'student@college.edu' });
    if (!studentExists) {
      await User.create({
        name: 'Demo Student',
        email: 'student@college.edu',
        password: 'student123',
        role: 'student',
        rollNumber: 'CS2021001',
        department: 'Computer Science'
      });
      console.log('✅ Demo student created: student@college.edu / student123');
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  }
};

module.exports = seedData;
