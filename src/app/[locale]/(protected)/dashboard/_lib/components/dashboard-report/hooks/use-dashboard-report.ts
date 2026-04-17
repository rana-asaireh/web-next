import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {useState} from 'react';
import dayjs from 'dayjs';
import {useFormContext} from 'react-hook-form';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import {removeNullableFields} from '@dashboard/_lib/utils/dashboard';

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
	const currentDate = dayjs().format('YYYY-MM-DD');
	const {watch} = useFormContext<IDashboardFormData>();
	const [jobStatus, vacancy_analysis_type, vacancy_analysis_year] = watch([
		'jobStatus',
		'vacancy_analysis_type',
		'vacancy_analysis_year'
	]);

	const exportData = async (args?: {stageTemplate?: string}): Promise<void> => {
		try {
			setLoading(true);

			const additionalParams = removeNullableFields({
				fields: {
					jobStatus,
					vacancy_analysis_type,
					vacancy_analysis_year,
					currentDate,
					stage_template: args?.stageTemplate
				}
			});

			const generateExportDashboardQuery = new URLSearchParams({
				...Object.fromEntries(searchParams?.entries() || []),
				...(additionalParams as Record<string, string>)
			}).toString();

			await kbFetch(`${API_LINKS.DASHBOARD_REPORT}?${generateExportDashboardQuery}`);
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
