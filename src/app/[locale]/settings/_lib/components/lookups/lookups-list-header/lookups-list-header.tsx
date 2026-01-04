'use client';

import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbButton} from '@bloovo/web-core/ui';
import {ILookupPermissions} from '@settings/_lib/models/lookups.interface';

const LookupsListHeader = ({
	revalidateApiKey,
	requiredPermissions,
	onClickAddButton,
	t
}: {
	revalidateApiKey: string;
	requiredPermissions?: ILookupPermissions;
	onClickAddButton?: () => void;
	t: ITranslateFunction;
}): React.ReactNode => {
	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
			w="100%"
		>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch revalidateApiKey={revalidateApiKey} name="record_status" />
			</Box>
			<KbProtected requiredPermissions={requiredPermissions?.add}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('add_new_button'),
							fullWidth: true,
							size: 'lg',
							radius: 'md',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={onClickAddButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};

export default LookupsListHeader;
