import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IMiniInfoCard} from '@bloovo/web-core/ui';
import {isNullable, formatFloatNumber} from '@bloovo/web-core/utils';

export const getApplicationCheckboxSchema = ({
	candidateId,
	deletedJobseeker
}: {
	candidateId: string;
	deletedJobseeker?: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'listCheckboxCards',
		size: 'xs',
		radius: 'xs',
		disabled: deletedJobseeker,
		options: [
			{
				id: candidateId,
				label: '',
				value: candidateId
			}
		]
	};
};

export const applicationMiniInfoCards = ({
	t,
	nationality,
	yearsOfExperience,
	highestEducation,
	expectedMonthSalary
}: {
	t: ITranslateFunction;
	nationality?: string;
	yearsOfExperience?: number;
	highestEducation?: string;
	expectedMonthSalary?: number;
}): IMiniInfoCard[] => {
	return [
		{
			value: highestEducation || '-',
			label: t('highest_education')
		},
		{
			value: !isNullable({value: yearsOfExperience})
				? yearsOfExperience
				: '-',
			label: t('years_of_experience')
		},
		{
			value: !isNullable({value: expectedMonthSalary})
				? formatFloatNumber({value: expectedMonthSalary})
				: '-',
			label: t('expected_monthly_salary')
		},
		{
			value: nationality || '-',
			label: t('nationality')
		}
	];
};
