import {useSearchParams} from 'next/navigation';
import {useState} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import dayjs from 'dayjs';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {
	IUseDashboardCandidateExport,
	CandidateExportType
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';

export const useDashboardCandidateExport = (): IUseDashboardCandidateExport => {
	const [loading, setLoading] = useState(false);
	const t = useTranslations('dashboard');
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const candidate_year = useWatch({name: 'candidate_year', control});
	const recent_reg_filters = useWatch({
		name: [
			'recent_reg_education',
			'recent_reg_date_from',
			'recent_reg_date_to',
			'recent_reg_nationality',
			'recent_reg_country',
			'recent_reg_city'
		],
		control
	});

	const exportCandidateData = async (type: CandidateExportType): Promise<void> => {
		try {
			setLoading(true);

			const formattedParams = formatDashboardDateParams(
				new URLSearchParams(Array.from(searchParams?.entries() || []))
			);

			const isRecentReg = type === 'recent_registrations';
			const isRegSources = type === 'registration_sources';
			const isRegGender = type === 'registration_gender';
			const apiUrl = isRecentReg
				? API_LINKS.EXPORT_CANDIDATE_RECENT_REGISTRATIONS
				: isRegSources
					? API_LINKS.EXPORT_CANDIDATE_REGISTRATION_SOURCES
					: isRegGender
						? API_LINKS.EXPORT_CANDIDATE_REGISTRATION_GENDER
						: API_LINKS.EXPORT_CANDIDATE_JOBSEEKER_ANALYSIS;

			const queryString = convertSearchParamsToQueryString({
				searchParams: {
					...Object.fromEntries(formattedParams.entries()),
					...(!isRecentReg && candidate_year && {year: candidate_year}),
					...(isRecentReg && {
						education: recent_reg_filters[0] as string,
						from: recent_reg_filters[1] ? dayjs(recent_reg_filters[1]).format('YYYY-MM-DD') : '',
						to: recent_reg_filters[2] ? dayjs(recent_reg_filters[2]).format('YYYY-MM-DD') : '',
						nationality: recent_reg_filters[3] as string,
						country: recent_reg_filters[4] as string,
						city: recent_reg_filters[5] as string
					})
				}
			});

			await kbFetch(`${apiUrl}?${queryString}`);

			showSuccessToast({
				title: t('generate_report'),
				message: t('generate_report_description'),
				t
			});
		} catch (error: unknown) {
			showDangerToast({
				title: (error as Error)?.message || t('error_exporting'),
				message: ''
			});
		} finally {
			setLoading(false);
		}
	};

	return {loading, exportCandidateData};
};

export default useDashboardCandidateExport;
