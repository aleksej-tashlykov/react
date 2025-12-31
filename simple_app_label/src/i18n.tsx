import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
	ru: {
		translation: {
			appTitle: 'Моё приложение',
			textAreaPlaceholder: 'Введите текст здесь...',
			buttonText: 'Нажми меня',
			hint: 'Это демонстрация перевода интерфейса',
		},
	},
	en: {
		translation: {
			appTitle: 'My Application',
			textAreaPlaceholder: 'Enter text here...',
			buttonText: 'Click me',
			hint: 'This is a UI translation demo',
		},
	},
};

i18n.use(initReactI18next).init({
	resources,
	lng: 'ru',
	fallbackLng: 'ru',
	interpolation: {
		escapeValue: false,
	},
});
export { i18n };
