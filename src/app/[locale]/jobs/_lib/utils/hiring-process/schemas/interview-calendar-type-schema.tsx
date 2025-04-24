import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {LOOKUP_LINKS} from '@/core/ui/components/jb-inputs/jb-lookup/constants/api';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {IconChevronDown} from '@tabler/icons-react';

export const getInterviewCalendarTypeSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'calendar_time_zone',
			label: t('time_zone'),
			options: [],
			placeholder: t('select'),
			clearable: true,
			searchable: true,
			rightSection: <IconChevronDown />,
			lookup: {
				key: LOOKUP_LINKS.TIME_ZONE,
				type: 'Employer'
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
