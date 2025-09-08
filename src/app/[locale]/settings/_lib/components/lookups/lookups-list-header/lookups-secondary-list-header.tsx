'use client';

import {Flex, Stack, Title} from '@mantine/core';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {KbButton} from '@bloovo/web-core/ui';
import {ILookupsSecondaryHeaderProps} from '@settings/_lib/models/lookups.interface';

const LookupsSecondaryListHeader = ({
	title,
	revalidateApiKey,
	requiredPermissions,
	searchKey,
	statusKey,
	onClickAddButton,
	t
}: ILookupsSecondaryHeaderProps): React.ReactNode => {
	return (
		<Stack p="md">
			<Flex justify="space-between" align="center">
				<Title order={5}>{title}</Title>
				<KbProtected
					requiredPermissions={requiredPermissions}
					allowedUserTypes={[USER_TYPE.ADMIN]}
				>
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
			</Flex>

			<Flex gap="sm" align="center">
				<KbTopSearchPrimaryInput
					generalConfigs={{
						largeScreenInputWidth: '250px',
						resetButtonVariant: 'light',
						searchKey
					}}
				/>
				<DropdownStatusSearch
					revalidateApiKey={revalidateApiKey}
					name={statusKey}
				/>
			</Flex>
		</Stack>
	);
};

export default LookupsSecondaryListHeader;
