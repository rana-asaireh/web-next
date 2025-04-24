import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {ITranslateFunction} from '@core/models/translation.interface';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {IJbSegmentedControl} from '@core/ui/components/jb-segmented-control/models/jb-segmented-control.interface';
import {Center, SegmentedControlItem} from '@mantine/core';
import {IconArrowNarrowDown, IconArrowNarrowUp} from '@tabler/icons-react';
import {SORTING_OPTIONS} from '@core/constants/general';

export const getJobSortApplicantsBySchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SELECT,
		name: 'jobSortApplicantsBy',
		placeholder: t('sort_applicants_by'),
		searchable: false,
		options: [
			{
				id: 'rating',
				label: t('rating'),
				value: 'rating'
			},
			{
				id: 'createdAt',
				label: t('application_date'),
				value: 'createdAt'
			},
			{
				id: 'matchingScore',
				label: t('ai_matching_score'),
				value: 'matchingScore'
			},
			{
				id: 'yearsOfExperience',
				label: t('years_of_experience'),
				value: 'yearsOfExperience'
			},
			{
				id: 'expectedMonthSalary',
				label: t('expected_monthly_salary'),
				value: 'expectedMonthSalary'
			}
		]
	};
};

export const getJobSortApplicantsTypeSchema = ({
	options
}: {
	options: SegmentedControlItem[];
}): IJbSegmentedControl => ({
	inputType: INPUT_TYPE.SEGMENTED_CONTROL,
	name: 'jobSortApplicantsType',
	options
});
export const getJobSortApplicantsTypeOptions = ({
	isSortInUrl,
	t
}: {
	isSortInUrl: boolean;
	t: ITranslateFunction;
}): SegmentedControlItem[] => {
	return [
		{
			label: (
				<Center>
					<IconArrowNarrowUp />
					<span>{t('asc')}</span>
				</Center>
			),
			disabled: isSortInUrl,
			value: SORTING_OPTIONS.ASC
		},
		{
			label: (
				<Center>
					<IconArrowNarrowDown />
					<span>{t('desc')}</span>
				</Center>
			),
			disabled: isSortInUrl,
			value: SORTING_OPTIONS.DESC
		}
	];
};
