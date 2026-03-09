'use client';

import React from 'react';
import {DownloadFilesAccessDenied} from '@files/_lib/components/download/download-files-access-denied';
import PageLoading from '@locale/loading';
import {useViewFile} from '@files/_lib/hooks/use-view-file';
import {ViewFilePreview} from '@files/_lib/components/view/view-file-preview';

const ViewFilePage = (): React.ReactNode => {
	const {isLoadingFileView, fileViewError, viewingFileUrl} = useViewFile();

	return (
		<>
			{isLoadingFileView && <PageLoading />}

			{fileViewError && <DownloadFilesAccessDenied />}

			{!isLoadingFileView && !fileViewError && viewingFileUrl && (
				<ViewFilePreview viewingFileUrl={viewingFileUrl} />
			)}
		</>
	);
};

export default ViewFilePage;
