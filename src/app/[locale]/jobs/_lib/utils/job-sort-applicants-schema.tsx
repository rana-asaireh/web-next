import {INPUT_TYPE, SORTING_OPTIONS} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbSegmentedControl} from '@bloovo/web-core/ui';
import {Center, SegmentedControlItem} from '@mantine/core';
import {IconArrowNarrowDown, IconArrowNarrowUp} from '@tabler/icons-react';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getJobSortApplicantsBySchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SELECT,
		SWRConfig,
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
}): IKbSegmentedControl => ({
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
