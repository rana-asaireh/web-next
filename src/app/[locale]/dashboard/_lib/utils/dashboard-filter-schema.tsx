import {Text, ThemeIcon} from '@mantine/core';
import {IconAdjustmentsHorizontal, IconDownload} from '@tabler/icons-react';
import dayjs from 'dayjs';
import {infoColorsArray} from '@bloovo/web-core/theme';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {IKbButton, InputSchema, KbDropdownByApi} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {SETTINGS_EMPLOYERS} from '@settings/_lib/constants/api';

export const getDashboardReportButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('export'),
		fullWidth: false,
		variant: 'linkOutline',
		leftSection: <IconDownload size={20} />
	};
};

const filterCounterIcon = ({count}: {count: number}): React.ReactElement => {
	return (
		<ThemeIcon
			c={infoColorsArray[6]}
			bg="white"
			radius="lg"
			size={20}
			variant="filled"
		>
			<Text fz="sm">{count}</Text>
		</ThemeIcon>
	);
};

export const getDashboardFilterButtonSchema = ({
	t,
	count
}: {
	t: ITranslateFunction;
	count: number;
}): IKbButton => {
	return {
		label: t('filter'),
		fullWidth: false,
		leftSection: <IconAdjustmentsHorizontal size={20} />,
		rightSection: !!count && filterCounterIcon({count})
	};
};
const todayDate = dayjs(new Date()).utc(true).toDate();

export const getDashboardFilterFormBaseSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): InputSchema[] => {
	return [
		{
			name: 'date',
			placeholder: t('date'),
			inputType: INPUT_TYPE.DATE_PICKER,
			type: 'range',
			maxDate: todayDate,
			filterConfig: {
				accordianLabel: 'date'
			}
		},
		{
			name: 'country',
			placeholder: t('country'),
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'country'
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'city',
			placeholder: t('city'),
			lookup: {
				key: LOOKUP_LINKS.CITIES,
				dependentKey: 'country',
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'city'
			}
		},
		{
			name: 'sector',
			placeholder: t('sector'),
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			lookup: {
				key: LOOKUP_LINKS.SECTORS,
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'sector'
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'functionalArea',
			placeholder: t('functional_area'),
			lookup: {
				key: LOOKUP_LINKS.FUNCTIONAL_AREAS,
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'functional_area'
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'jobType',
			placeholder: t('job_type'),
			lookup: {
				key: LOOKUP_LINKS.JOB_TYPES,
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'job_type'
			}
		}
	];
};
export const getDashboardFilterFormSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): InputSchema[] => {
	return [
		...getDashboardFilterFormBaseSchema({t, lookupType}),
		{
			inputType: INPUT_TYPE.SELECT,
			SWRConfig,
			name: 'byUser',
			placeholder: t('by_users'),
			isDebounced: true,
			component: KbDropdownByApi,
			fetchByApi: {api: SETTINGS_EMPLOYERS.EMPLOYER_TEAM_MEMBER},
			filterConfig: {
				accordianLabel: 'by_users'
			}
		}
	];
};
export const getAdminDashboardFilterFormSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): InputSchema[] => {
	return [
		...getDashboardFilterFormBaseSchema({
			t,
			lookupType
		}),
		{
			inputType: INPUT_TYPE.SELECT,
			name: 'employer',
			placeholder: t('employer_name_placeholder'),
			isDebounced: true,
			component: KbDropdownByApi,
			fetchByApi: {api: SETTINGS_EMPLOYERS.EMPLOYER_COMPANY_NAMES},
			filterConfig: {
				accordianLabel: 'employer_name'
			}
		}
	];
};
