import {useFormContext, useWatch} from 'react-hook-form';
import {useEffect} from 'react';
import {getDashboardFilterApplicationSchema} from '@dashboard/_lib/utils/dashboard-filter-application-schema';
import {getDashboardSelectedSegmentInputSchema} from '@dashboard/_lib/utils/dashboard-filter-by-time-period-schema';
import {useTranslations} from 'next-intl';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {IDashboardFormData, IUseDashboardFilterApplication} from '@dashboard/_lib/models/dashboard.interface';
import {getQueryParamsBasedOnTimeOptions} from '@dashboard/_lib/utils/dashboard-filter-application';

const useDashboardFilterApplication = ({
	defaultInputData = {}
}: {
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
}): IUseDashboardFilterApplication => {
	const t = useTranslations('dashboard');
	const {control, setValue} = useFormContext<IDashboardFormData>();
	const timeFrame = useWatch({control, name: 'timeFrameApplication'});
	const dateFrom = useWatch({control, name: 'dateFromApplication'});
	const dateTo = useWatch({control, name: 'dateToApplication'});
	const yearly = useWatch({control, name: SEGMENTED_DATE_OPTIONS.YEARLY as keyof IDashboardFormData});
	const quarterly = useWatch({control, name: SEGMENTED_DATE_OPTIONS.QUARTERLY as keyof IDashboardFormData});

	const lastYearAdded: string =
		(yearly as string) || (quarterly as string) || (defaultInputData?.yearsDropdown?.[0] as string);

	useEffect(() => {
		if (
			(timeFrame === SEGMENTED_DATE_OPTIONS.YEARLY || timeFrame === SEGMENTED_DATE_OPTIONS.QUARTERLY) &&
			!yearly &&
			!quarterly
		) {
			setValue(SEGMENTED_DATE_OPTIONS.YEARLY as keyof IDashboardFormData, lastYearAdded);
			setValue(SEGMENTED_DATE_OPTIONS.QUARTERLY as keyof IDashboardFormData, lastYearAdded);
		}
	}, [lastYearAdded, timeFrame, yearly, quarterly, setValue]);

	const dashboardFilterApplicationSchema = getDashboardFilterApplicationSchema({
		t,
		defaultInputData,
		dateFrom,
		dateTo
	});
	const dashboardSelectedSegmentInputSchema = getDashboardSelectedSegmentInputSchema({
		timeFrame,
		dashboardFilterByTimePeriodSchema: dashboardFilterApplicationSchema,
		inputKey: ''
	});

	const onSegmentChange = ({inputName}: {inputName: string}): void => {
		setValue('timeFrameApplication', inputName);
	};

	return {
		onSegmentChange,
		getQueryParamsBasedOnTimeOptions: (args) =>
			getQueryParamsBasedOnTimeOptions({
				...args,
				defaultInputData,
				timeFrame,
				yearly: yearly as string,
				quarterly: quarterly as string,
				dateFrom,
				dateTo,
				lastYearAdded
			}),
		dashboardSelectedSegmentInputSchema
	};
};

export default useDashboardFilterApplication;
