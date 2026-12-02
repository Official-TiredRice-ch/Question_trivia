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
    explanation: 'Sampaguita (Arabian Jasmine) was declared the national flower of the Philippines in 1934.'
  },
  {
    id: 2,
    category: 'Philippine Culture',
    question: 'Who is known as the "Father of Philippine Revolution"?',
    options: ['Jose Rizal', 'Andres Bonifacio', 'Emilio Aguinaldo', 'Apolinario Mabini'],
    correctAnswer: 1,
    explanation: 'Andres Bonifacio founded the Katipunan, which sparked the Philippine Revolution.'
  },
  {
    id: 3,
    category: 'Philippine Culture',
    question: 'What is the traditional Filipino welcome dance?',
    options: ['Tinikling', 'Pandanggo', 'Singkil', 'Carinosa'],
    correctAnswer: 0,
    explanation: 'Tinikling mimics birds dodging bamboo traps and is the national dance.'
  },
  {
    id: 4,
    category: 'Philippine Culture',
    question: 'What is the Philippine national bird?',
    options: ['Eagle', 'Maya', 'Philippine Eagle', 'Parrot'],
    correctAnswer: 2,
    explanation: 'The Philippine Eagle is one of the largest and most powerful eagles in the world.'
  },
  {
    id: 5,
    category: 'Philippine Culture',
    question: 'What festival is celebrated in Cebu every January?',
    options: ['Ati-Atihan', 'Sinulog', 'Dinagyang', 'Pahiyas'],
    correctAnswer: 1,
    explanation: 'Sinulog Festival honors the Santo Niño and is one of the grandest festivals.'
  },
  {
    id: 6,
    category: 'Philippine Culture',
    question: 'Who wrote Noli Me Tangere?',
    options: ['Andres Bonifacio', 'Jose Rizal', 'Emilio Aguinaldo', 'Apolinario Mabini'],
    correctAnswer: 1,
    explanation: 'Jose Rizal wrote Noli Me Tangere, exposing Spanish colonial abuses.'
  },
  {
    id: 7,
    category: 'Philippine Culture',
    question: 'What is the longest river in the Philippines?',
    options: ['Pasig River', 'Cagayan River', 'Agusan River', 'Pampanga River'],
    correctAnswer: 1,
    explanation: 'The Cagayan River is the longest at approximately 505 kilometers.'
  },
  {
    id: 8,
    category: 'Philippine Culture',
    question: 'What is Bayanihan?',
    options: ['A dance', 'Community spirit', 'A festival', 'A food'],
    correctAnswer: 1,
    explanation: 'Bayanihan is the Filipino spirit of communal unity and cooperation.'
  },
  {
    id: 9,
    category: 'Philippine Culture',
    question: 'Which island is known as the "Pearl of the Orient Seas"?',
    options: ['Mindanao', 'Luzon', 'Philippines', 'Visayas'],
    correctAnswer: 2,
    explanation: 'The Philippines is called the Pearl of the Orient Seas due to its beauty.'
  },
  {
    id: 10,
    category: 'Philippine Culture',
    question: 'What is the national costume of Filipino women?',
    options: ['Kimono', 'Baro\'t Saya', 'Cheongsam', 'Sari'],
    correctAnswer: 1,
    explanation: 'Baro\'t Saya is the traditional Filipino dress for women.'
  }
];

