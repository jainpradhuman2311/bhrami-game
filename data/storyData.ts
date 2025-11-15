// Interactive character-based story game data

export interface StoryScene {
  id: number;
  title: string;
  background: string;
  characters: Character[];
  dialogue: Dialogue[];
  actions?: StoryAction[];
  brahmiChar?: string;
  isEnd?: boolean;
}

export interface Character {
  id: string;
  name: string;
  position: 'left' | 'right' | 'center';
  emotion: 'happy' | 'excited' | 'thinking' | 'surprised' | 'neutral';
  avatar: string;
}

export interface Dialogue {
  characterId: string;
  text: string;
  emotion?: 'happy' | 'excited' | 'thinking' | 'surprised' | 'neutral';
}

export interface StoryAction {
  id: number;
  type: 'explore' | 'interact' | 'learn' | 'build';
  text: string;
  nextScene: number;
  brahmiChar?: string;
  feedback?: string;
}

export interface ChapterQuiz {
  chapterId: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  brahmiChar?: string;
}

export const storyScenes: StoryScene[] = [
  {
    id: 1,
    title: 'खोज की शुरुआत',
    background: 'archaeological-site',
    characters: [
      {
        id: 'archaeologist',
        name: 'डॉ. प्रिया',
        position: 'left',
        emotion: 'excited',
        avatar: '👩‍🔬',
      },
      {
        id: 'assistant',
        name: 'राहुल',
        position: 'right',
        emotion: 'happy',
        avatar: '👨‍💼',
      },
    ],
    dialogue: [
      {
        characterId: 'archaeologist',
        text: 'राहुल, देखो! मुझे यहाँ एक बहुत पुराना पत्थर मिला है!',
        emotion: 'excited',
      },
      {
        characterId: 'assistant',
        text: 'वाह! इसमें कुछ अजीब अक्षर खुदे हुए हैं। ये क्या हैं?',
        emotion: 'surprised',
      },
      {
        characterId: 'archaeologist',
        text: 'ये ब्राह्मी लिपि के अक्षर लगते हैं - भारत की सबसे पुरानी लेखन प्रणाली!',
        emotion: 'thinking',
      },
    ],
    actions: [
      {
        id: 1,
        type: 'explore',
        text: 'पत्थर को करीब से देखें',
        nextScene: 2,
        brahmiChar: '𑀅',
        feedback: 'आपने पहला ब्राह्मी अक्षर देखा: अ (a)',
      },
    ],
  },
  {
    id: 2,
    title: 'पहला अक्षर',
    background: 'research-lab',
    characters: [
      {
        id: 'archaeologist',
        name: 'डॉ. प्रिया',
        position: 'left',
        emotion: 'thinking',
        avatar: '👩‍🔬',
      },
      {
        id: 'professor',
        name: 'प्रो. शर्मा',
        position: 'right',
        emotion: 'happy',
        avatar: '👨‍🏫',
      },
    ],
    dialogue: [
      {
        characterId: 'professor',
        text: 'बहुत बढ़िया खोज, डॉ. प्रिया! यह अक्षर "अ" (a) है।',
        emotion: 'happy',
      },
      {
        characterId: 'archaeologist',
        text: 'क्या आप मुझे और अक्षर सिखा सकते हैं?',
        emotion: 'excited',
      },
      {
        characterId: 'professor',
        text: 'बिल्कुल! देखिए, यह "क" (ka) है:',
        emotion: 'happy',
      },
    ],
    brahmiChar: '𑀓',
    actions: [
      {
        id: 1,
        type: 'learn',
        text: 'अक्षर "क" सीखें',
        nextScene: 3,
        brahmiChar: '𑀓',
        feedback: 'शानदार! आपने "क" सीख लिया!',
      },
    ],
  },
  {
    id: 3,
    title: 'अशोक का शिलालेख',
    background: 'ancient-temple',
    characters: [
      {
        id: 'archaeologist',
        name: 'डॉ. प्रिया',
        position: 'left',
        emotion: 'surprised',
        avatar: '👩‍🔬',
      },
      {
        id: 'guide',
        name: 'राजू गाइड',
        position: 'right',
        emotion: 'happy',
        avatar: '👨',
      },
    ],
    dialogue: [
      {
        characterId: 'guide',
        text: 'मैडम, यह सम्राट अशोक का शिलालेख है! 2300 साल पुराना!',
        emotion: 'excited',
      },
      {
        characterId: 'archaeologist',
        text: 'अद्भुत! क्या आप मुझे इसका अर्थ बता सकते हैं?',
        emotion: 'excited',
      },
      {
        characterId: 'guide',
        text: 'यहाँ लिखा है: "देवानंपिय" - देवों का प्रिय। यह अशोक की उपाधि थी।',
        emotion: 'happy',
      },
    ],
    brahmiChar: '𑀤𑁂𑀯𑀸𑀦𑀁𑀧𑀺𑀬',
    actions: [
      {
        id: 1,
        type: 'interact',
        text: 'शिलालेख को पढ़ने का प्रयास करें',
        nextScene: 4,
        feedback: 'आपने "देवानंपिय" पढ़ लिया!',
      },
    ],
  },
  {
    id: 4,
    title: 'लिपि का विकास',
    background: 'museum',
    characters: [
      {
        id: 'archaeologist',
        name: 'डॉ. प्रिया',
        position: 'left',
        emotion: 'thinking',
        avatar: '👩‍🔬',
      },
      {
        id: 'curator',
        name: 'क्यूरेटर',
        position: 'right',
        emotion: 'happy',
        avatar: '👩',
      },
    ],
    dialogue: [
      {
        characterId: 'curator',
        text: 'देखिए, यहाँ ब्राह्मी लिपि का विकास दिखाया गया है!',
        emotion: 'excited',
      },
      {
        characterId: 'archaeologist',
        text: 'वाह! ब्राह्मी से कितनी लिपियाँ निकली हैं!',
        emotion: 'surprised',
      },
      {
        characterId: 'curator',
        text: 'हाँ! देवनागरी, तमिल, तेलुगु, बंगाली - सभी ब्राह्मी से आई हैं!',
        emotion: 'happy',
      },
    ],
    actions: [
      {
        id: 1,
        type: 'explore',
        text: 'विकास की प्रदर्शनी देखें',
        nextScene: 5,
        feedback: 'आपने लिपि के विकास को समझ लिया!',
      },
    ],
  },
  {
    id: 5,
    title: 'शब्द निर्माण',
    background: 'classroom',
    characters: [
      {
        id: 'archaeologist',
        name: 'डॉ. प्रिया',
        position: 'left',
        emotion: 'thinking',
        avatar: '👩‍🔬',
      },
      {
        id: 'professor',
        name: 'प्रो. शर्मा',
        position: 'right',
        emotion: 'happy',
        avatar: '👨‍🏫',
      },
    ],
    dialogue: [
      {
        characterId: 'professor',
        text: 'अब आप शब्द बनाना सीखेंगे! "धर्म" शब्द बनाएं।',
        emotion: 'happy',
      },
      {
        characterId: 'archaeologist',
        text: 'मुझे कौन से अक्षर चाहिए?',
        emotion: 'thinking',
      },
      {
        characterId: 'professor',
        text: 'आपको चाहिए: 𑀤 (da), 𑀳 (ha), 𑀫 (ma)',
        emotion: 'excited',
      },
    ],
    brahmiChar: '𑀤𑀳𑀫𑁆𑀫',
    actions: [
      {
        id: 1,
        type: 'build',
        text: 'शब्द "धर्म" बनाएं',
        nextScene: 6,
        brahmiChar: '𑀤𑀳𑀫𑁆𑀫',
        feedback: 'बहुत बढ़िया! आपने "धर्म" बना दिया!',
      },
    ],
  },
  {
    id: 6,
    title: 'सफलता की यात्रा',
    background: 'celebration',
    characters: [
      {
        id: 'archaeologist',
        name: 'डॉ. प्रिया',
        position: 'center',
        emotion: 'happy',
        avatar: '👩‍🔬',
      },
      {
        id: 'professor',
        name: 'प्रो. शर्मा',
        position: 'left',
        emotion: 'happy',
        avatar: '👨‍🏫',
      },
      {
        id: 'assistant',
        name: 'राहुल',
        position: 'right',
        emotion: 'excited',
        avatar: '👨‍💼',
      },
    ],
    dialogue: [
      {
        characterId: 'professor',
        text: 'बधाई हो, डॉ. प्रिया! आपने ब्राह्मी लिपि में महारत हासिल कर ली है!',
        emotion: 'happy',
      },
      {
        characterId: 'archaeologist',
        text: 'यह एक अद्भुत यात्रा थी! मैंने बहुत कुछ सीखा।',
        emotion: 'excited',
      },
      {
        characterId: 'assistant',
        text: 'हम सभी को इस महान विरासत को संरक्षित करना चाहिए!',
        emotion: 'happy',
      },
    ],
    isEnd: true,
  },
];

