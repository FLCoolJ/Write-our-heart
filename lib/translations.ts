// A simple i18n implementation example.
// For a real app, you would use a library like 'next-intl' or 'react-i18next'.

interface Translations {
  [key: string]: {
    [key: string]: string
  }
}

const translations: Translations = {
  en: {
    welcome: "Welcome",
    joinWaitingList: "Join Waiting List",
  },
  es: {
    welcome: "Bienvenido",
    joinWaitingList: "Únete a la lista de espera",
  },
}

export function getTranslator(locale = "en") {
  return function t(key: string): string {
    return translations[locale]?.[key] || translations["en"][key]
  }
}
