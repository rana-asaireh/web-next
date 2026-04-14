import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {IconChevronDown} from '@tabler/icons-react';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getInterviewCalendarTypeSchema = ({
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
			name: 'calendar_time_zone',
			label: t('time_zone'),
			options: [],
			placeholder: t('select'),
			clearable: true,
			searchable: true,
			rightSection: <IconChevronDown />,
			lookup: {
				key: LOOKUP_LINKS.TIME_ZONE,
				type: lookupType
			},
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.SIMPLE_CALENDAR,
			name: 'calendar_interview_date',
			minDate: new Date(),
			validations: [{rule: 'required'}]
		}
	];
};
