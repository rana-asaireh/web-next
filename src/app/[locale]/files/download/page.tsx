'use client';

import React from 'react';
import {useDownloadFile} from '@files/_lib/hooks/use-download-file';
import {DownloadFilesAccessDenied} from '@files/_lib/components/download/download-files-access-denied';
import PageLoading from '@locale/loading';

const DownloadFilePage = (): React.ReactNode => {
	const {isLoadingFileDownload, fileDownloadError} = useDownloadFile();

	return (
		<>
			{isLoadingFileDownload && <PageLoading />}

			{fileDownloadError && <DownloadFilesAccessDenied />}
		</>
	);
};

export default DownloadFilePage;
