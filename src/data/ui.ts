import type { Lang } from '../types'

const strings = {
  uz: {
    home: 'Bosh sahifa',
    siteName: 'CS Akademiya',
    tagline: "Kompyuter fanlarini noldan chuqur o'rganing — o'zbek va ingliz tilida, hammasi bitta joyda.",
    continueTitle: 'Davom eting',
    continueBtn: 'Davom etish',
    modulesHeading: 'Modullar',
    lessonsWord: 'dars',
    lessonsInModule: 'Darslar',
    prev: 'Oldingi',
    next: 'Keyingi',
    markComplete: 'Dars sifatida belgilash',
    completed: 'Bajarildi',
    undo: 'Bekor qilish',
    keyTermsHeading: 'Asosiy atamalar',
    exercisesHeading: 'Amaliy mashqlar',
    quizHeading: 'Bilimni tekshirish',
    checkAnswers: 'Javoblarni tekshirish',
    quizPass: "Ajoyib! Siz barcha savollarga to'g'ri javob berdingiz.",
    quizFail: "Ba'zi javoblar noto'g'ri. Tushuntirishni o'qib, qayta urinib ko'ring.",
    progressLabel: 'Umumiy progress',
    backToModule: 'Modulga qaytish',
    notFound: 'Sahifa topilmadi.',
    goHome: 'Bosh sahifaga qaytish',
    lessonOf: 'dan',
    loading: 'Yuklanmoqda...',
    footerNote: "React + JSON kontent, to'liq offlayn ishlaydi",
  },
  en: {
    home: 'Home',
    siteName: 'CS Academy',
    tagline: 'Learn computer science deeply from zero — in Uzbek and English, all in one place.',
    continueTitle: 'Continue learning',
    continueBtn: 'Continue',
    modulesHeading: 'Modules',
    lessonsWord: 'lessons',
    lessonsInModule: 'Lessons',
    prev: 'Previous',
    next: 'Next',
    markComplete: 'Mark lesson as complete',
    completed: 'Completed',
    undo: 'Undo',
    keyTermsHeading: 'Key Terms',
    exercisesHeading: 'Practice Exercises',
    quizHeading: 'Check your knowledge',
    checkAnswers: 'Check answers',
    quizPass: 'Great! All your answers are correct.',
    quizFail: 'Some answers are incorrect. Read the explanation and try again.',
    progressLabel: 'Overall progress',
    backToModule: 'Back to module',
    notFound: 'Page not found.',
    goHome: 'Back to home',
    lessonOf: 'of',
    loading: 'Loading...',
    footerNote: 'React + JSON content, runs fully offline',
  },
} as const

export const UI = strings

export type UIKey = keyof typeof strings.uz

export function t(lang: Lang, key: UIKey): string {
  return strings[lang]?.[key] ?? strings.uz[key] ?? key
}
