import {IconPlus, IconRefresh} from '@tabler/icons-react';
import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	IKbButton,
	InputSchema,
	KbDropdownByApi,
	IKbPrimaryFiltersSchema,
	IKbTableHead
} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getAddNewDictionaryButtonSchema = ({
	t,
	fullWidth = false
}: {
	t: ITranslateFunction;
	fullWidth?: boolean;
}): IKbButton => {
	return {
		label: t('add_new_button'),
		fullWidth,
		leftSection: <IconPlus size={20} stroke={2} />,
		size: 'lg'
	};
};
export const getSyncDictionaryButtonSchema = ({
	t,
	fullWidth = false
}: {
	t: ITranslateFunction;
	fullWidth?: boolean;
}): IKbButton => {
	return {
		label: t('sync_button'),
		fullWidth,
		size: 'lg',
		leftSection: <IconRefresh size={20} stroke={2} />
	};
};
export const getDictionaryFormSchema = ({
	t,
	isEditMode = false
}: {
	t: ITranslateFunction;
	isEditMode?: boolean;
}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.SELECT,
		SWRConfig,
		name: 'category',
		label: t('category'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		isDebounced: true,
		component: KbDropdownByApi,
		options: [],
		fetchByApi: {
			api: DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES
		},
		disabled: isEditMode
	},
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'key',
		label: t('key'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}],
		disabled: isEditMode
	},
	{
		inputType: INPUT_TYPE.TEXT_AREA,
		name: 'translations.AR.value',
		valuePath: 'translations.AR.value',
		label: t('name_ar'),
		placeholder: t('name_ar_placeholder'),
		validations: [{rule: 'required'}]
	},
	{
		inputType: INPUT_TYPE.TEXT_AREA,
		name: 'translations.EN.value',
		valuePath: 'translations.EN.value',
		label: t('name_en'),
		placeholder: t('name_en_placeholder'),
		validations: [{rule: 'required'}]
	}
];
export const getDictionaryFilterFormSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbPrimaryFiltersSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			SWRConfig,
			name: 'category',
			accordianLabel: 'category',
			placeholder: t('select'),
			isDebounced: true,
			component: KbDropdownByApi,
			fetchByApi: {
				api: DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES
			},
			multiselect: true
		}
	];
};

export const getDictionaryTableHeadSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbTableHead => [
	{key: 'category', value: t('category')},
	{key: 'key', value: t('key')},
	{key: 'arabic', value: t('arabic')},
	{key: 'english', value: t('english')},
	{key: 'action', value: t('action'), width: '100px'}
];
