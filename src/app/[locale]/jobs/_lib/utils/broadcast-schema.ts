import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const broadcastSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'location',
			label: t('location'),
			placeholder: t('select'),
			columnsSpan: {lg: 3},
			options: [],
			searchable: true,
			lookup: {
				key: LOOKUP_LINKS.LOCATIONS,
				type: lookupType
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'AgeGroup',
			label: t('age_group'),
			placeholder: t('select'),
			columnsSpan: {lg: 3},
			options: [],
			searchable: true,
			lookup: {
				key: LOOKUP_LINKS.AGE_GROUP,
				type: lookupType
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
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
