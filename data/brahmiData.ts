// Brahmi script data - characters, words, and inscriptions

export interface BrahmiCharacter {
  brahmi: string;
  devanagari: string;
  roman: string;
  name: string;
  type: 'consonant' | 'vowel' | 'number';
}

export interface BrahmiWord {
  brahmi: string;
  devanagari: string;
  roman: string;
  meaning: string;
  english: string;
}

export interface Inscription {
  id: number;
  brahmi: string;
  translation: string;
  description: string;
  period: string;
  location: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  type: 'multiple-choice' | 'character-recognition' | 'true-false';
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  brahmiChar?: string;
}

// Brahmi consonants
export const brahmiConsonants: BrahmiCharacter[] = [
  { brahmi: '𑀓', devanagari: 'क', roman: 'ka', name: 'Ka', type: 'consonant' },
  { brahmi: '𑀔', devanagari: 'ख', roman: 'kha', name: 'Kha', type: 'consonant' },
  { brahmi: '𑀕', devanagari: 'ग', roman: 'ga', name: 'Ga', type: 'consonant' },
  { brahmi: '𑀖', devanagari: 'घ', roman: 'gha', name: 'Gha', type: 'consonant' },
  { brahmi: '𑀗', devanagari: 'ङ', roman: 'ṅa', name: 'Ṇa', type: 'consonant' },
  { brahmi: '𑀘', devanagari: 'च', roman: 'ca', name: 'Ca', type: 'consonant' },
  { brahmi: '𑀙', devanagari: 'छ', roman: 'cha', name: 'Cha', type: 'consonant' },
  { brahmi: '𑀚', devanagari: 'ज', roman: 'ja', name: 'Ja', type: 'consonant' },
  { brahmi: '𑀛', devanagari: 'झ', roman: 'jha', name: 'Jha', type: 'consonant' },
  { brahmi: '𑀜', devanagari: 'ञ', roman: 'ña', name: 'Ña', type: 'consonant' },
  { brahmi: '𑀝', devanagari: 'ट', roman: 'ṭa', name: 'Ṭa', type: 'consonant' },
  { brahmi: '𑀞', devanagari: 'ठ', roman: 'ṭha', name: 'Ṭha', type: 'consonant' },
  { brahmi: '𑀟', devanagari: 'ड', roman: 'ḍa', name: 'Ḍa', type: 'consonant' },
  { brahmi: '𑀠', devanagari: 'ढ', roman: 'ḍha', name: 'Ḍha', type: 'consonant' },
  { brahmi: '𑀡', devanagari: 'ण', roman: 'ṇa', name: 'Ṇa', type: 'consonant' },
  { brahmi: '𑀢', devanagari: 'त', roman: 'ta', name: 'Ta', type: 'consonant' },
  { brahmi: '𑀣', devanagari: 'थ', roman: 'tha', name: 'Tha', type: 'consonant' },
  { brahmi: '𑀤', devanagari: 'द', roman: 'da', name: 'Da', type: 'consonant' },
  { brahmi: '𑀥', devanagari: 'ध', roman: 'dha', name: 'Dha', type: 'consonant' },
  { brahmi: '𑀦', devanagari: 'न', roman: 'na', name: 'Na', type: 'consonant' },
  { brahmi: '𑀧', devanagari: 'प', roman: 'pa', name: 'Pa', type: 'consonant' },
  { brahmi: '𑀨', devanagari: 'फ', roman: 'pha', name: 'Pha', type: 'consonant' },
  { brahmi: '𑀩', devanagari: 'ब', roman: 'ba', name: 'Ba', type: 'consonant' },
  { brahmi: '𑀪', devanagari: 'भ', roman: 'bha', name: 'Bha', type: 'consonant' },
  { brahmi: '𑀫', devanagari: 'म', roman: 'ma', name: 'Ma', type: 'consonant' },
  { brahmi: '𑀬', devanagari: 'य', roman: 'ya', name: 'Ya', type: 'consonant' },
  { brahmi: '𑀭', devanagari: 'र', roman: 'ra', name: 'Ra', type: 'consonant' },
  { brahmi: '𑀮', devanagari: 'ल', roman: 'la', name: 'La', type: 'consonant' },
  { brahmi: '𑀯', devanagari: 'व', roman: 'va', name: 'Va', type: 'consonant' },
  { brahmi: '𑀰', devanagari: 'श', roman: 'śa', name: 'Śa', type: 'consonant' },
  { brahmi: '𑀱', devanagari: 'ष', roman: 'ṣa', name: 'Ṣa', type: 'consonant' },
  { brahmi: '𑀲', devanagari: 'स', roman: 'sa', name: 'Sa', type: 'consonant' },
  { brahmi: '𑀳', devanagari: 'ह', roman: 'ha', name: 'Ha', type: 'consonant' },
];

// Brahmi vowels
export const brahmiVowels: BrahmiCharacter[] = [
  { brahmi: '𑀅', devanagari: 'अ', roman: 'a', name: 'A', type: 'vowel' },
  { brahmi: '𑀆', devanagari: 'आ', roman: 'ā', name: 'Ā', type: 'vowel' },
  { brahmi: '𑀇', devanagari: 'इ', roman: 'i', name: 'I', type: 'vowel' },
  { brahmi: '𑀈', devanagari: 'ई', roman: 'ī', name: 'Ī', type: 'vowel' },
  { brahmi: '𑀉', devanagari: 'उ', roman: 'u', name: 'U', type: 'vowel' },
  { brahmi: '𑀊', devanagari: 'ऊ', roman: 'ū', name: 'Ū', type: 'vowel' },
  { brahmi: '𑀋', devanagari: 'ऋ', roman: 'ṛ', name: 'Ṛ', type: 'vowel' },
  { brahmi: '𑀌', devanagari: 'ऌ', roman: 'ḷ', name: 'Ḷ', type: 'vowel' },
  { brahmi: '𑀍', devanagari: 'ए', roman: 'e', name: 'E', type: 'vowel' },
  { brahmi: '𑀎', devanagari: 'ऐ', roman: 'ai', name: 'Ai', type: 'vowel' },
  { brahmi: '𑀏', devanagari: 'ओ', roman: 'o', name: 'O', type: 'vowel' },
  { brahmi: '𑀐', devanagari: 'औ', roman: 'au', name: 'Au', type: 'vowel' },
];

