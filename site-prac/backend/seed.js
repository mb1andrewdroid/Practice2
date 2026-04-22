const db = require('./db');

db.serialize(() => {
  // Clear existing data
  db.run('DELETE FROM messages');
  db.run('DELETE FROM tutors');
  db.run('DELETE FROM users WHERE role = "tutor"'); // Keep students

  // Insert tutors
const tutors = [
    // Existing
    {
      name: 'Анна Иванова',
      avatar: '👩‍🏫',
      subjects: 'Математика, Алгебра',
      rate: 800,
      rating: 5,
      bio: 'Опытный репетитор по математике для школьников. Подготовка к ЕГЭ.',
      city: 'Москва'
    },
    {
      name: 'Иван Петров',
      avatar: '👨‍🏫',
      subjects: 'Физика',
      rate: 1000,
      rating: 4.8,
      bio: 'Физик с 10-летним опытом. Индивидуальный подход.',
      city: 'Москва'
    },
    {
      name: 'Мария Сидорова',
      avatar: '👩‍🎓',
      subjects: 'Английский язык',
      rate: 1200,
      rating: 4.9,
      bio: 'Native speaker. Подготовка к IELTS, TOEFL.',
      city: 'Москва'
    },
    {
      name: 'Дмитрий Козлов',
      avatar: '👨‍💻',
      subjects: 'Программирование, Python',
      rate: 1500,
      rating: 5,
      bio: 'Программист. Курсы Python для начинающих.',
      city: 'Москва'
    },
    // 20+ more
    {
      name: 'Елена Смирнова',
      avatar: '👩‍🏫',
      subjects: 'Русский язык, Литература',
      rate: 900,
      rating: 4.7,
      bio: 'Подготовка к ЕГЭ по русскому языку.',
      city: 'СПб'
    },
    {
      name: 'Алексей Морозов',
      avatar: '👨‍🏫',
      subjects: 'Химия',
      rate: 1100,
      rating: 4.9,
      bio: 'Химия для школьников и студентов.',
      city: 'Москва'
    },
    {
      name: 'Ольга Кузнецова',
      avatar: '👩‍🎓',
      subjects: 'История',
      rate: 850,
      rating: 4.6,
      bio: 'История России и мира. Подготовка к ОГЭ.',
      city: 'Екатеринбург'
    },
    {
      name: 'Сергей Васильев',
      avatar: '👨‍💻',
      subjects: 'Информатика',
      rate: 1300,
      rating: 5,
      bio: 'Программирование, алгоритмы.',
      city: 'Новосибирск'
    },
    {
      name: 'Татьяна Федорова',
      avatar: '👩‍🏫',
      subjects: 'Биология',
      rate: 950,
      rating: 4.8,
      bio: 'Биология для ЕГЭ.',
      city: 'Москва'
    },
    {
      name: 'Николай Орлов',
      avatar: '👨‍🏫',
      subjects: 'Геометрия',
      rate: 700,
      rating: 4.5,
      bio: 'Геометрия для 7-11 классов.',
      city: 'Казань'
    },
    {
      name: 'Виктория Романова',
      avatar: '👩‍🎓',
      subjects: 'Немецкий язык',
      rate: 1400,
      rating: 4.9,
      bio: 'Немецкий B1-C1.',
      city: 'СПб'
    },
    {
      name: 'Михаил Попов',
      avatar: '👨‍💻',
      subjects: 'JavaScript',
      rate: 1600,
      rating: 5,
      bio: 'Frontend разработка.',
      city: 'Москва'
    },
    {
      name: 'Екатерина Новикова',
      avatar: '👩‍🏫',
      subjects: 'География',
      rate: 750,
      rating: 4.7,
      bio: 'География для ОГЭ/ЕГЭ.',
      city: 'Ростов'
    },
    {
      name: 'Андрей Лебедев',
      avatar: '👨‍🏫',
      subjects: 'Обществознание',
      rate: 900,
      rating: 4.8,
      bio: 'Обществознание ЕГЭ.',
      city: 'Самара'
    },
    {
      name: 'Ирина Зайцева',
      avatar: '👩‍🎓',
      subjects: 'Французский',
      rate: 1200,
      rating: 4.9,
      bio: 'Французский язык.',
      city: 'Москва'
    },
    {
      name: 'Павел Соколов',
      avatar: '👨‍💻',
      subjects: 'Java',
      rate: 1700,
      rating: 5,
      bio: 'Java разработка.',
      city: 'СПб'
    },
    {
      name: 'Наталья Григорьева',
      avatar: '👩‍🏫',
      subjects: 'Музыка',
      rate: 600,
      rating: 4.6,
      bio: 'Сольфеджио, фортепиано.',
      city: 'Красноярск'
    },
    {
      name: 'Владимир Киселев',
      avatar: '👨‍🏫',
      subjects: 'Экономика',
      rate: 1100,
      rating: 4.7,
      bio: 'Экономика для ЕГЭ.',
      city: 'Нижний Новгород'
    },
    {
      name: 'Юлия Михайлова',
      avatar: '👩‍🎓',
      subjects: 'Испанский',
      rate: 1300,
      rating: 4.9,
      bio: 'Испанский язык.',
      city: 'Москва'
    },
    {
      name: 'Константин Белов',
      avatar: '👨‍💻',
      subjects: 'C++',
      rate: 1800,
      rating: 5,
      bio: 'C++ программирование.',
      city: 'Москва'
    },
    {
      name: 'Анастасия Павлова',
      avatar: '👩‍🏫',
      subjects: 'Дизайн',
      rate: 1400,
      rating: 4.8,
      bio: 'Графический дизайн.',
      city: 'СПб'
    }
  ];

  const stmt = db.prepare('INSERT INTO tutors (name, avatar, subjects, rate, rating, bio, city) VALUES (?, ?, ?, ?, ?, ?, ?)');

  tutors.forEach(tutor => stmt.run(tutor.name, tutor.avatar, tutor.subjects, tutor.rate, tutor.rating, tutor.bio, tutor.city));

  stmt.finalize(() => {
    console.log('Seed data inserted! 4 tutors added.');
    
    // Seed fake messages for tutor 1 (userId=1 is fake student)
    const fakeMsgs = [
      { sender_id: 0, receiver_id: 1, tutor_id: 1, content: 'Добрый день! Готов приступить к занятиям по математике.' },
      { sender_id: 1, receiver_id: 0, tutor_id: 1, content: 'Здравствуйте! Интересует подготовка к ЕГЭ.' }
    ];
    const msgStmt = db.prepare('INSERT INTO messages (sender_id, receiver_id, tutor_id, content) VALUES (?, ?, ?, ?)');
    fakeMsgs.forEach(msg => msgStmt.run(msg.sender_id, msg.receiver_id, msg.tutor_id, msg.content));
    msgStmt.finalize(() => {
      console.log('✅ Fake messages seeded for demo!');
      db.close();
    });
  });
});
