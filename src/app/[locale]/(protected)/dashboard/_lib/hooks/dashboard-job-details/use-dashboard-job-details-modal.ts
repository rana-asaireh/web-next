'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {getStatModalState} from '@dashboard/_lib/utils/dashboard-job-details';
import {IModalActiveState} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {IUseDashboardJobDetailsModal} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

export const useDashboardJobDetailsModal = (): IUseDashboardJobDetailsModal => {
	const t = useTranslations('dashboard');
	const [modalState, setModalState] = useState<IModalActiveState | null>(null);

	const closeModal = (): void => setModalState(null);

	const handleStatClick = (statId: string): void => {
		const state = getStatModalState({statId, t});
		if (state) setModalState(state);
	};

	return {modalState, closeModal, handleStatClick};
};