// Sample words
export const brahmiWords: BrahmiWord[] = [
  { brahmi: '𑀤𑀳𑀫𑁆𑀫', devanagari: 'धर्म', roman: 'dharma', meaning: 'धर्म', english: 'Duty/Righteousness' },
  { brahmi: '𑀓𑀭𑀼𑀡𑀸', devanagari: 'करुणा', roman: 'karuṇā', meaning: 'करुणा', english: 'Compassion' },
  { brahmi: '𑀲𑀢𑁆𑀬', devanagari: 'सत्य', roman: 'satya', meaning: 'सत्य', english: 'Truth' },
  { brahmi: '𑀅𑀳𑀺𑀁𑀲𑀸', devanagari: 'अहिंसा', roman: 'ahiṃsā', meaning: 'अहिंसा', english: 'Non-violence' },
  { brahmi: '𑀧𑀼𑀢𑁆𑀭', devanagari: 'पुत्र', roman: 'putra', meaning: 'पुत्र', english: 'Son' },
  { brahmi: '𑀫𑀸𑀢𑀭𑀺', devanagari: 'मातरि', roman: 'mātari', meaning: 'मातरि', english: 'Mother' },
];

// Sample inscriptions
export const inscriptions: Inscription[] = [
  {
    id: 1,
    brahmi: '𑀤𑁂𑀯𑀸𑀦𑀁𑀧𑀺𑀬',
    translation: 'Devānaṃpiya',
    description: 'देवों का प्रिय - सम्राट अशोक द्वारा उपयोग किया जाने वाला एक सामान्य उपाधि',
    period: 'तीसरी शताब्दी ईसा पूर्व',
    location: 'अशोक के शिलालेख',
  },
  {
    id: 2,
    brahmi: '𑀤𑀳𑀫𑁆𑀫𑀫𑀯𑀸𑀤𑀸𑀬',
    translation: 'Dhammavādāya',
    description: 'धर्म के लिए - नैतिक आचरण को बढ़ावा देना',
    period: 'तीसरी शताब्दी ईसा पूर्व',
    location: 'शिला शिलालेख',
  },
  {
    id: 3,
    brahmi: '𑀲𑀭𑁆𑀯𑁂𑀲𑀁𑀪𑀼𑀢𑁂𑀲𑀼',
    translation: 'Sarveṣāṃ bhūteṣu',
    description: 'सभी प्राणियों के प्रति - सार्वभौमिक करुणा की अभिव्यक्ति',
    period: 'तीसरी शताब्दी ईसा पूर्व',
    location: 'स्तंभ शिलालेख',
  },
];

// Quiz questions
export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'ब्राह्मी लिपि का पहली बार उपयोग कब हुआ था?',
    type: 'multiple-choice',
    options: ['पहली शताब्दी ईस्वी', 'तीसरी शताब्दी ईसा पूर्व', 'पांचवीं शताब्दी ईसा पूर्व', 'पहली शताब्दी ईसा पूर्व'],
    correctAnswer: 1,
    explanation: 'ब्राह्मी लिपि लगभग तीसरी शताब्दी ईसा पूर्व से है, जिसमें सबसे पुराने ज्ञात शिलालेख अशोक के शिलालेख हैं।',
  },
  {
    id: 2,
    question: 'कौन सी आधुनिक लिपि ब्राह्मी से नहीं निकली है?',
    type: 'multiple-choice',
    options: ['देवनागरी', 'तमिल', 'अरबी', 'तेलुगु'],
    correctAnswer: 2,
    explanation: 'अरबी लिपि ब्राह्मी से नहीं निकली है। इसकी अपनी उत्पत्ति नबातियन लिपि में है।',
  },
  {
    id: 3,
    question: '"देवानंपिय" का क्या अर्थ है?',
    type: 'multiple-choice',
    options: ['महान राजा', 'देवों का प्रिय', 'धर्म का रक्षक', 'विजेता'],
    correctAnswer: 1,
    explanation: '"देवानंपिय" का अर्थ है "देवों का प्रिय" और यह सम्राट अशोक द्वारा उपयोग की जाने वाली उपाधि थी।',
  },
  {
    id: 4,
    question: 'ब्राह्मी लिपि बाएं से दाएं लिखी जाती है।',
    type: 'true-false',
    correctAnswer: 0,
    explanation: 'हाँ, ब्राह्मी लिपि बाएं से दाएं लिखी जाती है, कुछ अन्य प्राचीन लिपियों के विपरीत।',
  },
  {
    id: 5,
    question: 'कौन सा अक्षर ब्राह्मी में "ka" का प्रतिनिधित्व करता है?',
    type: 'character-recognition',
    brahmiChar: '𑀓',
    correctAnswer: 0,
    explanation: 'अक्षर 𑀓 ब्राह्मी लिपि में "ka" का प्रतिनिधित्व करता है।',
  },
];

