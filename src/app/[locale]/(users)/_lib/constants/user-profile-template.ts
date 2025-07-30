import {getValueByKey} from '@users/_lib/utils/user-profile-template-utils/user-profile-helpers';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {getUserCurrency} from '@users/_lib/utils/applicant';
import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@bloovo/web-core/models';
import {
	getUserAge,
	isNullable,
	formatFloatNumber
} from '@bloovo/web-core/utils';

export const marginX = 15;
export const marginY = 10;
export const lineHeight = 10;
export const progressBarConfig = {
	x: marginX,
	width: 60,
	height: 2,
	gap: 2,
	segmentWidth: 25,
	ySpacing: 15
};

export const getPersonalInformationData = ({
	t,
	data,
	locale
}: {
	t: ITranslateFunction;
	data: IApplicant;
	locale: string;
}): {key: string; value: string; isLastItem?: boolean}[] => [
	{
		key: t('nationality'),
		value: getValueByKey({key: data?.nationality, locale})
	},
	{
		key: t('marital_status'),
		value: getValueByKey({key: data?.maritalStatus, locale})
	},
	{
		key: t('highest_education'),
		value: getValueByKey({key: data?.highestEducation, locale})
	},
	{
		key: t('age'),
		value: `${getUserAge({birthDate: data?.dateOfBirth}) || ' -'}`
	},
	{
		key: t('gender'),
		value: getValueByKey({key: data?.gender, locale})
	},
	{
		key: t('visa_status'),
		value: getValueByKey({key: data?.visaStatus, locale})
	},
	{
		key: t('driving_licence'),
		value: data?.drivingLicence ? t('yes') : t('no'),
		isLastItem: true
	}
];

export const getProfessionalInformationData = ({
	t,
	data,
	locale
}: {
	t: ITranslateFunction;
	data: IApplicant;
	locale: string;
}): {key: string; value: string; isLastItem?: boolean}[] => [
	{
		key: t('sector_experience'),
		value: getValueByKey({key: data?.sectorExperience, locale})
	},
	{
		key: t('functional_area'),
		value: getValueByKey({key: data?.functionalArea, locale})
	},
	{
		key: t('years_of_experience'),
		value: !isNullable({value: data?.yearsOfExperience})
			? ` ${t('year', {
				count: data?.yearsOfExperience?.toString() || 0
			})}`
			: ' -'
	},
	{
		key: t('experience_level'),
		value: getValueByKey({key: data?.experienceLevel, locale})
	},
	{
		key: t('preferred_currency'),
		value: getUserCurrency({
			locale: locale.toLocaleLowerCase() as LanguagesAbbreviations,
			currency: data?.currency || data?.defaultCurrency
		})
	},
	{
		key: t('expected_monthly_salary'),
		value: !isNullable({value: data?.expectedMonthSalary})
			? formatFloatNumber({value: data.expectedMonthSalary})
			: ' -',
		isLastItem: true
	}
];
