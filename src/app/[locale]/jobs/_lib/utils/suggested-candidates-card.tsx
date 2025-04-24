import {InputSchema} from '@core/ui/components/models/input-base.type';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {ITranslateFunction} from '@core/models/translation.interface';
import {IMiniInfoCard} from '@core/ui/components/jb-list-primary-mini-info-cards-wrapper/models/jb-list-primary-mini-info-card.interface';

export const getSuggestedCandidatesCheckboxSchema = ({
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
export const suggestedCandidatesMiniInfoCards = ({
	t,
	nationality,
	yearsOfExperience = 0,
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
			value: yearsOfExperience,
			label: t('years_of_experience')
		},
		{
			value: expectedMonthSalary || '-',
			label: t('expected_monthly_salary')
		},
		{
			value: nationality || '-',
			label: t('nationality')
		}
	];
};
