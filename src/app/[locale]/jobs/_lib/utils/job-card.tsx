import classes from '@jobs/_lib/components/job-card/style/job-card.module.css';
import {Text} from '@mantine/core';
import {JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import dayjs from 'dayjs';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@bloovo/web-core/models';
import {
	InputSchema,
	IMiniInfoCard,
	ITranslatedEntity
} from '@bloovo/web-core/ui';
import {JOB_STATUS} from '@jobs/_lib/constants/constants';

export const getCheckboxSchema = ({
	id,
	title
}: {
	id: string;
	title: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'listCheckboxCards',
		size: 'xs',
		radius: 'xs',
		options: [
			{
				id,
				label: (
					<Text inherit className={classes.jobCardCheckBoxLabel}>
						{title}
					</Text>
				),
				value: id
			}
		]
	};
};

export const getJobMiniInfoCards = ({
	t,
	numberOfVacancies = 0,
	views = 0,
	numberOfDaysOpen = 0,
	applicantsCount = 0,
	closedVacanciesCount = 0,
	jobId = ''
}: {
	t: ITranslateFunction;
	numberOfVacancies?: number;
	views?: number;
	numberOfDaysOpen?: number;
	applicantsCount?: number;
	closedVacanciesCount?: number;
	jobId?: string;
}): IMiniInfoCard[] => {
	return [
		{
			value: applicantsCount,
			label: t('number_of_applications'),
			clickable: true,
			link: JOBS_ROUTES.APPLICATIONS(jobId),
			requiredPermissions: [USER_PERMISSIONS.JOB_APPLICATION_LIST]
		},
		{
			value: views,
			label: t('number_of_views')
		},
		{
			value: numberOfVacancies,
			label: t('number_of_vacancy')
		},
		{
			value: numberOfDaysOpen,
			label: t('number_of_days_open')
		},
		{
			value: closedVacanciesCount,
			label: t('closed_vacancies')
		}
	];
};

export const formatCountryCityLabel = ({
	country,
	city,
	locale = 'EN',
	t
}: {
	country?: ITranslatedEntity;
	city?: ITranslatedEntity;
	locale?: LanguagesAbbreviations;
	t: ITranslateFunction;
}): string => {
	const upperCaseLocale = locale.toUpperCase() as LanguagesAbbreviations;
	// Extract the names from the AR translation if they exist
	const countryName =
		country?.translations[upperCaseLocale]?.Admin || country?.name;
	const cityName = city?.translations[upperCaseLocale]?.Admin || city?.name;

	// Join the available names with a comma, filtering out empty strings
	return [cityName, countryName].filter(Boolean).join(t('comma') + ' ');
};

export const getJobStatusColor = ({status}: {status: string}): string => {
	const statusColors: {[key: string]: string} = {
		[JOB_STATUS.PUBLISHED]: LAYOUT_COLORS.SUCCESS_COLOR,
		[JOB_STATUS.DRAFT]: LAYOUT_COLORS.WARNING_COLOR,
		[JOB_STATUS.CANCELLED]: LAYOUT_COLORS.DANGER_COLOR,
		[JOB_STATUS.EXPIRED]: LAYOUT_COLORS.DANGER_COLOR
	};

	return statusColors[status] || LAYOUT_COLORS.INFO_HEADING;
};

export const numberOfDaysOpen = ({
	startDate,
	endDate
}: {
	startDate: string;
	endDate: string;
}): number => {
	const today = dayjs();
	const isTodayBeforeStartJobDate = today.isBefore(dayjs(startDate));
	const isTodayAfterEndJobDate = today.isAfter(dayjs(endDate));

	if (
		isTodayBeforeStartJobDate ||
		!dayjs(startDate).isValid() ||
		!dayjs(endDate).isValid()
	) {
		return 0; // open days = 0
	}
	if (isTodayAfterEndJobDate) {
		return dayjs(endDate).diff(dayjs(startDate), 'day') + 1;
	}

	return today.diff(dayjs(startDate), 'day') + 1;
};
