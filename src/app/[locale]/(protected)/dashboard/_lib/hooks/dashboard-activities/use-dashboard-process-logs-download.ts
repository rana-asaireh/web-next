'use client';

import {useState} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {kbFetch, downloadFile, showDangerToast} from '@bloovo/web-core/utils';
import {getStreamableFileUrlByNextServer} from '@core-adapter/_lib/utils/general';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {buildProcessLogPayload} from '@dashboard/_lib/utils/dashboard-process-logs';
import {IDashboardProcessLogEntry} from '@dashboard/_lib/models/dashboard-activities.interface';

export const useDashboardProcessLogsDownload = (): {
	isDownloading: boolean;
	handleDownload: (processLogs: IDashboardProcessLogEntry[]) => Promise<void>;
} => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const [isDownloading, setIsDownloading] = useState(false);

	const handleDownload = async (processLogs: IDashboardProcessLogEntry[]): Promise<void> => {
		if (!processLogs.length) return;
		try {
			setIsDownloading(true);
			const {file_key}: {file_key: string} = await kbFetch(API_LINKS.DOWNLOAD_PROCESS_LOGS, {
				method: 'POST',
				payload: {process_log: buildProcessLogPayload({processLogs, locale})}
			});
			if (file_key) {
				const fileUrl = getStreamableFileUrlByNextServer({id: file_key});
				await downloadFile({fileUrl, fileName: file_key});
			}
		} catch (error) {
			showDangerToast({title: (error as {message?: string})?.message ?? t('error_occurred'), message: ''});
		} finally {
			setIsDownloading(false);
		}
	};

	return {isDownloading, handleDownload};
};
