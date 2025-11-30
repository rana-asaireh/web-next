import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {IconPlus} from '@tabler/icons-react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

export const OfferLetterHeaderActions = ({
	onClickCreateButton
}: {
	onClickCreateButton: () => void;
}): React.ReactElement => {
	const t = useTranslations('offer_letter');

	return (
		<Flex gap="sm" w="100%" direction={{base: 'column', xs: 'row'}}>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch revalidateApiKey={OFFER_API_LINKS.OFFER_LETTERS_LIST} name={'status'} />
			</Box>
			<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateOffersLetterSettings()}>
				<Box
					w={{
						base: '100%',
						sm: '50%',
						md: 166
					}}
				>
					<KbButton
						onClick={onClickCreateButton}
						schema={{
							label: t('create_new'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
