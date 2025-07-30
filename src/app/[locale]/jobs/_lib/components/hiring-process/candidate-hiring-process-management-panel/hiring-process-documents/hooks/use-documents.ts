import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useParams} from 'next/navigation';
import {IDocument} from '../models/document';

const useDocuments = ({
	jobApplicationId
}: {
	jobApplicationId?: string;
}): {
	data: IDocument[] | undefined;
	isLoading: boolean;
} => {
	const params = useParams();
	const applicationId =
		(params?.['application-id'] as string) || jobApplicationId;
	const {data, isLoading} = useKbFetch<IDocument[]>({
		url: `${HIRING_PROCESS_API_LINKS.GET_DOCUMENTS}?jobApplication=${applicationId}`,
		shouldHitApi: !!applicationId
	});

	return {
		data,
		isLoading
	};
};

export default useDocuments;
