import {useTranslations} from 'next-intl';
import {DYNAMIC_DOCUMENTS_API_LINKS} from '@settings/_lib/constants/api';
import {KbButton} from '@bloovo/web-core/ui';
import {IconCirclePlusFilled} from '@tabler/icons-react';
import React from 'react';
import {useScreen} from '@bloovo/web-core/hooks';
import {Box} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';

export const DynamicDocumentsHeaderActions = ({
	handleCreate
}: {
	handleCreate: () => void;
}): React.ReactElement => {
	const t = useTranslations('dynamic_document');
	const {isMediumScreen} = useScreen();

	return (
		<>
			<Box w="100%">
				<DropdownStatusSearch
					revalidateApiKey={
						DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST
					}
				/>
			</Box>
			<Box w={{base: '100%', md: 'auto'}}>
				<KbButton
					schema={{
						label: t('create_new'),
						leftSection: (
							<IconCirclePlusFilled size={16} stroke={1.5} />
						),
						size: 'lg',
						fullWidth: !!isMediumScreen
					}}
					onClick={handleCreate}
				/>
			</Box>
		</>
	);
};
