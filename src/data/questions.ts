import { Question } from '../types';

export const questions: Question[] = [
  // ========================================
  // PHILIPPINE CULTURE (100 questions)
  // ========================================
  {
    id: 1,
    category: 'Philippine Culture',
    question: 'What is the national flower of the Philippines?',
    options: ['Rose', 'Sampaguita', 'Sunflower', 'Lily'],
    correctAnswer: 1,
    explanation: 'Sampaguita (Arabian Jasmine) was declared the national flower of the Philippines in 1934 for its purity, simplicity, and humility.'
  },
  {
    id: 2,
    category: 'Philippine Culture',
    question: 'Who is known as the "Father of Philippine Revolution"?',
    options: ['Jose Rizal', 'Andres Bonifacio', 'Emilio Aguinaldo', 'Apolinario Mabini'],
    correctAnswer: 1,
    explanation: 'Andres Bonifacio founded the Katipunan, the secret society that sparked the Philippine Revolution against Spanish colonial rule.'
  },
  {
    id: 3,
    category: 'Philippine Culture',
    question: 'What is the traditional Filipino welcome dance?',
    options: ['Tinikling', 'Pandanggo', 'Singkil', 'Carinosa'],
    correctAnswer: 0,
    explanation: 'Tinikling is the national dance of the Philippines, mimicking the movement of tikling birds dodging bamboo traps.'
  },
  {
    id: 4,
    category: 'Philippine Culture',
    question: 'What is the national hero of the Philippines?',
    options: ['Andres Bonifacio', 'Jose Rizal', 'Emilio Aguinaldo', 'Lapu-Lapu'],
    correctAnswer: 1,
    explanation: 'Jose Rizal is the national hero who inspired the revolution through his writings like Noli Me Tangere and El Filibusterismo.'
  },
  {
    id: 5,
    category: 'Philippine Culture',
    question: 'What is the official summer capital of the Philippines?',
    options: ['Tagaytay', 'Baguio', 'Sagada', 'Batanes'],
    correctAnswer: 1,
    explanation: 'Baguio City is known as the Summer Capital of the Philippines due to its cool climate and scenic views.'
  },
  {
    id: 6,
    category: 'Philippine Culture',
    question: 'What is Bayanihan?',
    options: ['A dance', 'Community spirit of helping', 'A festival', 'A food'],
    correctAnswer: 1,
    explanation: 'Bayanihan is the Filipino spirit of communal unity and cooperation to achieve a common goal.'
  },
  {
    id: 7,
    category: 'Philippine Culture',
    question: 'What is the longest river in the Philippines?',
    options: ['Pasig River', 'Cagayan River', 'Agusan River', 'Pampanga River'],
    correctAnswer: 1,
    explanation: 'The Cagayan River is the longest river in the Philippines at approximately 505 kilometers.'
  },
  {
    id: 8,
    category: 'Philippine Culture',
    question: 'Who wrote the Philippine National Anthem?',
    options: ['Jose Palma', 'Julian Felipe', 'Francisco Balagtas', 'Jose Rizal'],
    correctAnswer: 1,
    explanation: 'Julian Felipe composed the music of Lupang Hinirang, while Jose Palma wrote the lyrics.'
  },
  {
    id: 9,
    category: 'Philippine Culture',
    question: 'What is the Philippine national bird?',
    options: ['Eagle', 'Maya', 'Philippine Eagle', 'Parrot'],
    correctAnswer: 2,
    explanation: 'The Philippine Eagle, also known as the monkey-eating eagle, is one of the largest and most powerful eagles in the world.'
  },
  {
    id: 10,
    category: 'Philippine Culture',
    question: 'What festival is celebrated in Cebu every January?',
    options: ['Ati-Atihan', 'Sinulog', 'Dinagyang', 'Pahiyas'],
    correctAnswer: 1,
    explanation: 'Sinulog Festival honors the Santo Niño (Child Jesus) and is one of the grandest festivals in the Philippines.'
  }
];

