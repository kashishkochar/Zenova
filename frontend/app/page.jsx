import HomeClient from '../components/HomeClient';

export const metadata = {
  title: 'Expert Maths & Science Tutoring for Classes 1–10 | India & Australia',
  description:
    'Zenova offers personalised, one-on-one Maths & Science tutoring for Classes 1–10. NAPLAN certified tutor Nisha Khurana serves students in India and Australia. Book a free trial today.',
  keywords: [
    'maths tutor India', 'science tutor', 'NAPLAN tutor Australia', 'online tutoring Classes 1-10',
    'CBSE tutoring', 'ICSE tutoring', 'personalized tutoring', 'Nisha Khurana', 'Zenova',
  ],
  openGraph: {
    title: 'Zenova — Expert Maths & Science Tutoring | India & Australia',
    description: 'Personalised, concept-first tutoring by NAPLAN certified tutor Nisha Khurana for Classes 1–10.',
    url: 'https://zenova.academy',
  },
};

export default function HomePage() {
  return <HomeClient />;
}
