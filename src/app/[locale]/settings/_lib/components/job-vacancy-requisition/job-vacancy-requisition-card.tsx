import {Card, Stack, Title} from '@mantine/core';
import {IconTransformPoint} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const JobVacancyRequisitionCard = ({
	item,
	onClick
}: {
	item: {translationKey: string; type: string};
	onClick: () => void;
}): ReactNode => {
	const t = useTranslations('job_vacancy_requisition');
	const {translationKey, type} = item;

	return (
		<Card
			radius="lg"
			shadow="xs"
			mih={200}
			withBorder={type === 'org' ? true : false}
			style={{
				borderColor:
					type === 'org'
						? 'var(--mantine-primary-color-filled)'
						: undefined
			}}
		>
			<Stack
				justify="center"
				align="center"
				h="100%"
				style={{cursor: 'pointer'}}
				onClick={onClick}
			>
				<IconTransformPoint />
				<Title order={6} fw={500}>
					{t(translationKey)}
				</Title>
			</Stack>
		</Card>
	);
};

export default JobVacancyRequisitionCard;
