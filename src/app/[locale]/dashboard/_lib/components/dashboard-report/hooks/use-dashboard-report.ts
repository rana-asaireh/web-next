import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {useState} from 'react';
import dayjs from 'dayjs';
import {FieldValues, useFormContext} from 'react-hook-form';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {STANDARD_DATE_FORMAT} from '@core-adapter/_lib/constant/general';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';

export const useDashboardReport = ({
	t
}: {
	t: ITranslateFunction;
}): {
	loading: boolean;
	exportData: () => void;
} => {
	const [loading, setLoading] = useState(false);
	const searchParams = useSearchParams();
	const currentDate = dayjs().format(STANDARD_DATE_FORMAT);
	const {watch} = useFormContext<IDashboardFormData>();
	const [jobStatus, vacancyAnalysisType, vacancyAnalysisYear] = watch([
		'jobStatus',
		'vacancyAnalysisType',
		'vacancyAnalysisYear'
	]);

	const removeNullableFields = ({fields}: {fields: FieldValues}) => {
		return Object.fromEntries(Object.entries(fields).filter(([_, value]) => value != null && value !== ''));
	};
	const exportData = async () => {
		try {
			setLoading(true);

			const additionalParams = removeNullableFields({
				fields: {
					jobStatus,
					vacancyAnalysisType,
					vacancyAnalysisYear,
					currentDate
				}
			});

			const generateExportDashboardQuery = new URLSearchParams({
				...Object.fromEntries(searchParams?.entries()),
				...additionalParams
			}).toString();

			await kbFetch(`${API_LINKS.DASHBOARD_REPORT}?${generateExportDashboardQuery}`);
			showSuccessToast({
				title: t('generate_report'),
				message: t('generate_report_description'),
				t
			});
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message,
				message: ''
			});
		} finally {
			setLoading(false);
		}
	};

	return {
		loading,
		exportData
	};
};
