'use client';

import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbButton} from '@bloovo/web-core/ui';
import {SETTINGS_INVIEWS_PERMISSIONS} from '@settings/_lib/permissions/settings.inviews.permissions';

const InviewsTargetProfileListHeader = ({
	revalidateApiKey,
	onClickAddButton,
	t
}: {
	revalidateApiKey: string;
	onClickAddButton?: () => void;
	t: ITranslateFunction;
}): React.ReactNode => {
	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			w="100%"
		>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch revalidateApiKey={revalidateApiKey} name="status" />
			</Box>
			<KbProtected {...SETTINGS_INVIEWS_PERMISSIONS.canAddInviewTargetProfiles()}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('add_new_button'),
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={onClickAddButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};

export default InviewsTargetProfileListHeader;
