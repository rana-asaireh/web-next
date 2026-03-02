import {useEffect, useTransition, useRef, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {downloadFile, getStreamableFileUrl} from '@bloovo/web-core/utils';

/// Custom hook to handle file download logic based on the presence of a `fileKey` in the URL search parameters.
export const useDownloadFile = (): {
	isLoadingFileDownload: boolean;
	fileDownloadError: Error | null;
} => {
	const searchParams = useSearchParams();
	const fileKey = searchParams.get('fileKey');
	const action = searchParams.get('public_action_id');
	const [isLoadingFileDownload, startTransition] = useTransition();
	const [fileDownloadError, setFileDownloadError] = useState<Error | null>(null);
	const hasDownloaded = useRef(false);

	const downloadFileHandler = async () => {
		startTransition(async () => {
			try {
				if (!fileKey) return;
				const fileUrl = getStreamableFileUrl({
					id: fileKey,
					fileApiConfig: {
						...FILE_API_CONFIG,
						getFileUrl: `${FILE_API_CONFIG.getFileUrl}${action ? `&public_action_id=${action}` : ''}`
					}
				});
				const isDownloaded = await downloadFile({
					fileUrl,
					fileName: fileKey.split('_').splice(-1).join('_')
				});

				// Close the window after the download is initiated.
				if (isDownloaded) setTimeout(() => window?.close(), 1000);
				else {
					setFileDownloadError(new Error('Failed to download the file. Please try again later.'));
				}

				return;
			} catch (err) {
				setFileDownloadError(err as Error);
			}
		});
	};

	useEffect(() => {
		// Trigger the file download when the component mounts and a `fileKey` is present in the URL search parameters.
		if (fileKey && !hasDownloaded.current) {
			hasDownloaded.current = true;
			downloadFileHandler();
		}
	}, [fileKey]);

	return {isLoadingFileDownload, fileDownloadError};
};
