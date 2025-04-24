import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {IJbTableHead} from '@/core/ui/components/jb-table/models/jb-table.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {
	IconAdjustmentsHorizontal,
	IconChevronDown,
	IconPlus,
	IconRefresh
} from '@tabler/icons-react';
import {IJbPrimaryFiltersSchema} from '@/core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import JbDropdownByApi from '@/core/ui/components/jb-dropdown-by-api/jb-dropdown-by-api';
import {DICTIONARY_LINKS} from '@settings/_lib/constants/api';

export const getAddNewDictionaryButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbButton => {
	return {
		label: t('add_new_button'),
		fullWidth: false,
		leftSection: <IconPlus size={20} stroke={2} />
	};
};
export const getSyncDictionaryButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbButton => {
	return {
		label: t('sync_button'),
		fullWidth: true,

		leftSection: <IconRefresh size={20} stroke={2} />
	};
};
export const getDictionaryFilterButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbButton => {
	return {
		label: t('filter'),
		fullWidth: true,
		variant: 'linkOutline',
		leftSection: <IconAdjustmentsHorizontal size={20} />,
		rightSection: <IconChevronDown size={20} />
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
		name: 'category',
		label: t('category'),
		placeholder: t('select'),
		validations: [{rule: 'required'}],
		isDebounced: true,
		component: JbDropdownByApi,
		options: [],
		fetchByApi: DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES,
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
		inputType: INPUT_TYPE.TEXT,
		name: 'translations.AR.value',
		valuePath: 'translations.AR.value',
		label: t('name_ar'),
		placeholder: t('name_ar_placeholder'),
		validations: [{rule: 'required'}]
	},
	{
		inputType: INPUT_TYPE.TEXT,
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
}): IJbPrimaryFiltersSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			name: 'category',
			accordianLabel: 'category',
			placeholder: t('select'),
			isDebounced: true,
			component: JbDropdownByApi,
			fetchByApi: DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES
		}
	];
};

export const getDictionaryTableHeadSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbTableHead => [
	{key: 'category', value: t('category')},
	{key: 'key', value: t('key')},
	{key: 'arabic', value: t('arabic')},
	{key: 'english', value: t('english')},
	{key: 'action', value: t('action')}
];
