import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IMiniInfoCard} from '@bloovo/web-core/ui';
import {formatFloatNumber} from '@bloovo/web-core/utils';

export const getCandidateCheckboxSchema = ({
	candidateId
}: {
	candidateId: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'listCheckboxCards',
		size: 'xs',
		radius: 'xs',
		options: [
			{
				id: candidateId,
				label: '',
				value: candidateId
			}
		]
	};
};

export const candidateMiniInfoCards = ({
	t,
	expectedMonthSalary,
	yearsOfExperience,
	nationality,
	highestEducation
}: {
	t: ITranslateFunction;
	expectedMonthSalary?: number;
	yearsOfExperience?: number;
	nationality?: string;
	highestEducation?: string;
}): IMiniInfoCard[] => {
	return [
		{
			value: highestEducation,
			label: t('highest_education')
		},
		{
			value: yearsOfExperience,
			label: t('years_of_experience')
		},
		{
			value: expectedMonthSalary
				? formatFloatNumber({
					value: expectedMonthSalary
				})
				: '-',
			label: t('expected_monthly_salary')
		},
		{
			value: nationality,
			label: t('nationality')
		}
	];
};
