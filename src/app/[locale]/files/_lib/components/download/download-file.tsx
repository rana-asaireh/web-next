import React from 'react';
import {useDownloadFile} from '@files/_lib/hooks/use-download-file';
import {DownloadFilesAccessDenied} from '@files/_lib/components/download/download-files-access-denied';
import PageLoading from '@locale/loading';

export const DownloadFile = (): React.ReactElement => {
	const {isLoadingFileDownload, fileDownloadError} = useDownloadFile();

	return (
		<>
			{isLoadingFileDownload && <PageLoading />}

			{fileDownloadError && <DownloadFilesAccessDenied />}
		</>
	);
};
