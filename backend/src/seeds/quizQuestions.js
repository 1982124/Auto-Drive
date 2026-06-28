import mongoose from 'mongoose';
import QuizQuestion from '../models/QuizQuestion.js';

const quizQuestionsData = [
  {
    questionNumber: 1,
    category: 'Priorités de passage',
    difficulty: 'Moyen',
    question: 'Vous approchez de cette intersection. Qui a la priorité ?',
    options: [
      { letter: 'A', text: 'Le véhicule venant de votre droite', isCorrect: true },
      { letter: 'B', text: 'Vous, car vous êtes sur la route principale', isCorrect: false },
      { letter: 'C', text: 'Le piéton qui traverse', isCorrect: false },
      { letter: 'D', text: 'Personne, c\'est un carrefour à sens giratoire', isCorrect: false },
    ],
    correctAnswer: 'A',
    explanation: 'Dans cette situation, vous devez céder le passage au véhicule venant de droite. Absence de signalisation prioritaire (panneau cédez-le-passage ou stop), la règle de priorité à droite s\'applique.',
    imageUrl: 'https://sfile.chatglm.cn/images-ppt/0bff1542359a.png',
  },
  {
    questionNumber: 2,
    category: 'Feux tricolores',
    difficulty: 'Facile',
    question: 'Le feu passe au orange fixe. Que devez-vous faire ?',
    options: [
      { letter: 'A', text: 'Accélérer pour passer avant le rouge', isCorrect: false },
      { letter: 'B', text: 'Freiner et vous arrêter si possible en sécurité', isCorrect: true },
      { letter: 'C', text: 'Continuer à la même vitesse', isCorrect: false },
      { letter: 'D', text: 'Mettre le clignotant et ralentir progressivement', isCorrect: false },
    ],
    correctAnswer: 'B',
    explanation: 'Le feu orange fixe signifie « attention, le feu va passer au rouge ». Vous devez impérativement freiner et vous arrêter si cela est possible sans danger.',
    imageUrl: 'https://sfile.chatglm.cn/images-ppt/c885d71d1d95.jpeg',
  },
  {
    questionNumber: 3,
    category: 'Vitesse',
    difficulty: 'Facile',
    question: 'Quelle est la vitesse maximale autorisée en agglomération par temps de pluie ?',
    options: [
      { letter: 'A', text: '30 km/h', isCorrect: false },
      { letter: 'B', text: '50 km/h', isCorrect: true },
      { letter: 'C', text: '60 km/h', isCorrect: false },
      { letter: 'D', text: '40 km/h', isCorrect: false },
    ],
    correctAnswer: 'B',
    explanation: 'En agglomération, la vitesse est limitée à 50 km/h, y compris par temps de pluie. C\'est une règle fondamentale du code de la route.',
    imageUrl: 'https://sfile.chatglm.cn/images-ppt/3fa5600813a1.jpg',
  },
  {
    questionNumber: 4,
    category: 'Stationnement',
    difficulty: 'Moyen',
    question: 'Parmi ces situations, laquelle constitue un stationnement dangereux ?',
    options: [
      { letter: 'A', text: 'Stationner en créneau sur le côté droit', isCorrect: false },
      { letter: 'B', text: 'Stationner devant un passage piéton', isCorrect: true },
      { letter: 'C', text: 'Stationner en épi dans un parking', isCorrect: false },
      { letter: 'D', text: 'Stationner le long d\'un trottoir en zone résidentielle', isCorrect: false },
    ],
    correctAnswer: 'B',
    explanation: 'Stationner devant un passage piéton est un stationnement très dangereux car vous masquez les piétons aux autres usagers de la route.',
    imageUrl: 'https://sfile.chatglm.cn/images-ppt/30f8f81a119e.jpg',
  },
  {
    questionNumber: 5,
    category: 'Intersections',
    difficulty: 'Facile',
    question: 'Vous arrivez à un STOP. Quel est le bon comportement ?',
    options: [
      { letter: 'A', text: 'Ralentir légèrement sans vous arrêter si la route est dégagée', isCorrect: false },
      { letter: 'B', text: 'Vous arrêter complètement, marquer un temps d\'arrêt, puis vérifier', isCorrect: true },
      { letter: 'C', text: 'Mettre votre clignotant gauche et continuer', isCorrect: false },
      { letter: 'D', text: 'Klaxonner pour avertir les autres usagers', isCorrect: false },
    ],
    correctAnswer: 'B',
    explanation: 'Un panneau STOP impose l\'arrêt complet du véhicule. Vous devez marquer un temps d\'arrêt réel (les roues doivent cesser de tourner), vérifier visuellement avant de vous engager.',
    imageUrl: 'https://sfile.chatglm.cn/images-ppt/5cd0ca32848e.jpg',
  },
  {
    questionNumber: 6,
    category: 'Distance de sécurité',
    difficulty: 'Moyen',
    question: 'Quelle est la distance de sécurité minimale à respecter sur autoroute ?',
    options: [
      { letter: 'A', text: '50 mètres environ', isCorrect: false },
      { letter: 'B', text: 'La distance parcourue en 2 secondes', isCorrect: true },
      { letter: 'C', text: '100 mètres au minimum', isCorrect: false },
      { letter: 'D', text: '2 lignes de la bande d\'arrêt d\'urgence', isCorrect: false },
    ],
    correctAnswer: 'B',
    explanation: 'La règle des 2 secondes est la méthode recommandée pour évaluer la distance de sécurité. À 130 km/h, cela représente environ 72 mètres.',
    imageUrl: 'https://sfile.chatglm.cn/images-ppt/74d4d63bd3ad.png',
  },
  {
    questionNumber: 7,
    category: 'Téléphone au volant',
    difficulty: 'Facile',
    question: 'L\'utilisation du téléphone portable tenu en main en conduisant est :',
    options: [
      { letter: 'A', text: 'Autorisée si vous êtes arrêté au feu rouge', isCorrect: false },
      { letter: 'B', text: 'Interdite en toutes circonstances', isCorrect: true },
      { letter: 'C', text: 'Autorisée pour les appels courts', isCorrect: false },
      { letter: 'D', text: 'Autorisée si vous utilisez un kit mains-libres filaire', isCorrect: false },
    ],
    correctAnswer: 'B',
    explanation: 'Depuis 2018, l\'utilisation du téléphone portable tenu en main est interdite même lorsque le véhicule est à l\'arrêt (feu rouge, embouteillage, stop).',
    imageUrl: 'https://sfile.chatglm.cn/images-ppt/b31bfa7e5163.jpeg',
  },
  {
    questionNumber: 8,
    category: 'Alcoolémie',
    difficulty: 'Moyen',
    question: 'Le taux d\'alcoolémie maximal autorisé pour un jeune conducteur est de :',
    options: [
      { letter: 'A', text: '0,2 g/l de sang', isCorrect: true },
      { letter: 'B', text: '0,5 g/l de sang', isCorrect: false },
      { letter: 'C', text: '0,0 g/l de sang (tolérance zéro)', isCorrect: false },
      { letter: 'D', text: '0,8 g/l de sang', isCorrect: false },
    ],
    correctAnswer: 'A',
    explanation: 'Pour les jeunes conducteurs en permis probatoire, le taux d\'alcoolémie maximal est de 0,2 g/l dans le sang (soit 0,10 mg/l d\'air expiré).',
    imageUrl: 'https://sfile.chatglm.cn/images-ppt/e4a805f3cd96.jpeg',
  },
  {
    questionNumber: 9,
    category: 'Ceinture de sécurité',
    difficulty: 'Facile',
    question: 'À partir de quel âge un enfant peut-il être attaché avec la ceinture de sécurité adulte ?',
    options: [
      { letter: 'A', text: 'À partir de 8 ans', isCorrect: false },
      { letter: 'B', text: 'À partir de 10 ans', isCorrect: false },
      { letter: 'C', text: 'Dès qu\'il mesure plus de 1,35 m', isCorrect: true },
      { letter: 'D', text: 'À partir de 6 ans', isCorrect: false },
    ],
    correctAnswer: 'C',
    explanation: 'Un enfant peut être attaché avec la ceinture de sécurité adulte dès qu\'il mesure plus de 1,35 m, indépendamment de son âge.',
    imageUrl: 'https://sfile.chatglm.cn/images-ppt/e34b8e63b845.png',
  },
  {
    questionNumber: 10,
    category: 'Dépassement',
    difficulty: 'Moyen',
    question: 'Avant de dépasser un véhicule, que devez-vous vérifier en priorité ?',
    options: [
      { letter: 'A', text: 'Vérifier votre rétroviseur gauche', isCorrect: false },
      { letter: 'B', text: 'Vérifier que la route est libre devant et que vous pouvez revenir à droite', isCorrect: true },
      { letter: 'C', text: 'Accélérer suffisamment pour dépasser rapidement', isCorrect: false },
      { letter: 'D', text: 'Mettre vos feux de détresse', isCorrect: false },
    ],
    correctAnswer: 'B',
    explanation: 'Avant de dépasser, vous devez vérifier que la visibilité est suffisante devant vous et que vous avez assez de place pour revenir à droite sans gêner le véhicule doublé.',
    imageUrl: null,
  },
];

const seedQuizQuestions = async () => {
  try {
    const existingCount = await QuizQuestion.countDocuments();
    if (existingCount > 0) {
      console.log(`✅ Quiz questions already seeded (${existingCount} questions)`);
      return;
    }

    await QuizQuestion.insertMany(quizQuestionsData);
    console.log('✅ Quiz questions seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding quiz questions:', error);
  }
};

export default seedQuizQuestions;
