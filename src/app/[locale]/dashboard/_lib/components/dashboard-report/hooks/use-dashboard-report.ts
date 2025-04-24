import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {showDangerToast, showSuccessToast} from '@/core/utils/notifications';
import {API_LINKS} from '@locale/dashboard/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {Errors} from '@core/models/error.class';
import {useState} from 'react';
import dayjs from 'dayjs';
import {FieldValues, useFormContext} from 'react-hook-form';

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
	const currentDate = dayjs().format('YYYY-MM-DD');
	const {watch} = useFormContext<IDashboardFormData>();
	const [jobStatus, vacancyAnalysisType, vacancyAnalysisYear] = watch([
		'jobStatus',
		'vacancyAnalysisType',
		'vacancyAnalysisYear'
	]);

	const removeNullableFields = ({fields}: {fields: FieldValues}) => {
		return Object.fromEntries(
			Object.entries(fields).filter(
				([_, value]) => value != null && value !== ''
			)
		);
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

			await jbFetch(
				`${API_LINKS.DASHBOARD_REPORT}?${generateExportDashboardQuery}`
			);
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