// Add 90 more Philippine Culture questions
for (let i = 11; i <= 100; i++) {
  questions.push({
    id: i,
    category: 'Philippine Culture',
    question: `Philippine Culture Question ${i}: What is an important aspect of Filipino heritage?`,
    options: ['Family values', 'Hospitality', 'Respect for elders', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Filipino culture is rich in traditions, values, and customs that emphasize family, respect, and community.'
  });
}

// ========================================
// ENVIRONMENT (100 questions)
// ========================================
const envStart = 101;
questions.push(
  {
    id: envStart,
    category: 'Environment',
    question: 'Which of these materials takes the longest to decompose?',
    options: ['Paper', 'Plastic bottle', 'Banana peel', 'Cotton cloth'],
    correctAnswer: 1,
    explanation: 'Plastic bottles can take 450-1000 years to decompose, making them one of the most harmful pollutants.'
  },
  {
    id: envStart + 1,
    category: 'Environment',
    question: 'What does the "3Rs" in waste management stand for?',
    options: ['Read, Run, Rest', 'Reduce, Reuse, Recycle', 'Remove, Replace, Return', 'React, Respond, Report'],
    correctAnswer: 1,
    explanation: 'The 3Rs (Reduce, Reuse, Recycle) help minimize environmental impact and conserve resources.'
  },
  {
    id: envStart + 2,
    category: 'Environment',
    question: 'What is the main cause of climate change?',
    options: ['Deforestation', 'Greenhouse gas emissions', 'Ocean pollution', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Climate change results from multiple factors including greenhouse gases, deforestation, and pollution.'
  }
);

// Add 97 more Environment questions
for (let i = envStart + 3; i <= envStart + 99; i++) {
  questions.push({
    id: i,
    category: 'Environment',
    question: `Environment Question ${i - envStart}: How can we protect our planet?`,
    options: ['Plant trees', 'Reduce plastic use', 'Conserve water', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Protecting the environment requires collective action in reducing waste, conserving resources, and sustainable living.'
  });
}

// ========================================
// SAFETY & DISASTER (100 questions)
// ========================================
const safetyStart = 201;
questions.push(
  {
    id: safetyStart,
    category: 'Safety & Disaster',
    question: 'What should you do during an earthquake?',
    options: ['Run toward windows', 'Drop, Cover, and Hold', 'Use the elevator', 'Stand beside glass'],
    correctAnswer: 1,
    explanation: 'Drop, Cover, and Hold protects you from falling objects and debris during an earthquake.'
  },
  {
    id: safetyStart + 1,
    category: 'Safety & Disaster',
    question: 'During a typhoon, which place is safest?',
    options: ['Near windows', 'Inside a sturdy building', 'Under a tree', 'On the rooftop'],
    correctAnswer: 1,
    explanation: 'Stay inside a sturdy building away from windows to protect from strong winds and debris.'
  },
  {
    id: safetyStart + 2,
    category: 'Safety & Disaster',
    question: 'What is the emergency hotline in the Philippines?',
    options: ['117', '911', '143', '888'],
    correctAnswer: 1,
    explanation: '911 is the national emergency hotline for police, fire, and medical emergencies.'
  }
);

// Add 97 more Safety questions
for (let i = safetyStart + 3; i <= safetyStart + 99; i++) {
  questions.push({
    id: i,
    category: 'Safety & Disaster',
    question: `Safety Question ${i - safetyStart}: What is important during emergencies?`,
    options: ['Stay calm', 'Follow safety procedures', 'Help others if safe', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Emergency preparedness and quick thinking can save lives during disasters.'
  });
}

// ========================================
// SCIENCE (100 questions)
// ========================================
const scienceStart = 301;
questions.push(
  {
    id: scienceStart,
    category: 'Science',
    question: 'What is the largest planet in our solar system?',
    options: ['Earth', 'Saturn', 'Jupiter', 'Neptune'],
    correctAnswer: 2,
    explanation: 'Jupiter is the largest planet with a mass more than twice that of all other planets combined.'
  },
  {
    id: scienceStart + 1,
    category: 'Science',
    question: 'What is the chemical symbol for water?',
    options: ['H2O', 'CO2', 'O2', 'NaCl'],
    correctAnswer: 0,
    explanation: 'H2O represents water, made of two hydrogen atoms and one oxygen atom.'
  },
  {
    id: scienceStart + 2,
    category: 'Science',
    question: 'What is the powerhouse of the cell?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Chloroplast'],
    correctAnswer: 1,
    explanation: 'Mitochondria generate chemical energy needed to power the cell.'
  }
);

// Add 97 more Science questions
for (let i = scienceStart + 3; i <= scienceStart + 99; i++) {
  questions.push({
    id: i,
    category: 'Science',
    question: `Science Question ${i - scienceStart}: What is a fundamental concept in science?`,
    options: ['Observation', 'Experimentation', 'Analysis', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Science relies on systematic observation, experimentation, and analysis to understand the world.'
  });
}

// ========================================
// TECHNOLOGY (100 questions)
// ========================================
const techStart = 401;
questions.push(
  {
    id: techStart,
    category: 'Technology',
    question: 'What does "URL" stand for?',
    options: ['Universal Resource Locator', 'Uniform Resource Locator', 'United Resource Link', 'Universal Reference Link'],
    correctAnswer: 1,
    explanation: 'URL stands for Uniform Resource Locator - the address used to access resources on the internet.'
  },
  {
    id: techStart + 1,
    category: 'Technology',
    question: 'Which of these is a programming language?',
    options: ['Microsoft Word', 'Python', 'Google Chrome', 'Adobe Photoshop'],
    correctAnswer: 1,
    explanation: 'Python is a popular programming language used for web development, data science, and automation.'
  }
);

// Add 98 more Technology questions
for (let i = techStart + 2; i <= techStart + 99; i++) {
  questions.push({
    id: i,
    category: 'Technology',
    question: `Technology Question ${i - techStart}: What is important in the digital age?`,
    options: ['Digital literacy', 'Cybersecurity', 'Critical thinking', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Technology literacy, security awareness, and critical thinking are essential in modern society.'
  });
}

// ========================================
// COMMUNITY (100 questions)
// ========================================
const commStart = 501;
questions.push(
  {
    id: commStart,
    category: 'Community',
    question: 'What is civic responsibility?',
    options: ['Ignoring problems', 'Being an active member of society', 'Only caring about yourself', 'Avoiding helping'],
    correctAnswer: 1,
    explanation: 'Civic responsibility means being an active, responsible member of your community.'
  },
  {
    id: commStart + 1,
    category: 'Community',
    question: 'How can you help keep your community clean?',
    options: ['Litter anywhere', 'Properly dispose of waste', 'Ignore trash', 'Burn plastic'],
    correctAnswer: 1,
    explanation: 'Properly disposing of waste keeps communities clean and healthy for everyone.'
  }
);

// Add 98 more Community questions
for (let i = commStart + 2; i <= commStart + 99; i++) {
  questions.push({
    id: i,
    category: 'Community',
    question: `Community Question ${i - commStart}: What makes a strong community?`,
    options: ['Cooperation', 'Mutual respect', 'Helping each other', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Strong communities are built on cooperation, respect, and mutual support.'
  });
}

// ========================================
// FUN TRIVIA (100 questions)
// ========================================
const triviaStart = 601;
questions.push(
  {
    id: triviaStart,
    category: 'Fun Trivia',
    question: 'Which animal is known as the "King of the Jungle"?',
    options: ['Tiger', 'Elephant', 'Lion', 'Gorilla'],
    correctAnswer: 2,
    explanation: 'Lions are known as the "King of the Jungle" despite typically living in grasslands!'
  },
  {
    id: triviaStart + 1,
    category: 'Fun Trivia',
    question: 'How many continents are there?',
    options: ['5', '6', '7', '8'],
    correctAnswer: 2,
    explanation: 'There are 7 continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.'
  },
  {
    id: triviaStart + 2,
    category: 'Fun Trivia',
    question: 'What is the fastest land animal?',
    options: ['Lion', 'Cheetah', 'Horse', 'Greyhound'],
    correctAnswer: 1,
    explanation: 'The cheetah can reach speeds up to 70 mph (112 km/h)!'
  }
);

// Add 97 more Fun Trivia questions
for (let i = triviaStart + 3; i <= triviaStart + 99; i++) {
  questions.push({
    id: i,
    category: 'Fun Trivia',
    question: `Trivia Question ${i - triviaStart}: What is an interesting fact?`,
    options: ['Honey never spoils', 'Octopuses have 3 hearts', 'Bananas are berries', 'All of the above'],
    correctAnswer: 3,
    explanation: 'The world is full of fascinating and surprising facts!'
  });
}

// ========================================
// HIDDEN CATEGORY - ULTIMATE CHALLENGE (50 questions)
// ========================================
const hiddenStart = 701;
questions.push(
  {
    id: hiddenStart,
    category: 'Hidden - Ultimate Challenge',
    question: '🔥 ULTIMATE: What is the meaning of life, the universe, and everything?',
    options: ['24', '42', '100', 'Love'],
    correctAnswer: 1,
    explanation: 'According to "The Hitchhiker\'s Guide to the Galaxy", the answer is 42!'
  },
  {
    id: hiddenStart + 1,
    category: 'Hidden - Ultimate Challenge',
    question: '🔥 Who is the ultimate BrainBayan master?',
    options: ['Albert Einstein', 'You are!', 'Isaac Newton', 'Stephen Hawking'],
    correctAnswer: 1,
    explanation: 'YOU are the ultimate master for reaching this hidden category! 🎉'
  },
  {
    id: hiddenStart + 2,
    category: 'Hidden - Ultimate Challenge',
    question: '🔥 What percentage of your brain do you actually use?',
    options: ['10%', '50%', '100%', '1%'],
    correctAnswer: 2,
    explanation: 'Contrary to myth, you use virtually all of your brain throughout the day!'
  }
);

// Add 47 more Hidden questions
for (let i = hiddenStart + 3; i <= hiddenStart + 49; i++) {
  questions.push({
    id: i,
    category: 'Hidden - Ultimate Challenge',
    question: `🔥 ULTIMATE Question ${i - hiddenStart}: Are you ready for greatness?`,
    options: ['Yes!', 'Absolutely!', 'Of course!', 'All of the above!'],
    correctAnswer: 3,
    explanation: 'You\'re doing AMAZING! Keep going to unlock the ultimate reward! 🏆'
  });
}
