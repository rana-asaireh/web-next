import {Card, Stack, Title} from '@mantine/core';
import {IconTransformPoint} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {REQUISITION_SETTINGS_STRUCTURE_TYPE} from '@settings/_lib/constants/constants';

const JobVacancyRequisitionCard = ({
	item,
	onClick
}: {
	item: {translationKey: string; jobVacancyRequisitionType: string};
	onClick: () => void;
}): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');
	const {translationKey, jobVacancyRequisitionType} = item;
	const isOrgStructureJobVacancyRequisition =
		jobVacancyRequisitionType ===
		REQUISITION_SETTINGS_STRUCTURE_TYPE[0].jobVacancyRequisitionType;

	return (
		<Card
			radius="lg"
			shadow="xs"
			mih={200}
			withBorder={isOrgStructureJobVacancyRequisition}
			style={{
				borderColor: isOrgStructureJobVacancyRequisition
					? 'var(--mantine-primary-color-filled)'
					: undefined,
				cursor: 'pointer'
			}}
			onClick={onClick}
		>
			<Stack justify="center" align="center" h="100%">
				<IconTransformPoint />
				<Title order={6} fw={500}>
					{t(translationKey)}
				</Title>
			</Stack>
		</Card>
	);
};

export default JobVacancyRequisitionCard;