// Quiz questions for each chapter
export const chapterQuizzes: ChapterQuiz[] = [
  {
    chapterId: 1,
    question: 'ब्राह्मी लिपि क्या है?',
    options: [
      'भारत की सबसे पुरानी लेखन प्रणाली',
      'एक आधुनिक लिपि',
      'एक कंप्यूटर फॉन्ट',
      'एक कला शैली',
    ],
    correctAnswer: 0,
    explanation: 'सही! ब्राह्मी लिपि भारत की सबसे पुरानी लेखन प्रणालियों में से एक है, जो लगभग 2300 साल पुरानी है।',
  },
  {
    chapterId: 2,
    question: 'ब्राह्मी में "क" (ka) का अक्षर क्या है?',
    options: ['𑀅', '𑀓', '𑀕', '𑀘'],
    correctAnswer: 1,
    brahmiChar: '𑀓',
    explanation: 'बिल्कुल सही! अक्षर 𑀓 ब्राह्मी में "क" (ka) का प्रतिनिधित्व करता है।',
  },
  {
    chapterId: 3,
    question: '"देवानंपिय" का क्या अर्थ है?',
    options: ['महान राजा', 'देवों का प्रिय', 'विजेता', 'धर्म का रक्षक'],
    correctAnswer: 1,
    brahmiChar: '𑀤𑁂𑀯𑀸𑀦𑀁𑀧𑀺𑀬',
    explanation: 'सही! "देवानंपिय" का अर्थ है "देवों का प्रिय" और यह सम्राट अशोक की उपाधि थी।',
  },
  {
    chapterId: 4,
    question: 'कौन सी लिपि ब्राह्मी से निकली है?',
    options: ['अरबी', 'चीनी', 'देवनागरी', 'कोई नहीं'],
    correctAnswer: 2,
    explanation: 'सही! देवनागरी सहित कई आधुनिक भारतीय लिपियाँ ब्राह्मी से निकली हैं।',
  },
  {
    chapterId: 5,
    question: 'ब्राह्मी में "धर्म" कैसे लिखा जाता है?',
    options: ['𑀤𑀳𑀫𑁆𑀫', '𑀤𑀫𑀳', '𑀳𑀤𑀫', '𑀫𑀤𑀳'],
    correctAnswer: 0,
    brahmiChar: '𑀤𑀳𑀫𑁆𑀫',
    explanation: 'बिल्कुल सही! "धर्म" ब्राह्मी में 𑀤𑀳𑀫𑁆𑀫 लिखा जाता है।',
  },
];
