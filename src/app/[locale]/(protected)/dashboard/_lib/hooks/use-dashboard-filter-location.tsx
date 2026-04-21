import {useFormContext, useWatch} from 'react-hook-form';
import {useEffect} from 'react';
import {getDashboardFilterLocationSchema} from '@dashboard/_lib/utils/dashboard-filter-location-schema';
import {getDashboardSelectedSegmentInputSchema} from '@dashboard/_lib/utils/dashboard-filter-by-time-period-schema';
import {useTranslations, useLocale} from 'next-intl';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {IUseDashboardFilterLocation} from '@dashboard/_lib/models/dashboard-filter-location.interface';
import {getQueryParamsBasedOnTimeOptions} from '@dashboard/_lib/utils/dashboard-filter-application';
import {normalizeDashboardLocationStatusToStringArray} from '@dashboard/_lib/utils/dashboard';

const useDashboardFilterLocation = ({
	defaultInputData = {}
}: {
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
}): IUseDashboardFilterLocation => {
	const {control, setValue} = useFormContext<IDashboardFormData>();
	const t = useTranslations('dashboard');
	const locale = useLocale();

	const [timeFrame, dateFrom, dateTo, yearly, status] = useWatch({
		control,
		name: ['timeFrameLocation', 'dateFromLocation', 'dateToLocation', 'yearlyLocation', 'jobStatusLocation']
	});

	const lastYearAdded: string = (yearly as string) || (defaultInputData?.yearsDropdown?.[0] as string);

	useEffect(() => {
		if (timeFrame === SEGMENTED_DATE_OPTIONS.YEARLY && !yearly) {
			setValue('yearlyLocation', lastYearAdded);
		}
	}, [lastYearAdded, timeFrame, yearly, setValue]);

	const dashboardFilterLocationSchema = getDashboardFilterLocationSchema({
		t,
		defaultInputData,
		dateFrom,
		dateTo,
		locale
	});
	const dashboardSelectedSegmentInputSchema = getDashboardSelectedSegmentInputSchema({
		timeFrame: timeFrame ? `${timeFrame as string}Location` : timeFrame,
		dashboardFilterByTimePeriodSchema: dashboardFilterLocationSchema,
		inputKey: 'Location'
	});

	const onSegmentChange = ({inputName}: {inputName: string}): void => {
		setValue('timeFrameLocation', inputName);
	};

	return {
		onSegmentChange,
		getQueryParamsBasedOnTimeOptions: (args) =>
			getQueryParamsBasedOnTimeOptions({
				...args,
				defaultInputData,
				timeFrame: timeFrame as string,
				yearly: yearly as string,
				dateFrom: dateFrom as Date,
				dateTo: dateTo as Date,
				lastYearAdded,
				inputKey: 'Location',
				status:
					normalizeDashboardLocationStatusToStringArray(status as string | string[]).join(t('comma')) ||
					undefined
			}),
		dashboardSelectedSegmentInputSchema
	};
};

export default useDashboardFilterLocation;
