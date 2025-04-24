import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {LOOKUP_LINKS} from '@/core/ui/components/jb-inputs/jb-lookup/constants/api';
import {IJbPrimaryFiltersSchema} from '@/core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {infoColorsArray} from '@/core/ui/theme/constants';
import {ThemeIcon, Text} from '@mantine/core';
import {IconAdjustmentsHorizontal, IconDownload} from '@tabler/icons-react';
import dayjs from 'dayjs';
import JbDropdownByApi from '@/core/ui/components/jb-dropdown-by-api/jb-dropdown-by-api';
import {SETTINGS_EMPLOYERS} from '@settings/_lib/constants/api';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

export const getDashboardReportButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbButton => {
	return {
		label: t('export'),
		fullWidth: false,
		variant: 'linkOutline',
		leftSection: <IconDownload size={20} />,
		requiredPermissions: [
			USER_PERMISSIONS.VIEW_DASHBOARD,
			USER_PERMISSIONS.EXPORT_DASHBOARD_REPORT
		],
		allowedUserTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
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
			<Text size="xs">{count}</Text>
		</ThemeIcon>
	);
};

export const getDashboardFilterButtonSchema = ({
	t,
	count
}: {
	t: ITranslateFunction;
	count: number;
}): IJbButton => {
	return {
		label: t('filter'),
		fullWidth: false,
		leftSection: <IconAdjustmentsHorizontal size={20} />,
		rightSection: !!count && filterCounterIcon({count})
	};
};
const todayDate = dayjs(new Date()).utc(true).toDate();

export const getDashboardFilterFormSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbPrimaryFiltersSchema[] => {
	return [
		{
			name: 'date',
			accordianLabel: 'date',
			placeholder: t('date'),
			inputType: INPUT_TYPE.DATE_PICKER,
			type: 'range',
			maxDate: todayDate
		},
		{
			name: 'country',
			accordianLabel: 'country',
			placeholder: t('country'),
			inputType: INPUT_TYPE.LOOKUP,
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'city',
			accordianLabel: 'city',
			placeholder: t('city'),
			lookup: {
				key: LOOKUP_LINKS.CITIES,
				dependentKey: 'country'
			}
		},
		{
			name: 'sector',
			accordianLabel: 'sector',
			placeholder: t('sector'),
			inputType: INPUT_TYPE.LOOKUP,
			lookup: {
				key: LOOKUP_LINKS.SECTORS
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'functionalArea',
			accordianLabel: 'functional_area',
			placeholder: t('functional_area'),
			lookup: {
				key: LOOKUP_LINKS.FUNCTIONAL_AREAS
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'jobType',
			accordianLabel: 'job_type',
			placeholder: t('job_type'),
			lookup: {
				key: LOOKUP_LINKS.JOB_TYPES
			}
		},
		{
			inputType: INPUT_TYPE.SELECT,
			name: 'byUser',
			accordianLabel: 'by_users',
			placeholder: t('by_users'),
			isDebounced: true,
			component: JbDropdownByApi,
			fetchByApi: SETTINGS_EMPLOYERS.EMPLOYER_TEAM_MEMBER
		}
	];
};
