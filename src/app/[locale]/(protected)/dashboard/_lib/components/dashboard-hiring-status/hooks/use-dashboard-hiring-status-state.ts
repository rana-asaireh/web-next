import {useState} from 'react';
import {useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {jobApplicationsSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/job-applications-schema';
import {lastStageStatusSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/last-stage-status-schema';
import {IHiringStatusBucket} from '@dashboard/_lib/models/dashboard-hiring-status.interface';
import {IModalActiveState} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {useDashboardHiringStatus} from './use-dashboard-hiring-status';
import {useDashboardLastStageStatus} from '../../dashboard-last-stage-status/hooks/use-dashboard-last-stage-status';

export const useDashboardHiringStatusState = (): {
	hiringBuckets: IHiringStatusBucket[];
	lastStageBuckets: IHiringStatusBucket[];
	isHiringLoading: boolean;
	isLastStageLoading: boolean;
	modalState: IModalActiveState | null;
	closeModal: () => void;
	handleBucketClick: (bucket: IHiringStatusBucket, type: 'current' | 'last') => void;
	locale: string;
} => {
	const locale = useLocale();
	const {hiringStatusData, isLoading: isHiringLoading} = useDashboardHiringStatus();
	const {lastStageStatusData, isLoading: isLastStageLoading} = useDashboardLastStageStatus();
	const hiringBuckets = hiringStatusData?.stages?.current_stage?.buckets || [];
	const lastStageBuckets = lastStageStatusData?.stages?.last_stage_counts?.buckets || [];
	const [modalState, setModalState] = useState<IModalActiveState | null>(null);
	const closeModal = (): void => setModalState(null);

	const handleBucketClick = (bucket: IHiringStatusBucket, type: 'current' | 'last'): void => {
		const stageLabel =
			getFieldTranslation({field: bucket, locale, translationKey: 'name'}) ||
			bucket.value?.buckets?.[0]?.key ||
			bucket.key;

		const isCurrent = type === 'current';

		setModalState({
			schema: isCurrent ? jobApplicationsSchema : lastStageStatusSchema,
			params: {
				title: stageLabel,
				...(isCurrent ? {stageKey: bucket.key, stageOrder: bucket.order} : {lastStageKey: bucket.key})
			}
		});
	};

	return {
		hiringBuckets,
		lastStageBuckets,
		isHiringLoading,
		isLastStageLoading,
		modalState,
		closeModal,
		handleBucketClick,
		locale
	};
};
