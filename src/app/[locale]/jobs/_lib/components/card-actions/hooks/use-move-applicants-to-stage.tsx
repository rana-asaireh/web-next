import {useEffect, useState} from 'react';
import {IStage, IStageClone} from '@jobs/_lib/models/stages.interface';
import {
	HIRING_PROCESS_API_LINKS,
	JOBS_API_LINKS
} from '@jobs/_lib/constants/apis';
import {useParams} from 'next/navigation';
import {useJobs} from '@jobs/_lib/hooks/use-jobs';
import {STAGES_ORDER} from '@jobs/_lib/constants/constants';
import {IJobDoc} from '@jobs/_lib/models/job-doc';
import {revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {useLocale} from 'next-intl';
import {revalidateJobPost} from '@jobs/_lib/utils/jobs';
import {revalidateApplicationsList} from '@jobs/_lib/utils/applications';
import {
	IHandleSubmitMoveToApplicantsStage,
	IMoveToApplicantsStage,
	ITheStageToMoveInto,
	IRevalidateMoveToApplicantsStage
} from '@jobs/_lib/components/card-actions/models/move-applicants-to-stage.interface';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslations} from '@bloovo/web-core/ui';
import {kbFetch} from '@bloovo/web-core/utils';

const useMoveApplicantsToStage = ({
	currentStage,
	applicationId
}: IMoveToApplicantsStage): {
	loading: boolean;
	error: Error | null;
	theStageToMoveInto?: ITheStageToMoveInto;
	openMoveApplicantsToStageModal: boolean;
	setMoveApplicantsToStageModal: (opened: boolean) => void;
	handleSubmitMoveApplicantsToStage: ({
		notifyCandidate,
		stageId
	}: IHandleSubmitMoveToApplicantsStage) => Promise<void>;
} => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const params = useParams();
	const jobId = params?.['jobId'] as string;
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const {jobPostData} = useJobs({jobPostId: jobId});
	const [theStageToMoveInto, setTheStageToMoveInto] =
		useState<ITheStageToMoveInto>();
	const [openMoveApplicantsToStageModal, setMoveApplicantsToStageModal] =
		useState(false);

	useEffect(() => {
		if (!!currentStage && !!applicationId && jobPostData) {
			const stages = getNextAndUnsuccessfulStages(
				currentStage,
				jobPostData
			);
			setTheStageToMoveInto(stages);
		}
	}, [currentStage, applicationId, jobPostData]);

	const getCurrentStageIndex = ({
		currentStage,
		jobPostData
	}: {
		currentStage: IStage | undefined;
		jobPostData: IJobDoc | null;
	}): number => {
		return (
			jobPostData?.stagesClone?.findIndex(
				(stage) => stage._id === currentStage?.stage._id
			) ?? -1
		);
	};

	const isValidNextStage = ({
		currentIndex,
		jobPostData
	}: {
		currentIndex: number;
		jobPostData: IJobDoc | null;
	}): boolean => {
		return (
			currentIndex >= 0 &&
			currentIndex < (jobPostData?.stagesClone?.length ?? 0) - 1
		);
	};

	const getNextStage = ({
		hasValidNextStage,
		jobPostData,
		currentIndex
	}: {
		jobPostData: IJobDoc | null;
		hasValidNextStage: boolean;
		currentIndex: number;
	}): IStageClone | undefined => {
		return hasValidNextStage
			? jobPostData?.stagesClone?.[currentIndex + 1]
			: undefined;
	};

	const getUnsuccessfulStage = ({
		jobPostData
	}: {
		jobPostData: IJobDoc | null;
	}): IStageClone | undefined => {
		return jobPostData?.stagesClone
			? jobPostData?.stagesClone?.find(
				(stage) => stage.order === STAGES_ORDER.UNSUCCESSFUL
			)
			: undefined;
	};

	const getStageName = ({
		stage
	}: {
		stage: IStageClone | undefined;
	}): string => {
		return (
			(stage?.translations as ITranslations)?.[locale]?.name ||
			stage?.name ||
			''
		);
	};

	const getNextAndUnsuccessfulStages = (
		currentStage: IStage | undefined,
		jobPostData: IJobDoc | null
	): ITheStageToMoveInto => {
		const currentIndex = getCurrentStageIndex({currentStage, jobPostData});
		const hasValidNextStage = isValidNextStage({currentIndex, jobPostData});
		const nextStage = getNextStage({
			jobPostData,
			hasValidNextStage,
			currentIndex
		});
		const unsuccessfulStage = getUnsuccessfulStage({jobPostData});
		const nextStageName = getStageName({stage: nextStage});
		const unsuccessfulStageName = getStageName({stage: unsuccessfulStage});

		return {
			nextStage: {name: nextStageName, _id: nextStage?._id || ''},
			unsuccessfulStage: {
				name: unsuccessfulStageName || '',
				_id: unsuccessfulStage?._id || ''
			}
		};
	};

	const revalidateMoveToUnsuccessfulStage = ({
		applicationId,
		jobPost,
		stageId = ''
	}: IRevalidateMoveToApplicantsStage): void => {
		revalidateByExactMatchApiKeys({
			keysToRevalidate: [
				`${JOBS_API_LINKS.GET_JOB_APPLICATION_BY_ID}`.replace(
					'{id}',
					applicationId as string
				),
				`${HIRING_PROCESS_API_LINKS.PROCESS_LOGS}`.replace(
					'{application-id}',
					applicationId
				)
			]
		});
		revalidateApplicationsList({
			jobPostId: jobPost?._id || '',
			stageId: stageId || ''
		});
		revalidateJobPost({jobPost});
	};

	const handleSubmitMoveApplicantsToStage = async ({
		notifyCandidate,
		stageId
	}: IHandleSubmitMoveToApplicantsStage) => {
		try {
			setLoading(true);
			resetErrors();
			await kbFetch<IStage>(
				JOBS_API_LINKS.MOVE_TO_NEXT_STAGE.replace(
					'{id}',
					applicationId || ''
				),
				{
					method: 'PUT',
					payload: {
						stage: stageId,
						notifyCandidate: notifyCandidate
					}
				}
			);
			revalidateMoveToUnsuccessfulStage({
				jobPost: jobPostData,
				stageId: currentStage?.stage._id,
				applicationId: applicationId as string
			});
			setMoveApplicantsToStageModal(false);
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setLoading(false);
		}
	};

	const toggleMoveToStageModal = (opened: boolean) => {
		setMoveApplicantsToStageModal(opened);
		if (!opened) {
			resetErrors();
		}
	};

	return {
		loading,
		theStageToMoveInto,
		error,
		openMoveApplicantsToStageModal,
		setMoveApplicantsToStageModal: toggleMoveToStageModal,
		handleSubmitMoveApplicantsToStage
	};
};

export default useMoveApplicantsToStage;
