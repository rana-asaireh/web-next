import {Box, Divider, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import OfferStatusListItem from './offers-status-list-item';
import {IOffer} from '@jobs/_lib/models/hiring-process/offer.interface';

const OffersList = ({offers}: {offers?: IOffer[]}): React.ReactNode => {
	const t = useTranslations('hiring_process');

	return (
		<Stack>
			{offers?.map((offer, index) => {
				return (
					<Box p={0} key={index}>
						<OfferStatusListItem
							offer={offer}
							viewButtonLabel={t('view_offer_letter')}
						/>
						{index !== offers?.length - 1 && <Divider my="md" />}
					</Box>
				);
			})}
		</Stack>
	);
};

export default OffersList;