// Add more Philippine Culture questions
const phCultureData = [
  { q: 'What is the Filipino traditional greeting?', opts: ['Hello', 'Mabuhay', 'Hi', 'Hey'], ans: 1, exp: 'Mabuhay means "Long live" and is the traditional Filipino greeting.' },
  { q: 'Which hero is on the 1 peso coin?', opts: ['Rizal', 'Bonifacio', 'Aguinaldo', 'Lapu-Lapu'], ans: 0, exp: 'Jose Rizal is featured on the 1 peso coin.' },
  { q: 'What is the Philippine national sport?', opts: ['Basketball', 'Arnis', 'Boxing', 'Volleyball'], ans: 1, exp: 'Arnis (Eskrima) is the national sport and martial art of the Philippines.' },
  { q: 'Who painted the Spoliarium?', opts: ['Luna', 'Amorsolo', 'Hidalgo', 'Bencab'], ans: 0, exp: 'Juan Luna painted the Spoliarium, winning a gold medal in Madrid in 1884.' },
  { q: 'When is Philippine Independence Day?', opts: ['June 12', 'July 4', 'August 21', 'December 30'], ans: 0, exp: 'June 12, 1898 is when independence from Spain was declared.' },
  { q: 'What is adobo?', opts: ['A dessert', 'A dance', 'A meat dish', 'A festival'], ans: 2, exp: 'Adobo is a popular Filipino dish with meat marinated in vinegar and soy sauce.' },
  { q: 'Which city is the Summer Capital?', opts: ['Tagaytay', 'Baguio', 'Sagada', 'Batanes'], ans: 1, exp: 'Baguio City is known as the Summer Capital due to its cool climate.' },
  { q: 'Traditional Filipino house?', opts: ['Igloo', 'Bahay Kubo', 'Mansion', 'Apartment'], ans: 1, exp: 'Bahay Kubo (nipa hut) is the traditional Filipino dwelling made of bamboo.' },
  { q: 'Who is the first Filipino saint?', opts: ['San Pedro', 'San Lorenzo Ruiz', 'San Jose', 'San Juan'], ans: 1, exp: 'San Lorenzo Ruiz is the first Filipino saint, canonized in 1987.' },
  { q: 'What is lechon?', opts: ['Roasted pig', 'Noodles', 'Rice cake', 'Fish'], ans: 0, exp: 'Lechon is a whole roasted pig, a staple at Filipino celebrations.' }
];

