export const translations = {
  en: {
    signUp: {
      title: "Join Helper.az",
      subtitle: "Find or offer services in Azerbaijan",
      email: "Email Address",
      password: "Password",
      role: "I want to:",
      findServices: "👥 Find Services",
      offerServices: "⚡ Offer Services",
      hourlyRate: "Set Your Hourly Rate: {rate} AZN/hour",
      perHour: "per hour",
      createAccount: "Create Account",
      alreadyAccount: "Already have an account?",
      signIn: "Sign in here"
    }
  },
  az: {
    signUp: {
      title: "Helper.az-a Qoşulun",
      subtitle: "Azərbaycanda xidmət tapın və ya təklif edin",
      email: "Email Ünvanı",
      password: "Şifrə",
      role: "Mən istəyirəm:",
      findServices: "👥 Xidmət Tapım",
      offerServices: "⚡ Xidmət Təklif Edim",
      hourlyRate: "Saatlıq Qiyməti Təyin Edin: {rate} AZN/saat",
      perHour: "saatlıq",
      createAccount: "Hesab Yarat",
      alreadyAccount: "Artıq hesabınız var?",
      signIn: "Daxil olun"
    }
  },
  ru: {
    signUp: {
      title: "Присоединяйтесь к Helper.az",
      subtitle: "Находите или предлагайте услуги в Азербайджане",
      email: "Адрес электронной почты",
      password: "Пароль",
      role: "Я хочу:",
      findServices: "👥 Найти Услуги",
      offerServices: "⚡ Предложить Услуги",
      hourlyRate: "Установите почасовую ставку: {rate} манат/час",
      perHour: "в час",
      createAccount: "Создать аккаунт",
      alreadyAccount: "Уже есть аккаунт?",
      signIn: "Войдите здесь"
    }
  }
};

export type Language = keyof typeof translations;
export const languages = Object.keys(translations) as Language[];