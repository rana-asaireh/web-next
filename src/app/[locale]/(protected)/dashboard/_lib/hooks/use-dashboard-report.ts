import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {useSearchParams} from 'next/navigation';
import {useState} from 'react';
import dayjs from 'dayjs';
import {useFormContext} from 'react-hook-form';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {STANDARD_DATE_FORMAT} from '@core-adapter/_lib/constant/general';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import {buildDashboardReportQueryString, getDashboardReportEndpoint} from '@dashboard/_lib/utils/dashboard-report';

export const useDashboardReport = ({
	t,
	onSuccess
}: {
	t: ITranslateFunction;
	onSuccess?: () => void;
}): {
	loading: boolean;
	exportData: (args?: {stageTemplate?: string}) => void;
} => {
	const [loading, setLoading] = useState(false);
	const searchParams = useSearchParams();
	const currentDate = dayjs().format(STANDARD_DATE_FORMAT);
	const {watch} = useFormContext<IDashboardFormData>();
	const [jobStatus, vacancy_analysis_type, vacancy_analysis_year] = watch([
		'jobStatus',
		'vacancy_analysis_type',
		'vacancy_analysis_year'
	]);

	const exportData = async (args?: {stageTemplate?: string}): Promise<void> => {
		try {
			setLoading(true);

			const queryString = buildDashboardReportQueryString({
				searchParams: searchParams ? new URLSearchParams(searchParams.toString()) : new URLSearchParams(),
				jobStatus: jobStatus as string,
				vacancy_analysis_type: vacancy_analysis_type as string,
				vacancy_analysis_year: vacancy_analysis_year as string,
				currentDate,
				stageTemplate: args?.stageTemplate
			});

			await kbFetch(getDashboardReportEndpoint({queryString}));
			showSuccessToast({
				title: t('generate_report'),
				message: t('generate_report_description'),
				t
			});
			onSuccess?.();
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			setLoading(false);
		}
	};

	return {loading, exportData};
};
