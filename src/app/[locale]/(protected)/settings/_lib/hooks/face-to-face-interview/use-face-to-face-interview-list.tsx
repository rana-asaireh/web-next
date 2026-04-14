import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {IInterviewFaceToFaceResponse} from '@settings/_lib/models/interview-settings-face-to-face.interface';
import {Errors} from '@bloovo/web-core/models';

export const useFaceToFaceInterviewList = (): {
	inputFieldsData?: IInterviewFaceToFaceResponse;
	isLoading: boolean;
	error?: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {
		data: inputFieldsData,
		isLoading,
		error
	} = useKbFetch<IInterviewFaceToFaceResponse>({
		url: `${FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.GET_ALL}?${queryString}`
	});

	return {
		inputFieldsData,
		isLoading,
		error
	};
};
