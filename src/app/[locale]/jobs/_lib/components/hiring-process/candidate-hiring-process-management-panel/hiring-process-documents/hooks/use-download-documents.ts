import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useParams} from 'next/navigation';
import {useEffect, useState} from 'react';
import {revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {downloadBlob} from '@bloovo/web-core/utils';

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

	const {data, error, isLoading} = useKbFetch<Blob>({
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
