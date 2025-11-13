import {IconPlus, IconRefresh} from '@tabler/icons-react';
import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton, InputSchema, IKbTableHead} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';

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
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		name: 'category',
		label: t('category'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		isDebounced: true,
		dropdownConfig: {
			api: DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES,
			searchTermKey: 'name'
		},
		options: ({data}) => {
			return (data as ICategory[]).map((item) => ({
				id: item._id,
				value: item._id,
				label: getFieldTranslation({field: item, locale: 'EN'})
			}));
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
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'category',
			placeholder: t('select'),
			isDebounced: true,
			multiselect: true,
			filterConfig: {
				accordianLabel: 'category'
			},
			dropdownConfig: {
				api: DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES
			},
			options: ({data}) => {
				return (data as ICategory[]).map((item) => ({
					id: item._id,
					value: item._id,
					label: getFieldTranslation({field: item, locale})
				}));
			}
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
	{key: 'action', value: t('action')}
];
