import {useState} from 'react';
import {useLocale} from 'next-intl';
import {useWatch} from 'react-hook-form';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {jobApplicationsSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/dashboard-job-applications-modal';
import {lastStageStatusSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/dashboard-last-stage-status-modal';
import {IHiringStatusBucket} from '@dashboard/_lib/models/dashboard-hiring-status.interface';
import {IModalActiveState} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import useDashboardLastStageStatus from '@dashboard/_lib//hooks/use-dashboard-last-stage-status';
import useDashboardHiringStatus from './use-dashboard-hiring-status';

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
	const currentStageStatusTemplate = useWatch({name: 'hiring_status_stage_template'});
	const lastStageStatusTemplate = useWatch({name: 'last_stage_status_template'});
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
				...(isCurrent
					? {
							stageKey: bucket.key,
							stageOrder: bucket.order,
							hiring_status_stage_template: currentStageStatusTemplate
						}
					: {
							lastStageKey: bucket.key,
							last_stage_status_template: lastStageStatusTemplate
						})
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
