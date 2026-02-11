import {useState} from 'react';
import {convertSearchParamsToQueryString, downloadBlob, showDangerToast} from '@bloovo/web-core/utils';
import {useSearchParams} from 'next/navigation';
import {kbFetch} from '@bloovo/web-core/utils';
import {IUseCareerFairEventDetails} from '@career/_lib/models/career-fair-events.interface';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';

export const useCareerFairEventDetails = ({
	careerFairEventId,
	jobTitle
}: {
	careerFairEventId: string;
	jobTitle: string;
}): IUseCareerFairEventDetails => {
	const searchParams = useSearchParams();
	const searchParamsUrl: Record<string, string[]> = {};
	const [isDownloadCareerFairReportLoading, setIsDownloadCareerFairReportLoading] = useState(false);

	if (searchParams) {
		for (const [key, value] of searchParams.entries()) {
			if (searchParamsUrl[key]) {
				searchParamsUrl[key].push(value);
			} else {
				searchParamsUrl[key] = [value];
			}
		}
	}

	if (careerFairEventId) {
		searchParamsUrl.career_fair_event = [careerFairEventId];
	}

	const queryString = convertSearchParamsToQueryString({
		searchParams: searchParamsUrl
	});

	const handleDownloadCareerFairReport = async () => {
		setIsDownloadCareerFairReportLoading(true);
		const fileUrl = `${CAREER_FAIR_EVENTS_API_LINKS.DOWNLOAD_CAREER_FAIR_REPORT}${queryString}`;

		try {
			const data = await kbFetch<Blob>(fileUrl, {
				method: 'GET'
			});
			if (data) {
				downloadBlob({blob: data, name: jobTitle + 'Report.xlsx'});
			}
		} catch (error) {
			const {message} = error as {message: string};
			showDangerToast({
				message
			});
		} finally {
			setIsDownloadCareerFairReportLoading(false);
		}
	};

	return {
		handleDownloadCareerFairReport,
		isDownloadCareerFairReportLoading
	};
};
