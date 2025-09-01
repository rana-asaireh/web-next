'use client';

import {Flex, Stack} from '@mantine/core';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbButton} from '@bloovo/web-core/ui';
import AlphabetFilter from '@settings/_lib/components/alphabet-filter/alphabet-filter';

const LookupsListHeader = ({
	revalidateApiKey,
	requiredPermissions,
	withAlphabetFilter = false,
	onClickAddButton,
	t,
	HintComponent
}: {
	revalidateApiKey: string;
	requiredPermissions?: string[];
	withAlphabetFilter?: boolean;
	onClickAddButton?: () => void;
	t: ITranslateFunction;
	HintComponent?: React.ComponentType;
}): React.ReactNode => {
	return (
		<Stack gap="xs">
			<Flex
				gap={{base: 'md', sm: 'none'}}
				align={{sm: 'center'}}
				direction={{base: 'column', sm: 'row'}}
				justify="space-between"
			>
				<KbTopSearchPrimaryInput
					generalConfigs={{
						largeScreenInputWidth: '400px',
						resetButtonVariant: 'light'
					}}
				/>
				<Flex direction={{base: 'column', md: 'row'}} gap="sm">
					<DropdownStatusSearch revalidateApiKey={revalidateApiKey} />
					<KbProtectedButton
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
					</KbProtectedButton>
				</Flex>
			</Flex>
			{withAlphabetFilter && <AlphabetFilter />}
			{HintComponent && <HintComponent />}
		</Stack>
	);
};

export default LookupsListHeader;
