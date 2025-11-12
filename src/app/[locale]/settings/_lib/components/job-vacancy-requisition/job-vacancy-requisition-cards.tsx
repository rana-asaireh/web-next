import {SimpleGrid, Text} from '@mantine/core';
import {ReactNode} from 'react';
import {REQUISITION_SETTINGS_STRUCTURE_TYPE} from '@settings/_lib/constants/constants';
import JobVacancyRequisitionCard from './job-vacancy-requisition-card';
import {useJobVacancyRequisitionClick} from '@settings/_lib/hooks/job-vacancy-requisition/use-job-vacancy-requisition-click';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';

const JobVacancyRequisitionCards = (): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');
	const {
		opened,
		jobVacancyRequisitionOrgStructureTypeModalSchema,
		loading,
		close,
		handleCardClick,
		handleConfirm,
		handleCancel
	} = useJobVacancyRequisitionClick({t});

	return (
		<>
			<SimpleGrid cols={{base: 1, sm: 2}}>
				{REQUISITION_SETTINGS_STRUCTURE_TYPE.map((item) => (
					<JobVacancyRequisitionCard
						key={item.jobVacancyRequisitionType}
						item={item}
						onClick={() =>
							handleCardClick({
								type: item.jobVacancyRequisitionType
							})
						}
					/>
				))}
			</SimpleGrid>

			<KbModal
				opened={opened}
				modalSchema={jobVacancyRequisitionOrgStructureTypeModalSchema}
				isModalFooterDisabled={loading}
				allowedUserTypes={[]}
				setOpened={close}
				onSubmitClick={handleConfirm}
				onCloseModal={handleCancel}
			>
				<Text>{t('job_requisition_modal_content')}</Text>
			</KbModal>
		</>
	);
};

export default JobVacancyRequisitionCards;
