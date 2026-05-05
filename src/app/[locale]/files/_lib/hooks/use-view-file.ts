import {useEffect, useTransition, useRef, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {getStreamableFileUrl, kbFetch} from '@bloovo/web-core/utils';
import {FETCH_API_INTERCEPTOR_LINK} from '@bloovo/web-core/constants';

/// Custom hook to handle file viewing logic based on the presence of a `fileKey` in the URL search parameters.
export const useViewFile = (): {
	isLoadingFileView: boolean;
	fileViewError: Error | null;
	viewingFileUrl: string | null;
	fileName: string;
	fileType: string | null;
} => {
	const searchParams = useSearchParams();
	const fileKey = searchParams.get('fileKey');
	const action = searchParams.get('public_action_id');
	const [isLoadingFileView, startTransition] = useTransition();
	const [fileViewError, setFileViewError] = useState<Error | null>(null);
	const [viewingFileUrl, setFileViewUrl] = useState<string | null>(null);
	const [fileType, setFileType] = useState<string | null>(null);
	const hasViewing = useRef(false);

	const fileName = searchParams.get('fileName') ?? fileKey ?? '';

	const viewFileHandler = async () => {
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

				// Replace external base URL with internal interceptor link
				// From: http://dev-staging.hyrddsa.com/api/files?fileKey=...
				// To:   /be-api/files?fileKey=...
				const proxiedUrl = fileUrl.replace(process.env.NEXT_PUBLIC_API_SERVER!, FETCH_API_INTERCEPTOR_LINK);
				const fileBlob = await kbFetch<Blob>('', {cache: 'no-store'}, proxiedUrl);

				if (fileBlob) {
					setFileType(fileBlob.type ? fileBlob.type : null);
					// set the proxied URL for viewing the file in an iframe
					setFileViewUrl(proxiedUrl);
				} else {
					// If fetching the file blob fails, set an error message.
					setFileViewError(new Error('Failed to view the file. Please try again later.'));
				}
			} catch (err) {
				setFileViewError(err as Error);
			}
		});
	};

	useEffect(() => {
		// Trigger the file view when the component mounts and a `fileKey` is present in the URL search parameters.
		if (fileKey && !hasViewing.current) {
			hasViewing.current = true;
			viewFileHandler();
		}
	}, [fileKey]);

	return {
		isLoadingFileView,
		fileViewError,
		viewingFileUrl,
		fileName,
		fileType
	};
};