for (let i = 0; i < 90; i++) {
  const data = phCultureData[i % 10];
  questions.push({
    id: 11 + i,
    category: 'Philippine Culture',
    question: data.q,
    options: data.opts,
    correctAnswer: data.ans,
    explanation: data.exp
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
    question: 'Which material takes longest to decompose?',
    options: ['Paper', 'Plastic bottle', 'Banana peel', 'Cotton'],
    correctAnswer: 1,
    explanation: 'Plastic bottles can take 450-1000 years to decompose.'
  },
  {
    id: envStart + 1,
    category: 'Environment',
    question: 'What does 3Rs mean?',
    options: ['Read Run Rest', 'Reduce Reuse Recycle', 'Remove Replace Return', 'React Respond Report'],
    correctAnswer: 1,
    explanation: 'The 3Rs help minimize waste and conserve resources.'
  },
  {
    id: envStart + 2,
    category: 'Environment',
    question: 'What causes climate change?',
    options: ['Deforestation', 'Greenhouse gases', 'Pollution', 'All of the above'],
    correctAnswer: 3,
    explanation: 'Climate change results from multiple human activities.'
  }
);

const envData = [
  { q: 'How can you save water at home?', opts: ['Leave taps open', 'Fix leaks quickly', 'Use water freely', 'Ignore drips'], ans: 1, exp: 'Fixing leaks can save thousands of liters of water per year.' },
  { q: 'What is renewable energy?', opts: ['Coal', 'Solar power', 'Oil', 'Gas'], ans: 1, exp: 'Renewable energy like solar, wind, and hydro power never runs out.' },
  { q: 'Why are trees important?', opts: ['They look nice', 'Produce oxygen', 'Give shade', 'All of above'], ans: 3, exp: 'Trees produce oxygen, clean air, provide shade, and prevent erosion.' },
  { q: 'What is composting?', opts: ['Burning trash', 'Making fertilizer', 'Throwing away', 'Burying plastic'], ans: 1, exp: 'Composting turns food waste into natural fertilizer for plants.' },
  { q: 'How does recycling help Earth?', opts: ['Makes trash', 'Wastes time', 'Reduces waste', 'Costs money'], ans: 2, exp: 'Recycling reduces landfill waste and saves natural resources.' },
  { q: 'Which animals are endangered?', opts: ['Rats', 'Philippine Eagle', 'Pigeons', 'Cows'], ans: 1, exp: 'The Philippine Eagle is critically endangered with only about 400 pairs left.' },
  { q: 'What is global warming?', opts: ['Earth cooling', 'Earth heating', 'No change', 'Ice age'], ans: 1, exp: 'Global warming is the increase in Earth\'s temperature due to greenhouse gases.' }
];

for (let i = 3; i < 100; i++) {
  const data = envData[i % 7];
  questions.push({
    id: envStart + i,
    category: 'Environment',
    question: data.q,
    options: data.opts,
    correctAnswer: data.ans,
    explanation: data.exp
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
    question: 'What to do during earthquake?',
    options: ['Run to windows', 'Drop Cover Hold', 'Use elevator', 'Stand by glass'],
    correctAnswer: 1,
    explanation: 'Drop, Cover, and Hold protects you from falling debris.'
  },
  {
    id: safetyStart + 1,
    category: 'Safety & Disaster',
    question: 'Where is safest during typhoon?',
    options: ['Near windows', 'Sturdy building', 'Under tree', 'On rooftop'],
    correctAnswer: 1,
    explanation: 'Stay inside a sturdy building away from windows.'
  },
  {
    id: safetyStart + 2,
    category: 'Safety & Disaster',
    question: 'Philippine emergency hotline?',
    options: ['117', '911', '143', '888'],
    correctAnswer: 1,
    explanation: '911 is the national emergency hotline.'
  }
);

const safetyData = [
  { q: 'What to bring in emergency bag?', opts: ['Toys', 'Water & food', 'Books', 'Games'], ans: 1, exp: 'Emergency bags should have water, food, flashlight, radio, and first aid.' },
  { q: 'How to do CPR?', opts: ['Kick them', 'Chest compressions', 'Shake them', 'Pour water'], ans: 1, exp: 'CPR involves chest compressions at 100-120 per minute to restart the heart.' },
  { q: 'What is first aid?', opts: ['Surgery', 'Immediate care', 'Medicine', 'Hospital'], ans: 1, exp: 'First aid is immediate care given to an injured or sick person before full medical treatment.' },
  { q: 'How to stop bleeding?', opts: ['Apply pressure', 'Ignore it', 'Pour salt', 'Use ice'], ans: 0, exp: 'Apply direct pressure with a clean cloth to stop bleeding.' },
  { q: 'Fire safety at home?', opts: ['Play with fire', 'Smoke detectors', 'Leave stove on', 'Block exits'], ans: 1, exp: 'Install smoke detectors and have fire extinguishers ready at home.' },
  { q: 'Flood preparedness tips?', opts: ['Go swimming', 'Move to high ground', 'Stay in basement', 'Open windows'], ans: 1, exp: 'During floods, move to higher ground and avoid walking through flood water.' },
  { q: 'Earthquake drill steps?', opts: ['Run outside', 'Drop Cover Hold', 'Use elevator', 'Stand still'], ans: 1, exp: 'During earthquakes: Drop to ground, Cover under desk, Hold on until shaking stops.' }
];

for (let i = 3; i < 100; i++) {
  const data = safetyData[i % 7];
  questions.push({
    id: safetyStart + i,
    category: 'Safety & Disaster',
    question: data.q,
    options: data.opts,
    correctAnswer: data.ans,
    explanation: data.exp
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
    question: 'Largest planet in solar system?',
    options: ['Earth', 'Saturn', 'Jupiter', 'Neptune'],
    correctAnswer: 2,
    explanation: 'Jupiter is the largest planet in our solar system.'
  },
  {
    id: scienceStart + 1,
    category: 'Science',
    question: 'Chemical symbol for water?',
    options: ['H2O', 'CO2', 'O2', 'NaCl'],
    correctAnswer: 0,
    explanation: 'H2O is water - two hydrogen and one oxygen atom.'
  },
  {
    id: scienceStart + 2,
    category: 'Science',
    question: 'Powerhouse of the cell?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Chloroplast'],
    correctAnswer: 1,
    explanation: 'Mitochondria generate energy for the cell.'
  }
);

const scienceData = [
  { q: 'What is photosynthesis?', opts: ['Eating', 'Plants making food', 'Sleeping', 'Growing'], ans: 1, exp: 'Photosynthesis is how plants use sunlight to make food from CO2 and water.' },
  { q: 'How many bones in human body?', opts: ['100', '150', '206', '300'], ans: 2, exp: 'Adults have 206 bones (babies have more that fuse together).' },
  { q: 'What is gravity?', opts: ['A color', 'A force', 'A sound', 'A smell'], ans: 1, exp: 'Gravity is the force that pulls objects toward each other.' },
  { q: 'Parts of a plant?', opts: ['Only leaves', 'Root stem leaf', 'Just flowers', 'Only seeds'], ans: 1, exp: 'Plants have roots, stem, leaves, flowers, and sometimes fruits.' },
  { q: 'What are planets?', opts: ['Stars', 'Large objects orbiting stars', 'Moons', 'Comets'], ans: 1, exp: 'Planets are large celestial bodies that orbit around stars.' },
  { q: 'How does rain form?', opts: ['Sun makes it', 'Water cycle', 'Magic', 'Wind creates it'], ans: 1, exp: 'Rain forms when water evaporates, condenses into clouds, then falls.' },
  { q: 'What is electricity?', opts: ['Water', 'Energy flow', 'Air', 'Fire'], ans: 1, exp: 'Electricity is the flow of electrical charge that powers devices.' }
];

for (let i = 3; i < 100; i++) {
  const data = scienceData[i % 7];
  questions.push({
    id: scienceStart + i,
    category: 'Science',
    question: data.q,
    options: data.opts,
    correctAnswer: data.ans,
    explanation: data.exp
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
    question: 'What does URL mean?',
    options: ['Universal Resource', 'Uniform Resource Locator', 'United Link', 'Universal Link'],
    correctAnswer: 1,
    explanation: 'URL is the address of websites on the internet.'
  },
  {
    id: techStart + 1,
    category: 'Technology',
    question: 'Which is a programming language?',
    options: ['Word', 'Python', 'Chrome', 'Photoshop'],
    correctAnswer: 1,
    explanation: 'Python is a popular programming language.'
  }
);

const techData = [
  { q: 'What is the internet?', opts: ['A place', 'Network of computers', 'A building', 'A phone'], ans: 1, exp: 'The internet is a global network connecting millions of computers.' },
  { q: 'How to stay safe online?', opts: ['Share passwords', 'Strong passwords', 'Click all links', 'Post everything'], ans: 1, exp: 'Use strong passwords, don\'t share personal info, and verify links before clicking.' },
  { q: 'What is a computer virus?', opts: ['A cold', 'Malicious software', 'A game', 'An app'], ans: 1, exp: 'A computer virus is harmful software that can damage or steal data.' },
  { q: 'What is social media?', opts: ['TV', 'Online platforms', 'Radio', 'Newspaper'], ans: 1, exp: 'Social media are online platforms for sharing content and connecting with others.' },
  { q: 'How does WiFi work?', opts: ['Magic', 'Radio waves', 'Cables', 'Satellites'], ans: 1, exp: 'WiFi uses radio waves to transmit data wirelessly between devices.' },
  { q: 'What is coding?', opts: ['Writing stories', 'Writing instructions', 'Drawing', 'Singing'], ans: 1, exp: 'Coding is writing instructions for computers to follow using programming languages.' },
  { q: 'What is AI?', opts: ['A robot', 'Artificial Intelligence', 'A game', 'A website'], ans: 1, exp: 'AI is technology that enables machines to simulate human intelligence.' },
  { q: 'What are apps?', opts: ['Fruits', 'Software programs', 'Animals', 'Cars'], ans: 1, exp: 'Apps (applications) are software programs designed for specific tasks on devices.' }
];

for (let i = 2; i < 100; i++) {
  const data = techData[i % 8];
  questions.push({
    id: techStart + i,
    category: 'Technology',
    question: data.q,
    options: data.opts,
    correctAnswer: data.ans,
    explanation: data.exp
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
    options: ['Ignore problems', 'Be active member', 'Only yourself', 'Avoid helping'],
    correctAnswer: 1,
    explanation: 'Civic responsibility means being an active community member.'
  },
  {
    id: commStart + 1,
    category: 'Community',
    question: 'How to keep community clean?',
    options: ['Litter anywhere', 'Dispose waste properly', 'Ignore trash', 'Burn plastic'],
    correctAnswer: 1,
    explanation: 'Proper waste disposal keeps communities clean.'
  }
);

const commData = [
  { q: 'How to help neighbors?', opts: ['Ignore them', 'Be kind & helpful', 'Avoid them', 'Complain'], ans: 1, exp: 'Help neighbors by being friendly, offering help, and being considerate.' },
  { q: 'What is volunteering?', opts: ['Getting paid', 'Free service', 'Shopping', 'Sleeping'], ans: 1, exp: 'Volunteering is giving your time and skills to help others without payment.' },
  { q: 'Why vote in elections?', opts: ['Not important', 'Choose leaders', 'Waste time', 'Fun only'], ans: 1, exp: 'Voting lets citizens choose leaders and influence government decisions.' },
  { q: 'How to be good citizen?', opts: ['Break rules', 'Follow laws', 'Litter', 'Be selfish'], ans: 1, exp: 'Good citizens follow laws, respect others, and contribute to community.' },
  { q: 'What is community service?', opts: ['Watching TV', 'Helping community', 'Playing games', 'Sleeping'], ans: 1, exp: 'Community service is work done to help and improve your local community.' },
  { q: 'Why follow rules?', opts: ['They\'re annoying', 'Keep order', 'No reason', 'Force only'], ans: 1, exp: 'Rules maintain order, safety, and fairness for everyone in society.' },
  { q: 'How to build trust?', opts: ['Lie often', 'Be honest', 'Make excuses', 'Gossip'], ans: 1, exp: 'Build trust by being honest, reliable, and keeping your promises.' },
  { q: 'What is teamwork?', opts: ['Working alone', 'Working together', 'Competing', 'Arguing'], ans: 1, exp: 'Teamwork is collaborating with others to achieve a common goal.' }
];

for (let i = 2; i < 100; i++) {
  const data = commData[i % 8];
  questions.push({
    id: commStart + i,
    category: 'Community',
    question: data.q,
    options: data.opts,
    correctAnswer: data.ans,
    explanation: data.exp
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
    question: 'King of the Jungle?',
    options: ['Tiger', 'Elephant', 'Lion', 'Gorilla'],
    correctAnswer: 2,
    explanation: 'Lions are known as King of the Jungle despite living in grasslands!'
  },
  {
    id: triviaStart + 1,
    category: 'Fun Trivia',
    question: 'How many continents?',
    options: ['5', '6', '7', '8'],
    correctAnswer: 2,
    explanation: 'There are 7 continents on Earth.'
  },
  {
    id: triviaStart + 2,
    category: 'Fun Trivia',
    question: 'Fastest land animal?',
    options: ['Lion', 'Cheetah', 'Horse', 'Dog'],
    correctAnswer: 1,
    explanation: 'Cheetahs can run up to 70 mph!'
  }
);

const triviaData = [
  { q: 'Tallest mountain on Earth?', opts: ['K2', 'Mt. Everest', 'Kilimanjaro', 'Fuji'], ans: 1, exp: 'Mount Everest is the tallest at 8,849 meters (29,032 feet).' },
  { q: 'Largest ocean?', opts: ['Atlantic', 'Pacific', 'Indian', 'Arctic'], ans: 1, exp: 'The Pacific Ocean is the largest, covering about 46% of Earth\'s water.' },
  { q: 'How many colors in rainbow?', opts: ['5', '6', '7', '8'], ans: 2, exp: 'Rainbows have 7 colors: Red, Orange, Yellow, Green, Blue, Indigo, Violet.' },
  { q: 'What is the sun?', opts: ['Planet', 'Star', 'Moon', 'Comet'], ans: 1, exp: 'The Sun is a star at the center of our solar system.' },
  { q: 'How many hours in a day?', opts: ['12', '24', '36', '48'], ans: 1, exp: 'There are 24 hours in one complete day (one Earth rotation).' },
  { q: 'What do bees make?', opts: ['Milk', 'Honey', 'Butter', 'Cheese'], ans: 1, exp: 'Bees make honey from flower nectar and store it in honeycombs.' },
  { q: 'Largest land animal?', opts: ['Elephant', 'Giraffe', 'Rhino', 'Hippo'], ans: 0, exp: 'African elephants are the largest land animals, weighing up to 6 tons!' },
  { q: 'What do cows drink?', opts: ['Milk', 'Water', 'Juice', 'Soda'], ans: 1, exp: 'Cows drink water! (They produce milk but drink water like other animals.)' }
];

for (let i = 3; i < 100; i++) {
  const data = triviaData[i % 8];
  questions.push({
    id: triviaStart + i,
    category: 'Fun Trivia',
    question: data.q,
    options: data.opts,
    correctAnswer: data.ans,
    explanation: data.exp
  });
}

// ========================================
// HIDDEN - ULTIMATE CHALLENGE (50 questions)
// Hard questions from ALL categories mixed together!
// ========================================
const hiddenStart = 701;

const ultimateChallengeQuestions = [
  // Hard Philippine Culture
  { q: 'What year was the EDSA Revolution?', opts: ['1986', '1896', '1946', '1965'], ans: 0, exp: 'The People Power Revolution happened on February 22-25, 1986.' },
  { q: 'Who painted "The Blood Compact"?', opts: ['Luna', 'Amorsolo', 'Hidalgo', 'Bencab'], ans: 0, exp: 'Juan Luna painted "The Blood Compact" depicting the sandugo between Datu Sikatuna and Miguel López de Legazpi.' },
  { q: 'What is the oldest city in the Philippines?', opts: ['Manila', 'Cebu City', 'Vigan', 'Iloilo'], ans: 1, exp: 'Cebu City was founded in 1565, making it the oldest Spanish settlement in the Philippines.' },
  { q: 'Who is the first Filipino cardinal?', opts: ['Sin', 'Santos', 'Rosales', 'Tagle'], ans: 1, exp: 'Rufino J. Santos became the first Filipino cardinal in 1960.' },
  { q: 'What does "Lupang Hinirang" mean?', opts: ['Chosen Land', 'Beautiful Land', 'Free Land', 'Sacred Land'], ans: 0, exp: 'Lupang Hinirang translates to "Chosen Land" or "Selected Land".' },
  { q: 'Who designed the Philippine flag?', opts: ['Rizal', 'Aguinaldo', 'Bonifacio', 'Luna'], ans: 1, exp: 'Emilio Aguinaldo designed the Philippine flag in 1898.' },
  { q: 'What is the oldest university in Asia?', opts: ['UP', 'UST', 'Ateneo', 'La Salle'], ans: 1, exp: 'University of Santo Tomas was founded in 1611, making it the oldest existing university in Asia.' },
  { q: 'When did the Philippines gain full independence?', opts: ['June 12, 1898', 'July 4, 1946', 'December 30, 1896', 'February 25, 1986'], ans: 1, exp: 'Full independence from the USA was granted on July 4, 1946.' },
  { q: 'Who wrote "Florante at Laura"?', opts: ['Balagtas', 'Rizal', 'Bonifacio', 'Del Pilar'], ans: 0, exp: 'Francisco Balagtas wrote the epic poem "Florante at Laura" in 1838.' },
  { q: 'What is the national martial art?', opts: ['Karate', 'Arnis', 'Taekwondo', 'Judo'], ans: 1, exp: 'Arnis (also called Kali or Eskrima) is the national martial art and sport of the Philippines.' },
  
  // Hard Environment
  { q: 'How many years for plastic to decompose?', opts: ['100 years', '450 years', '1000 years', '50 years'], ans: 1, exp: 'Plastic bottles take 450-1000 years to fully decompose in landfills.' },
  { q: 'What is the greenhouse effect?', opts: ['Plants growing', 'Trapping heat', 'Making oxygen', 'Cooling Earth'], ans: 1, exp: 'The greenhouse effect is when gases trap heat in the atmosphere, warming the planet.' },
  { q: 'Which gas causes most global warming?', opts: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], ans: 1, exp: 'CO2 from burning fossil fuels is the main greenhouse gas causing global warming.' },
  { q: 'What is biodiversity?', opts: ['One species', 'Variety of life', 'Only plants', 'Only animals'], ans: 1, exp: 'Biodiversity is the variety of all living things including plants, animals, and microorganisms.' },
  { q: 'What is deforestation?', opts: ['Planting trees', 'Cutting forests', 'Saving forests', 'Growing forests'], ans: 1, exp: 'Deforestation is the permanent removal of forests, harming ecosystems and climate.' },
  { q: 'What percentage of Earth is water?', opts: ['50%', '71%', '30%', '90%'], ans: 1, exp: 'About 71% of Earth\'s surface is covered by water, mostly oceans.' },
  { q: 'What is the ozone layer?', opts: ['Protects from UV', 'Makes oxygen', 'Causes rain', 'Heats Earth'], ans: 0, exp: 'The ozone layer shields Earth from harmful ultraviolet radiation from the sun.' },
  { q: 'What is an ecosystem?', opts: ['Just plants', 'Community of living things', 'Only water', 'Just animals'], ans: 1, exp: 'An ecosystem includes all living organisms and their physical environment interacting together.' },
  { q: 'What causes acid rain?', opts: ['Pure water', 'Pollution', 'Ocean water', 'Clean air'], ans: 1, exp: 'Acid rain is caused by air pollution, mainly from burning fossil fuels that release sulfur and nitrogen oxides.' },
  { q: 'What is carbon footprint?', opts: ['Shoe size', 'CO2 emissions', 'Walking distance', 'Foot shape'], ans: 1, exp: 'Carbon footprint measures the total greenhouse gases produced by our activities.' },
  
  // Hard Safety & Disaster
  { q: 'What magnitude earthquake is considered major?', opts: ['3.0-3.9', '5.0-5.9', '7.0-7.9', '9.0-9.9'], ans: 2, exp: 'Earthquakes of magnitude 7.0-7.9 are classified as major and cause serious damage.' },
  { q: 'What is the eye of a typhoon?', opts: ['Calm center', 'Strongest part', 'The wind', 'The rain'], ans: 0, exp: 'The eye is the calm, clear center of a typhoon with light winds.' },
  { q: 'What does CPR stand for?', opts: ['Care Plus Relief', 'Cardiopulmonary Resuscitation', 'Cardiac Patient Recovery', 'Critical Patient Response'], ans: 1, exp: 'CPR is an emergency procedure to manually preserve brain function until medical help arrives.' },
  { q: 'How long can humans survive without water?', opts: ['1 day', '3 days', '7 days', '2 weeks'], ans: 1, exp: 'Humans can typically survive only about 3 days without water, depending on conditions.' },
  { q: 'What is a tsunami?', opts: ['Big wave from earthquake', 'Normal wave', 'River flood', 'Rain storm'], ans: 0, exp: 'A tsunami is a series of large ocean waves caused by underwater earthquakes or volcanic eruptions.' },
  { q: 'What should you do during a fire?', opts: ['Hide', 'Stay low and go', 'Run upstairs', 'Open windows'], ans: 1, exp: 'During a fire, stay low to avoid smoke and quickly evacuate to safety.' },
  { q: 'What is the universal sign for choking?', opts: ['Wave hands', 'Clutch throat', 'Point up', 'Lie down'], ans: 1, exp: 'Clutching the throat with both hands is the universal distress signal for choking.' },
  { q: 'What is hypothermia?', opts: ['Too hot', 'Too cold', 'Fever', 'Dehydration'], ans: 1, exp: 'Hypothermia is when body temperature drops dangerously low due to cold exposure.' },
  { q: 'How often should you replace smoke detector batteries?', opts: ['Every year', 'Every 5 years', 'Never', 'Every month'], ans: 0, exp: 'Smoke detector batteries should be replaced at least once a year.' },
  { q: 'What is a fire extinguisher rated ABC for?', opts: ['One type only', 'All common fires', 'Water only', 'Gas only'], ans: 1, exp: 'ABC fire extinguishers work on common fires: solids (A), liquids (B), and electrical (C).' },
  
  // Hard Science
  { q: 'What is DNA?', opts: ['A protein', 'Genetic code', 'A vitamin', 'A mineral'], ans: 1, exp: 'DNA (Deoxyribonucleic Acid) contains the genetic instructions for all living organisms.' },
  { q: 'What is photosynthesis equation?', opts: ['CO2 + H2O → Sugar + O2', 'O2 → CO2', 'H2O → O2', 'Sugar → CO2'], ans: 0, exp: 'Plants use CO2 and water to make glucose (sugar) and oxygen using sunlight energy.' },
  { q: 'What is the speed of light?', opts: ['100,000 km/s', '300,000 km/s', '500,000 km/s', '1,000,000 km/s'], ans: 1, exp: 'Light travels at approximately 300,000 kilometers per second in a vacuum.' },
  { q: 'What is an atom made of?', opts: ['Protons, neutrons, electrons', 'Only protons', 'Only electrons', 'Molecules'], ans: 0, exp: 'Atoms consist of a nucleus (protons and neutrons) surrounded by electrons.' },
  { q: 'What is evolution?', opts: ['Instant change', 'Change over time', 'No change', 'Magic'], ans: 1, exp: 'Evolution is the process by which species change over generations through natural selection.' },
  { q: 'What is a black hole?', opts: ['Empty space', 'Collapsed star', 'Dark planet', 'Hole in space'], ans: 1, exp: 'A black hole is a collapsed massive star with gravity so strong that not even light can escape.' },
  { q: 'What is Newton\'s First Law?', opts: ['Force = mass × acceleration', 'Object stays at rest or motion', 'Action = reaction', 'Energy is conserved'], ans: 1, exp: 'Newton\'s First Law: An object in motion stays in motion unless acted upon by a force.' },
  { q: 'What is the pH of pure water?', opts: ['0', '7', '14', '1'], ans: 1, exp: 'Pure water has a neutral pH of 7, neither acidic nor basic.' },
  { q: 'What is a cell membrane?', opts: ['Cell brain', 'Cell boundary', 'Cell energy', 'Cell storage'], ans: 1, exp: 'The cell membrane is the outer boundary that controls what enters and exits the cell.' },
  { q: 'What powers the sun?', opts: ['Burning gas', 'Nuclear fusion', 'Electricity', 'Fire'], ans: 1, exp: 'The sun is powered by nuclear fusion, combining hydrogen atoms to create helium and energy.' },
  
  // Hard Technology
  { q: 'What does HTTP stand for?', opts: ['HyperText Transfer Protocol', 'High Technology Program', 'Home Text Process', 'Hyper Transfer Page'], ans: 0, exp: 'HTTP is the protocol used for transferring web pages on the internet.' },
  { q: 'What is binary code?', opts: ['ABC letters', '0s and 1s', 'Decimal numbers', 'Roman numerals'], ans: 1, exp: 'Binary code uses only 0s and 1s to represent all data in computers.' },
  { q: 'What does AI stand for?', opts: ['Automatic Intelligence', 'Artificial Intelligence', 'Advanced Internet', 'Applied Information'], ans: 1, exp: 'AI is Artificial Intelligence - machines that can perform tasks requiring human-like intelligence.' },
  { q: 'What is an algorithm?', opts: ['A number', 'Step-by-step instructions', 'A device', 'A website'], ans: 1, exp: 'An algorithm is a set of step-by-step instructions to solve a problem or complete a task.' },
  { q: 'What is cloud computing?', opts: ['Weather prediction', 'Storing data online', 'Making clouds', 'Air computing'], ans: 1, exp: 'Cloud computing means storing and accessing data and programs over the internet instead of locally.' },
  { q: 'What is encryption?', opts: ['Deleting data', 'Scrambling data', 'Copying data', 'Reading data'], ans: 1, exp: 'Encryption converts information into secret code to prevent unauthorized access.' },
  { q: 'What is a computer bug?', opts: ['An insect', 'A coding error', 'A virus', 'A feature'], ans: 1, exp: 'A bug is an error or flaw in software that causes it to produce incorrect results.' },
  { q: 'What is RAM?', opts: ['Permanent storage', 'Temporary memory', 'Processing power', 'Screen size'], ans: 1, exp: 'RAM (Random Access Memory) is temporary memory that stores data the computer is actively using.' },
  { q: 'What is open source software?', opts: ['Expensive software', 'Free to view/modify', 'Secret code', 'Paid software'], ans: 1, exp: 'Open source software has source code that anyone can view, modify, and distribute freely.' },
  { q: 'What is machine learning?', opts: ['Robots in school', 'Computers learning from data', 'Teaching machines', 'Building computers'], ans: 1, exp: 'Machine learning allows computers to learn and improve from experience without being explicitly programmed.' }
];

for (let i = 0; i < 50; i++) {
  const data = ultimateChallengeQuestions[i];
  questions.push({
    id: hiddenStart + i,
    category: 'Hidden - Ultimate Challenge',
    question: `🔥 ${data.q}`,
    options: data.opts,
    correctAnswer: data.ans,
    explanation: data.exp
  });
}
