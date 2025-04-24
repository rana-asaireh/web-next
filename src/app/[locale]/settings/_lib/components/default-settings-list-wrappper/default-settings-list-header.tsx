'use client';

import JbButton from '@/core/ui/components/jb-button/jb-button';
import {Flex, Title} from '@mantine/core';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {IconPlus} from '@tabler/icons-react';
import {USER_TYPE} from '@/core/constants/general';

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
					<JbButton
						schema={{
							label: t('add_new_button'),
							fullWidth: false,
							leftSection: <IconPlus size={20} stroke={2} />,
							requiredPermissions,
							allowedUserTypes: [
								USER_TYPE.EMPLOYER,
								USER_TYPE.ADMIN
							]
						}}
						onClick={onClickAddButton}
					/>
				</Flex>
			</Flex>
			<TopSearchPrimaryInput />
		</>
	);
};

export default DefaultSettingsListHeader;
