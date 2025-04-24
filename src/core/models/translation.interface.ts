import {TranslationValues, Formats} from 'next-intl';

export type ITranslateFunction = (
	key: string,
	values?: TranslationValues,
	formats?: Partial<Formats>
) => string;

export type LanguagesAbbreviations = 'AR' | 'EN';
