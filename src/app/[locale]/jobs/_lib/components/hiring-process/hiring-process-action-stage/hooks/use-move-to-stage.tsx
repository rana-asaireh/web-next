import {useMemo, useState} from 'react';
import {useLocale} from 'next-intl';
import {LANGUAGES} from '@/core/models/core.type';
import {IStage, IStageClone} from '@jobs/_lib/models/stages.interface';
import {STAGES_ORDER} from '@jobs/_lib/constants/constants';
import {ITranslations} from '@core/ui/components/models/translation.interface';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {useProcessLogs} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/hooks/use-process-logs';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {revalidateProcessLogs} from '@jobs/_lib/utils/hiring-process/offer';
import {
	revalidateApplication,
	revalidateApplicationsListByKey
} from '@jobs/_lib/utils/applications';
import {revalidateJobPost} from '@jobs/_lib/utils/jobs';

const useMoveToStage = (): {
	openMoveToStageModal: boolean;
	nextStageName: string;
	loading: boolean;
	error: Error | null;
	setOpenMoveToStageModal: (opened: boolean) => void;
	handleSubmitMoveToStage: ({
		data,
		isUnsuccessfulStage
	}: {
		data: {notifyCandidate: boolean};
		isUnsuccessfulStage: boolean;
	}) => Promise<void>;
	getUnsuccessfulStage: () => {stage: IStageClone | undefined; name: string};
} => {
	const {stagesClone, currentStage} = useInternalStages();
	const {jobPost, applicationId} = useInternalStages();

	useProcessLogs({applicationId: applicationId as string});

	const locale = useLocale().toUpperCase() as LANGUAGES;
	const currentStageIndex = useMemo(() => {
		return stagesClone?.findIndex(
			(stage) => stage._id === currentStage?.stage._id
		);
	}, [currentStage, stagesClone]);
	const nextStage =
		currentStageIndex && currentStageIndex !== -1
			? stagesClone?.[currentStageIndex + 1]
			: undefined;

	const nextStageName =
		(nextStage?.translations as ITranslations)?.[locale]?.name ?? '';
	const [openMoveToStageModal, setOpenMoveToStageModal] = useState(false);

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const handleSubmitMoveToStage = async ({
		data,
		isUnsuccessfulStage
	}: {
		data: {notifyCandidate: boolean};
		isUnsuccessfulStage: boolean;
	}) => {
		handleMoveToStage({
			data,
			stageId: isUnsuccessfulStage
				? getUnsuccessfulStage().stage?._id
				: nextStage?._id
		});
	};

	const getUnsuccessfulStage = (): {
		stage: IStageClone | undefined;
		name: string;
	} => {
		const unsuccessfulStage = stagesClone?.find(
			(stage) => stage.order === STAGES_ORDER.UNSUCCESSFUL
		);

		return {
			stage: unsuccessfulStage,
			name:
				(unsuccessfulStage?.translations as ITranslations)?.[locale]
					?.name ?? ''
		};
	};

	const handleMoveToStage = async ({
		data,
		stageId
	}: {
		data: {notifyCandidate: boolean};
		stageId?: string;
	}) => {
		try {
			setLoading(true);
			setError(null);

			await jbFetch<IStage>(
				JOBS_API_LINKS.MOVE_TO_NEXT_STAGE.replace(
					'{id}',
					(applicationId as string) ?? ''
				),
				{
					method: 'PUT',
					payload: {
						stage: stageId,
						notifyCandidate: data.notifyCandidate
					}
				}
			);

			revalidateApplicationsListByKey({
				jobPostId: jobPost?._id || '',
				stageId: currentStage?.stage._id || ''
			});

			revalidateJobPost({jobPost});
			revalidateApplication({applicationId: applicationId as string});

			revalidateProcessLogs({applicationId: applicationId as string});

			setOpenMoveToStageModal(false);
		} catch (err) {
			setError(err as Error);
		} finally {
			setLoading(false);
		}
	};

	return {
		openMoveToStageModal,
		nextStageName,
		loading,
		error,
		setOpenMoveToStageModal,
		handleSubmitMoveToStage,
		getUnsuccessfulStage
	};
};

export default useMoveToStage;
