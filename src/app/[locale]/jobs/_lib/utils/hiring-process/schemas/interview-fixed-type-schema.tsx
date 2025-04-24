import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {LOOKUP_LINKS} from '@/core/ui/components/jb-inputs/jb-lookup/constants/api';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {IconChevronDown} from '@tabler/icons-react';

export const getInterviewFixedTypeSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'timeZone',
			errorFieldPrefix: 'slots.0',
			label: t('time_zone'),
			options: [],
			placeholder: t('select'),
			clearable: true,
			searchable: true,
			rightSection: <IconChevronDown />,
			columnsSpan: 4,
			lookup: {
				key: LOOKUP_LINKS.TIME_ZONE,
				type: 'Employer'
			},
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'time',
			errorFieldPrefix: 'slots.0',
			label: t('date'),
			clearable: true,
			closeOnChange: true,
			hideWeekdays: false,
			columnsSpan: 4,
			minDate: new Date(),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TIME_PICKER,
			name: 'interview_time',
			label: t('time'),
			clearable: true,
			columnsSpan: 4,
			validations: [{rule: 'required'}]
		}
	];
};
