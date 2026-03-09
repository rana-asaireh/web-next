import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {IKbOptionsCallBackParams, LOOKUP_TYPES} from '@bloovo/web-core/inputs';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {buildLookupUrl, getLookupOptions} from '@settings/_lib/utils/lookups';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {LOOKUPS} from '../constants/lookups.constant';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {validateBenefitFormula} from './benefits-and-deductions';
import {IBenefitsFormCategorized} from '@settings/_lib/models/benefits-and-deductions.interface';
import {ITranslations} from '@bloovo/web-core/ui';

export const getBenefitsAndDeductionsMainInputsSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			label: t('name'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'country',
			label: t('country'),
			placeholder: t('select'),
			searchable: true,
			SWRConfig,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: LOOKUPS.COUNTRIES,
					queryString: '',
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
				getLookupOptions({
					data,
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					locale
				})
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'city',
			label: t('city'),
			placeholder: t('select'),
			searchable: true,
			SWRConfig,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: LOOKUPS.CITIES,
					queryString: '',
					listOrder: 'job_post:asc'
				}),
				affectingFieldKey: 'country'
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
				getLookupOptions({
					data,
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					locale
				})
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'candidate_nationalities',
			label: t('candidate_nationality'),
			placeholder: t('select'),
			multiselect: true,
			searchable: true,
			SWRConfig,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: LOOKUPS.COUNTRIES,
					queryString: '',
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
				getLookupOptions({
					data,
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					locale
				})
		}
	];
};

export const getBenefitPercentageInputSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.NUMBER,
		name: `${namePrefix}.details.percentage`,
		label: t('percentage_100'),
		placeholder: t('enter'),
		min: 0,
		max: 100,
		validations: [{rule: VALIDATION_RULES.REQUIRED}]
	};
};

export const getBenefitSubPercentageInputSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.NUMBER,
		name: `${namePrefix}.percentage`,
		label: t('percentage_100'),
		placeholder: t('enter'),
		min: 0,
		max: 100,
		validations: [{rule: VALIDATION_RULES.REQUIRED}]
	};
};

export const getBenefitAmountInputSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.NUMBER,
		name: `${namePrefix}.details.amount`,
		label: t('amount'),
		placeholder: t('enter'),
		validations: [{rule: VALIDATION_RULES.REQUIRED}]
	};
};

export const getBenefitFormulaInputSchema = ({
	t,
	namePrefix
}: {
	t: ITranslateFunction;
	namePrefix: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT_AREA,
		name: `${namePrefix}.details.formula`,
		resize: 'vertical',
		label: t('formula'),
		placeholder: t('enter'),
		validations: [
			{rule: VALIDATION_RULES.REQUIRED},
			{
				rule: VALIDATION_RULES.CONDITIONAL_VALIDATION,
				conditionalValidation: ({itemData, formData}) => {
					const formula = itemData.details?.formula as string;
					if (!formula) return {isValid: true};

					const translations = itemData.translations as ITranslations;
					const currentBenefitName = translations?.EN?.name || translations?.AR?.name || '';
					const benefits = formData?.benefits as IBenefitsFormCategorized;

					return validateBenefitFormula({formula, currentBenefitName, benefits, t});
				}
			}
		]
	};
};
export const getNameInputsSchema = ({
	namePrefix,
	isSubBenefit,
	t
}: {
	namePrefix: string;
	isSubBenefit?: boolean;
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: `${namePrefix}.translations.AR.name`,
			label: isSubBenefit ? t('name_of_sub_benefit_ar') : t('name_of_benefit_ar'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: `${namePrefix}.translations.EN.name`,
			label: isSubBenefit ? t('name_of_sub_benefit_en') : t('name_of_benefit_en'),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		}
	];
};

export const getValidationInputsSchemas = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	const arabicTranslationSchema: InputSchema = {
		...getNameInputsSchema({namePrefix: '', isSubBenefit: false, t})[0],
		name: `translations.AR.name`
	};
	const englishTranslationSchema: InputSchema = {
		...getNameInputsSchema({namePrefix: '', isSubBenefit: false, t})[1],
		name: `translations.EN.name`
	};

	return [
		...getBenefitsAndDeductionsMainInputsSchema({t, locale: 'EN'}),
		{
			inputType: INPUT_TYPE.COMPOSITE,
			name: 'benefits.free_text',
			children: [
				{
					...arabicTranslationSchema
				},
				{
					...englishTranslationSchema
				}
			]
		},
		{
			inputType: INPUT_TYPE.COMPOSITE,
			name: 'benefits.amount',
			children: [
				{
					...arabicTranslationSchema
				},
				{
					...englishTranslationSchema
				},
				{
					...getBenefitAmountInputSchema({t, namePrefix: ''}),
					name: `details.amount`
				}
			]
		},
		{
			inputType: INPUT_TYPE.COMPOSITE,
			name: 'benefits.combined',
			children: [
				{
					...arabicTranslationSchema
				},
				{
					...englishTranslationSchema
				},
				{
					...getBenefitFormulaInputSchema({t, namePrefix: ''}),
					name: `details.formula`
				}
			]
		},
		{
			inputType: INPUT_TYPE.COMPOSITE,
			name: 'benefits.percentage',
			children: [
				{
					...arabicTranslationSchema
				},
				{
					...englishTranslationSchema
				},
				{
					...getBenefitPercentageInputSchema({t, namePrefix: ''}),
					name: `details.percentage`
				},
				{
					inputType: INPUT_TYPE.COMPOSITE,
					name: `sub_benefits`,
					children: [
						{
							...arabicTranslationSchema
						},
						{
							...englishTranslationSchema
						},
						{
							...getBenefitSubPercentageInputSchema({t, namePrefix: ''}),
							name: `percentage`
						}
					]
				}
			]
		}
	];
};

export const getBenefitsCopyInputSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: 'name',
		label: t('benefit_name'),
		placeholder: t('enter'),
		validations: [{rule: VALIDATION_RULES.REQUIRED}]
	};
};
