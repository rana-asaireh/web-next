import {Card, Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const RequisitionApprovalFlowItem = ({
	item,
	onClick
}: {
	item: {title: string; isApproverFirst: boolean};
	onClick: () => void;
}): ReactNode => {
	const t = useTranslations('offer_requisition');
	const {title, isApproverFirst} = item;

	return (
		<Card
			radius="lg"
			shadow="xs"
			mih={60}
			withBorder={isApproverFirst}
			style={{
				...(isApproverFirst && {borderColor: 'var(--mantine-primary-color-filled)'}),
				cursor: 'pointer'
			}}
			onClick={onClick}
		>
			<Flex h="100%" align="center">
				<Text>{t(title)}</Text>
			</Flex>
		</Card>
	);
};

export default RequisitionApprovalFlowItem;
