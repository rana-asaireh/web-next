'use client';

import {Flex, Stack} from '@mantine/core';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbButton} from '@bloovo/web-core/ui';

const LookupsListHeader = ({
	revalidateApiKey,
	requiredPermissions,
	onClickAddButton,
	t
}: {
	revalidateApiKey: string;
	requiredPermissions?: string[];
	onClickAddButton?: () => void;
	t: ITranslateFunction;
}): React.ReactNode => {
	return (
		<Stack gap="xs">
			<Flex
				gap={{base: 'md', sm: 'none'}}
				align={{lg: 'center'}}
				direction={{base: 'column', lg: 'row'}}
				justify="space-between"
			>
				<Flex direction={{base: 'column', lg: 'row'}} gap="sm">
					<DropdownStatusSearch revalidateApiKey={revalidateApiKey} />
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
			</Flex>
		</Stack>
	);
};

export default LookupsListHeader;
