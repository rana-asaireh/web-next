import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {Locale, locales} from '@/i18n/i18n-config';
import {ILanguage} from '@settings/_lib/models/language';
import {
	ISystemLanguage,
	ISystemLanguageCardItem,
	ISystemLanguageFormValues
} from '@system-admin/_lib/models/system-language.interface';

export const canManageSystemLanguage = (language: Pick<ISystemLanguage, 'abbreviation' | 'is_default'>): boolean => {
	const normalizedAbbreviation = language.abbreviation?.toLowerCase();

	return !(
		Boolean(normalizedAbbreviation && locales.includes(normalizedAbbreviation as Locale)) || language.is_default
	);
};

export const getSystemLanguageCardItem = (language: ISystemLanguage): ISystemLanguageCardItem & {type: string} => {
	const canManage = canManageSystemLanguage(language);

	return {
		...language,
		type: 'language',
		canEdit: !language.deleted,
		canDeleted: canManage && !language.deleted,
		canRestore: canManage && language.deleted
	};
};

/**
 * Title Builder
 */
export const getSystemLanguageTitle = ({
	language,
	t
}: {
	language: Pick<ISystemLanguage, 'name' | 'native_name' | 'is_default'>;
	t: ITranslateFunction;
}): string => {
	const title = [language.name, language.native_name].filter(Boolean).join(' - ');

	return language.is_default ? `${title} (${t('default')})` : title;
};

/**
 * Default Form Values
 */
export const getSystemLanguageDefaultValues = (language?: ISystemLanguage | null): ISystemLanguageFormValues => {
	const {name, native_name, abbreviation, right_to_left, is_default} = language || {};

	return {
		name: name || '',
		native_name: native_name || '',
		abbreviation: abbreviation || '',
		right_to_left: String(Boolean(right_to_left)),
		is_default: is_default ? ['is_default'] : []
	};
};

/**
 * Form Schema
 */
export const getSystemLanguageFormSchema = ({t, isEdit}: {t: ITranslateFunction; isEdit: boolean}): InputSchema[] => {
	return [
		{
			name: 'name',
			label: t('language_name'),
			placeholder: t('enter'),
			inputType: INPUT_TYPE.TEXT,
			validations: [{rule: 'required'}]
		},
		{
			name: 'native_name',
			label: t('language_native_name'),
			placeholder: t('enter'),
			inputType: INPUT_TYPE.TEXT,
			validations: [{rule: 'required'}]
		},
		{
			name: 'abbreviation',
			label: t('language_abbreviation'),
			placeholder: t('enter'),
			inputType: INPUT_TYPE.TEXT,
			disabled: isEdit,
			validations: [{rule: 'required'}]
		},
		{
			name: 'right_to_left',
			label: t('language_direction'),
			inputType: INPUT_TYPE.RADIO,
			direction: 'row',
			validations: [{rule: 'required'}],
			options: [
				{id: 'false', value: 'false', label: t('ltr')},
				{id: 'true', value: 'true', label: t('rtl')}
			],
			size: 'md'
		},
		{
			name: 'is_default',
			inputType: INPUT_TYPE.CHECKBOX,
			options: [{id: 'is_default', value: 'is_default', label: t('is_default_language')}],
			size: 'sm',
			radius: 'md'
		}
	];
};

/**
 * Normalize Payload (API)
 */
export const normalizeSystemLanguagePayload = ({
	values,
	isEdit
}: {
	values: ISystemLanguageFormValues;
	isEdit: boolean;
}): Pick<ILanguage, 'name' | 'native_name' | 'abbreviation' | 'right_to_left' | 'is_default'> => {
	const abbreviation = values.abbreviation.trim();

	return {
		name: values.name.trim(),
		native_name: values.native_name.trim(),
		abbreviation: isEdit ? abbreviation : abbreviation.toLowerCase(),
		right_to_left: values.right_to_left === 'true',
		is_default: values.is_default?.includes('is_default') || false
	};
};
