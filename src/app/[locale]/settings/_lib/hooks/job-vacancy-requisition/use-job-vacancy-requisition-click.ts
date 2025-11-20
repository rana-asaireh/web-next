import {useCallback, useState} from 'react';
import {useRouter} from 'next/navigation';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {REQUISITION_SETTINGS_STRUCTURE_TYPE} from '@settings/_lib/constants/constants';
import {IKbModalSchema, TypeModal} from '@bloovo/web-core/ui';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IUseJobVacancyRequisitionModal} from '@settings/_lib/models/job-vacancy-requisition.interface';
import {JOB_VACANCY_REQUISITION_ROUTES} from '@settings/_lib/constants/routes.constants';
import {JobVacancyRequisitionStructureType} from '@settings/_lib/models/job-vacancy-requisition.type';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

/**
 * Manages modal state and click logic for Job Vacancy Requisition cards.
 */
export const useJobVacancyRequisitionClick = ({
	t
}: {
	t: ITranslateFunction;
}): IUseJobVacancyRequisitionModal => {
	const router = useRouter();
	const [opened, {open, close}] = useDisclosure(false);
	const [loading, setLoading] = useState(false);

	const handleCardClick = useCallback(
		({type}: {type: JobVacancyRequisitionStructureType}) => {
			const isJobVacancyRequisitionFixedType =
				type ===
				REQUISITION_SETTINGS_STRUCTURE_TYPE[1]
					.jobVacancyRequisitionType;

			if (isJobVacancyRequisitionFixedType) {
				// fixed based → navigate directly
				router.push(
					getRouteWithLocale({
						route: `${JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION}/${type}`
					})
				);
			} else {
				// org based → open modal
				open();
			}
		},
		[router, open]
	);

	const handleConfirm = useCallback(() => {
		close();
		router.push(
			getRouteWithLocale({
				route: `${JOB_VACANCY_REQUISITION_ROUTES.JOB_VACANCY_REQUISITION}/org`
			})
		);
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
			message: t('job_vacancy_requisition_approvers_update_message')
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

	const jobVacancyRequisitionOrgStructureTypeModalSchema: IKbModalSchema = {
		title: t('confirmation'),
		type: 'submit' as TypeModal,
		submitLabel: t('yes'),
		closeLabel: t('no')
	};

	return {
		opened,
		jobVacancyRequisitionOrgStructureTypeModalSchema,
		loading,
		open,
		close,
		handleCardClick,
		handleConfirm,
		handleCancel
	};
};
