import {IconPlus, IconFileExcel} from '@tabler/icons-react';
import {
	ITranslateFunction,
	LANGUAGES_ABBREVIATION
} from '@bloovo/web-core/models';
import {IKbButton, IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {JOB_TEMPLATES_LINKS, LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IKbOptionsCallBackParams, LOOKUP_TYPES} from '@bloovo/web-core/inputs';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {
	IVisaManagementItemGetModel,
	IVisaDetailItem,
	IVisaDetails
} from '../models/visa-management.interface';
import {LookupsType} from '../models/lookups.type';
import {getLookupOptions} from './lookups';
import {IBaseLookup} from '../models/lookups.interface';

export const getAddNewVisaButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('create_new_visa_button'),
		fullWidth: true,
		leftSection: <IconPlus size={20} stroke={2} />,
		size: 'lg'
	};
};

export const getExportToExcelButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('export_to_excel'),
		variant: 'light',
		fullWidth: true,
		size: 'lg',
		leftSection: <IconFileExcel size={20} stroke={2} />
	};
};

export const getVisaManagementFormSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: LANGUAGES_ABBREVIATION;
}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.TEXT,
		name: 'visa_number',
		label: t('visa_number'),
		placeholder: t('visa_number'),
		validations: [
			{rule: 'required'},
			{rule: 'max', value: 20, message: t('visa_number_max_length')}
		],
		columnsSpan: {base: 12, sm: 6, md: 12, lg: 6}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'visa_job',
		label: t('visa_job'),
		placeholder: t('visa_job'),
		validations: [{rule: 'required'}],
		searchable: true,
		columnsSpan: {base: 12, sm: 6, md: 12, lg: 6},
		SWRConfig,
		dropdownConfig: {
			api: JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST
		},
		options: ({data}): IKbOption[] =>
			(data as IBaseLookup[]).map((item) => ({
				id: item._id,
				value: item._id,
				label: getFieldTranslation({
					field: item,
					locale,
					translationKey: 'job_title'
				})
			}))
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'allowed_nationality',
		label: t('allowed_nationalities'),
		placeholder: t('allowed_nationalities'),
		validations: [{rule: 'required', message: t('is_required')}],
		multiselect: true,
		searchable: true,
		columnsSpan: {base: 12, sm: 6, md: 12, lg: 6},
		SWRConfig,
		dropdownConfig: {
			api: LOOKUP_LINKS.COUNTRIES({
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType
			})
		},
		options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
			return getLookupOptions({
				data,
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				locale: locale
			});
		}
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'visa_issue_date',
		label: t('issue_date'),
		validations: [{rule: 'required', message: t('is_required')}],
		columnsSpan: {base: 12, sm: 6, md: 12, lg: 6},
		maxDate: new Date()
	},
	{
		inputType: INPUT_TYPE.DATE_PICKER,
		name: 'visa_end_date',
		label: t('end_date'),
		validations: [
			{rule: 'required', message: t('is_required')},
			{
				rule: 'dateLaterThan',
				matchField: 'visa_issue_date',
				isWithValue: true,
				message: t('field_should_be_later_than_matched_field', {
					field: ''
				})
			}
		],
		columnsSpan: {base: 12, sm: 6, md: 12, lg: 6}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'allowed_country',
		label: t('country'),
		placeholder: t('country'),
		validations: [{rule: 'required', message: t('is_required')}],
		searchable: true,
		columnsSpan: {base: 12, sm: 6, md: 12, lg: 6},
		SWRConfig,
		dropdownConfig: {
			api: LOOKUP_LINKS.COUNTRIES({
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType
			})
		},
		options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
			return getLookupOptions({
				data,
				lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
				locale: locale
			});
		}
	},
	{
		inputType: INPUT_TYPE.RADIO,
		name: 'visa_status',
		label: t('visa_status'),
		validations: [{rule: 'required', message: t('is_required')}],
		options: [
			{id: 'true', value: 'true', label: t('visa_status_used')},
			{id: 'false', value: 'false', label: t('visa_status_unused')}
		],
		columnsSpan: 12,
		direction: 'row'
	},
	{
		inputType: INPUT_TYPE.TEXT_AREA,
		name: 'notes',
		label: t('notes'),
		columnsSpan: 12,
		direction: 'column',
		resize: 'vertical'
	}
];

export const getVisaBasicInfoSchema = ({
	t,
	visaItem,
	locale
}: {
	t: ITranslateFunction;
	visaItem: IVisaManagementItemGetModel;
	locale: LANGUAGES_ABBREVIATION;
}): IVisaDetailItem[] => [
	{
		label: t('visa_number'),
		value: String(visaItem.visa_number)
	},
	{
		label: t('issue_date'),
		value: visaItem.visa_issue_date
			? formatDate({
				dateString: visaItem.visa_issue_date,
				locale
			})
			: '-'
	},
	{
		label: t('end_date'),
		value: visaItem.visa_end_date
			? formatDate({
				dateString: visaItem.visa_end_date,
				locale
			})
			: '-'
	}
];

export const getVisaDetailsSchema = ({
	t,
	visaItem,
	locale
}: {
	t: ITranslateFunction;
	visaItem: IVisaManagementItemGetModel;
	locale: string;
}): IVisaDetails => {
	const {
		allowed_nationality,
		deleted,
		visa_end_date,
		visa_issue_date,
		visa_job,
		visa_number,
		visa_status
	} = visaItem;

	const visaDetailsFirstSection = [
		{
			label: t('visa_number'),
			value: `${visa_number}${deleted ? ` (${t('deleted')})` : ''}`
		},
		{
			label: t('visa_job'),
			value: getFieldTranslation({
				field: visa_job,
				locale,
				translationKey: 'job_title'
			})
		},
		{
			label: t('allowed_nationalities'),
			value:
				allowed_nationality && allowed_nationality.length > 0
					? allowed_nationality
						.map((nat) =>
							getFieldTranslation({
								field: nat,
								locale,
								translationKey: 'job_post'
							})
						)
						.join(', ')
					: '-'
		}
	];
	const visaDetailsSecondSection = [
		{
			label: t('issue_date'),
			value: visa_issue_date
				? formatDate({
					dateString: visa_issue_date,
					locale
				})
				: '-'
		},
		{
			label: t('end_date'),
			value: visa_end_date
				? formatDate({
					dateString: visa_end_date,
					locale
				})
				: '-'
		},
		{
			label: t('visa_status'),
			value: visa_status ? t('visa_status_used') : t('visa_status_unused')
		},
		{
			label: t('notes'),
			value: visaItem.notes ?? '-'
		}
	];

	return {
		visaDetailsFirstSection,
		visaDetailsSecondSection
	};
};
