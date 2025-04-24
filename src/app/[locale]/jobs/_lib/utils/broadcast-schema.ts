import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {LOOKUP_LINKS} from '@core/ui/components/jb-inputs/jb-lookup/constants/api';
import {InputSchema} from '@core/ui/components/models/input-base.type';

export const broadcastSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'location',
			label: t('location'),
			placeholder: t('select'),
			columnsSpan: {lg: 3},
			options: [],
			searchable: true,
			lookup: {
				key: LOOKUP_LINKS.LOCATIONS,
				type: 'Jobseeker'
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'AgeGroup',
			label: t('age_group'),
			placeholder: t('select'),
			columnsSpan: {lg: 3},
			options: [],
			searchable: true,
			lookup: {
				key: LOOKUP_LINKS.AGE_GROUP,
				type: 'Jobseeker'
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'YearsOfExperience',
			label: t('years_of_experience'),
			placeholder: t('select'),
			searchable: true,
			columnsSpan: {lg: 3},
			options: []
		}
	];
};

export const avatars = [
	{src: '', key: 'avatar1'},
	{src: '', key: 'avatar2'},
	{src: '', key: 'avatar3'},
	{src: '', key: 'avatar4'},
	{src: '', key: 'avatar5'}
];
