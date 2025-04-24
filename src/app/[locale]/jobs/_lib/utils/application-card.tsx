import {InputSchema} from '@core/ui/components/models/input-base.type';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {ITranslateFunction} from '@core/models/translation.interface';
import {IMiniInfoCard} from '@core/ui/components/jb-list-primary-mini-info-cards-wrapper/models/jb-list-primary-mini-info-card.interface';
import {isNullable} from '@/core/utils/general';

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
				? expectedMonthSalary
				: '-',
			label: t('expected_monthly_salary')
		},
		{
			value: nationality || '-',
			label: t('nationality')
		}
	];
};
