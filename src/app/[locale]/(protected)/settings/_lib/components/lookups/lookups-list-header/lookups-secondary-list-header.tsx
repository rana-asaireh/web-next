'use client';

import {Box, Flex, Stack, Title} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {KbButton} from '@bloovo/web-core/ui';
import {ILookupsSecondaryHeaderProps} from '@settings/_lib/models/lookups.interface';

const LookupsSecondaryListHeader = ({
	title,
	revalidateApiKey,
	customSearchKey,
	customStatusKey,
	withCreateButton = true,
	requiredPermissions,
	onClickAddButton,
	t
}: ILookupsSecondaryHeaderProps): React.ReactNode => {
	return (
		<Stack p="md">
			<Flex justify="space-between" align="center">
				<Title order={5}>{title}</Title>
				{withCreateButton && (
					<KbProtected requiredPermissions={requiredPermissions?.add}>
						<KbButton
							schema={{
								label: t('add_new_button'),
								fullWidth: false,
								size: 'lg',
								radius: 'md',
								leftSection: <IconPlus size={20} stroke={2} />
							}}
							onClick={onClickAddButton}
						/>
					</KbProtected>
				)}
			</Flex>

			<Flex gap="sm" justify="space-between" wrap={{base: 'wrap', xs: 'nowrap'}} flex="1 1 auto">
				<Box w={{base: '100%'}} maw={{lg: '500px'}} flex="1 1 auto">
					<KbTopSearchPrimaryInput
						customConfigs={{
							customSearchKey
						}}
						resetConfig={{
							keysToRevalidate: [revalidateApiKey],
							canReset: true
						}}
					/>
				</Box>
				<Box
					w={{
						base: '100%',
						sm: '50%',
						md: 166
					}}
				>
					<DropdownStatusSearch
						revalidateApiKey={revalidateApiKey}
						name={customStatusKey || 'record_status'}
					/>
				</Box>
			</Flex>
		</Stack>
	);
};

export default LookupsSecondaryListHeader;
