import React from 'react';
import {useDownloadFile} from '@files/_lib/hooks/useDownloadFile';
import {DownloadFilesAccessDenied} from './DownloadFilesAccessDenied';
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
