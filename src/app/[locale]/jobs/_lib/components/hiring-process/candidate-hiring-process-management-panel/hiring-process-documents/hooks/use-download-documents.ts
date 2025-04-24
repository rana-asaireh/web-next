import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {useParams} from 'next/navigation';
import {useEffect, useState} from 'react';
import {downloadBlob} from '@/core/utils/files';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {revalidateByExactMatchApiKeys} from '@/core/utils/swr';

const useDownloadDocuments = ({
	t,
	jobApplicationId
}: {
	t: ITranslateFunction;
	jobApplicationId?: string;
}): {
	isLoading: boolean;
	setStartDownload: React.Dispatch<React.SetStateAction<boolean>>;
} => {
	const params = useParams();
	const applicationId =
		(params?.['application-id'] as string) || jobApplicationId;
	const [startDownload, setStartDownload] = useState(false);

	const downloadAllDocumentsUrl = `${HIRING_PROCESS_API_LINKS.DOWNLOAD_ALL_DOCUMENTS}?jobApplication=${applicationId}`;

	const {data, error, isLoading} = useJbFetch<Blob>({
		url: downloadAllDocumentsUrl,
		shouldHitApi: startDownload
	});

	useEffect(() => {
		if (data) {
			downloadBlob({blob: data, name: t('documents')});
			setStartDownload(false);
			revalidateByExactMatchApiKeys({
				keysToRevalidate: [downloadAllDocumentsUrl]
			});
		}
	}, [data]);

	useEffect(() => {
		setStartDownload(false);
	}, [error]);

	return {
		isLoading,
		setStartDownload
	};
};

export default useDownloadDocuments;
