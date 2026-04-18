import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';

export const useAnalyticsModalExport = ({
	exportUrl
}: {
	exportUrl: string | null;
}): {
	isExporting: boolean;
	handleExport: () => Promise<void>;
} => {
	const t = useTranslations('dashboard');
	const [isExporting, setIsExporting] = useState(false);

	const handleExport = async () => {
		if (!exportUrl) return;
		try {
			setIsExporting(true);
			await kbFetch(exportUrl);
			showSuccessToast({
				title: t('generate_report'),
				message: t('generate_report_description'),
				t
			});
		} catch (error) {
			showDangerToast({
				title: (error as Errors)?.message ?? '',
				message: ''
			});
		} finally {
			setIsExporting(false);
		}
	};

	return {isExporting, handleExport};
};
