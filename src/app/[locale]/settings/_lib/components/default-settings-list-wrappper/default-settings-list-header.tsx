'use client';

import {Flex, Title} from '@mantine/core';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbButton} from '@bloovo/web-core/ui';

const DefaultSettingsListHeader = ({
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
		<>
			<Flex
				gap={{base: 'md', sm: 'none'}}
				align={{sm: 'center'}}
				direction={{base: 'column', sm: 'row'}}
				justify="space-between"
			>
				<Title order={3}>{t('title')}</Title>
				<Flex direction={{base: 'column', md: 'row'}} gap="sm">
					<DropdownStatusSearch revalidateApiKey={revalidateApiKey} />
					<KbProtectedButton
						requiredPermissions={requiredPermissions}
						allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
					>
						<KbButton
							schema={{
								label: t('add_new_button'),
								fullWidth: false,
								leftSection: <IconPlus size={20} stroke={2} />
							}}
							onClick={onClickAddButton}
						/>
					</KbProtectedButton>
				</Flex>
			</Flex>
			<KbTopSearchPrimaryInput />
		</>
	);
};

export default DefaultSettingsListHeader;
