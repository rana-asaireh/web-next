import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {IconChevronDown} from '@tabler/icons-react';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getInterviewFixedTypeSchema = ({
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
				type: lookupType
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
