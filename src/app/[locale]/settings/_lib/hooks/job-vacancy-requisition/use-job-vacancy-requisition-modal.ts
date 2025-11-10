'use client';

import {useCallback, useState} from 'react';
import {useRouter} from 'next/navigation';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {REQUISITION_SETTINGS_STRUCTURE_TYPE} from '@settings/_lib/constants/constants';
import {IKbModalSchema, TypeModal} from '@bloovo/web-core/ui';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUseJobVacancyRequisitionModal} from '@settings/_lib/models/job-vacancy-requisition.interface';

/**
 * Manages modal state and click logic for Job Vacancy Requisition cards.
 */
export const useJobVacancyRequisitionModal = ({
	t
}: {
	t: ITranslateFunction;
}): IUseJobVacancyRequisitionModal => {
	const router = useRouter();
	const [opened, {open, close}] = useDisclosure(false);
	const [loading, setLoading] = useState(false);

	const handleCardClick = useCallback(
		({type}: {type: string}) => {
			if (type === REQUISITION_SETTINGS_STRUCTURE_TYPE[1].type) {
				// fixed based → navigate directly
				router.push(`/settings/job-vacancy-requisition/${type}`);
			} else {
				// org based → open modal
				open();
			}
		},
		[router, open]
	);

	const handleConfirm = useCallback(() => {
		close();
		router.push(`/settings/job-vacancy-requisition/org`);
	}, [router, close]);

	const handleCancel = useCallback(async () => {
		close();
		await handleSubmitJobVacancyRequisitionApprovers({
			payload: {
				final_approvers: [],
				org_structure: true
			}
		});
		showSuccessToast({
			message: 'Requisition structure updated successfully'
		});
	}, [close]);

	const handleSubmitJobVacancyRequisitionApprovers = async ({
		payload
	}: {
		payload: unknown;
	}): Promise<void> => {
		setLoading(true);
		try {
			await kbFetch(
				JOB_VACANCY_REQUISITION_API_LINKS.JOB_VACANCY_REQUISITION_UPDATE,
				{
					method: 'PUT',
					payload
				}
			);
		} finally {
			setLoading(false);
		}
	};

	const modalSchema: IKbModalSchema = {
		title: t('confirmation'),
		type: 'submit' as TypeModal,
		submitLabel: t('yes'),
		closeLabel: t('no')
	};

	return {
		opened,
		modalSchema,
		loading,
		open,
		close,
		handleCardClick,
		handleConfirm,
		handleCancel
	};
};
