'use client';

import React from 'react';
import {DownloadFilesAccessDenied} from '@files/_lib/components/download/download-files-access-denied';
import PageLoading from '@locale/loading';
import {useViewFile} from '@files/_lib/hooks/use-view-file';
import {ViewFilePreview} from '@files/_lib/components/view/view-file-preview';
import {useTranslations} from 'next-intl';

const ViewFilePage = (): React.ReactNode => {
	const {isLoadingFileView, fileViewError, viewingFileUrl, fileName, fileType} = useViewFile();
	const t = useTranslations('files');

	return (
		<>
			{isLoadingFileView && <PageLoading />}

			{fileViewError && <DownloadFilesAccessDenied message={t('access_denied_view_desc')} />}

			{!isLoadingFileView && !fileViewError && viewingFileUrl && (
				<ViewFilePreview viewingFileUrl={viewingFileUrl} fileName={fileName} fileType={fileType ?? ''} />
			)}
		</>
	);
};

export default ViewFilePage;
