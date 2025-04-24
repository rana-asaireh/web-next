import {Dispatch, SetStateAction, useEffect, useState} from 'react';
import {useParams} from 'next/navigation';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IInterviewHistoryDoc} from '@jobs/_lib/models/hiring-process/interview.interface';
import {IStage} from '@jobs/_lib/models/stages.interface';
import useJbFetch from '@hooks/use-jb-fetch';
import {mutate} from 'swr';
import {IJbStepperTab} from '@/core/ui/components/jb-stepper/models/stepper-tab.interface';

export const useInterviewHistory = ({
	currentStage,
	activeTab,
	setInterviewCreatedResponse
}: {
	currentStage?: IStage;
	activeTab?: IJbStepperTab;
	setInterviewCreatedResponse?: Dispatch<
		SetStateAction<IInterviewHistoryDoc | null>
	>;
}): {
	interviewHistory: IInterviewHistoryDoc[] | undefined;
	hasActiveInterview: boolean;
	loading: boolean;
	setInterviewHistory: Dispatch<
		SetStateAction<IInterviewHistoryDoc[] | undefined>
	>;
	setHasActiveInterview: Dispatch<SetStateAction<boolean>>;
	reFetchInterviewHistory: () => void;
} => {
	const [interviewHistory, setInterviewHistory] = useState<
		IInterviewHistoryDoc[] | undefined
	>(undefined);
	const [hasActiveInterview, setHasActiveInterview] =
		useState<boolean>(false);
	const params = useParams();
	const applicationId = params?.['application-id'];
	const stageId = activeTab?._id || currentStage?.stage?._id;

	// Construct the fetch URL dynamically based on applicationId and currentStage
	const fetchUrl =
		applicationId && stageId
			? `${HIRING_PROCESS_API_LINKS.INTERVIEW_HISTORY}/${applicationId}?stage=${stageId}`
			: '';

	// Use useJbFetch to fetch interview history
	const {data, error} = useJbFetch<IInterviewHistoryDoc[]>({
		url: fetchUrl,
		shouldHitApi: !!currentStage?.stage._id
	});

	const reFetchInterviewHistory = () => {
		if (mutate)
			mutate(
				`${HIRING_PROCESS_API_LINKS.INTERVIEW_HISTORY}/${applicationId}?stage=${currentStage?.stage._id}`
			);
	};

	// Handle the interview history logic
	useEffect(() => {
		if (data) {
			const activeInterviewExists = data?.some(
				(interview: IInterviewHistoryDoc) => interview.active
			);
			setHasActiveInterview(activeInterviewExists);
			setInterviewHistory(data);
		}

		if (setInterviewCreatedResponse) {
			setInterviewCreatedResponse(null);
		}
	}, [data, setInterviewCreatedResponse]);

	return {
		interviewHistory,
		hasActiveInterview,
		loading: !data && !error,
		setInterviewHistory,
		setHasActiveInterview,
		reFetchInterviewHistory
	};
};
