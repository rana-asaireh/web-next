import {Card, Stack, Title, useMantineTheme} from '@mantine/core';
import {IconTransformPoint} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {infoColorsArray} from '@bloovo/web-core/theme';
import useOfferRequisition from '@settings/_lib/hooks/offer-requisition/use-offer-requisition';
import {OfferRequisitionApprovers} from '@settings/_lib/models/offer-requisition.type';

const OfferRequisitionCard = ({
	item,
	type,
	onClick
}: {
	item: {translationKey: string; requisitionType: string};
	type: OfferRequisitionApprovers;
	onClick: () => void;
}): ReactNode => {
	const t = useTranslations('offer_requisition');
	const theme = useMantineTheme();
	const {isInRangeOrgStructure, isAboveRangeOrgStructure} = useOfferRequisition();

	const {translationKey} = item;
	const primaryColor = theme.colors.primary[5];

	// If orgStructure = true → org selected
	// If orgStructure = false → fixed selected
	const highlightOrg = type === 'in_range' ? isInRangeOrgStructure : isAboveRangeOrgStructure;
	const highlightFixed = !highlightOrg;

	const shouldHighlightBorder =
		(item.requisitionType === 'org' && highlightOrg) || (item.requisitionType === 'fixed' && highlightFixed);

	return (
		<Card
			radius="lg"
			shadow="xs"
			mih={200}
			withBorder={shouldHighlightBorder}
			style={{
				borderColor: shouldHighlightBorder ? 'var(--mantine-primary-color-filled)' : undefined,
				cursor: 'pointer'
			}}
			onClick={onClick}
		>
			<Stack justify="center" align="center" h="100%">
				<IconTransformPoint color={primaryColor} />
				<Title order={6} fw={500} c={infoColorsArray[5]}>
					{t(translationKey)}
				</Title>
			</Stack>
		</Card>
	);
};

export default OfferRequisitionCard;
