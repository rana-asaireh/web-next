'use client';

import {Flex} from '@mantine/core';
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
			direction={{base: 'column', xs: 'row'}}
			gap="sm"
			w="100%"
			justify="space-between"
		>
			<DropdownStatusSearch
				revalidateApiKey={revalidateApiKey}
				name="status"
			/>
			<KbProtected
				allowedUserTypes={[]}
				requiredPermissions={
					SETTINGS_INVIEWS_PERMISSIONS.canAddInviewTargetProfiles()
						.requiredPermissions
				}
			>
				<KbButton
					schema={{
						label: t('add_new_button'),
						fullWidth: false,
						size: 'lg',
						leftSection: <IconPlus size={20} stroke={2} />
					}}
					onClick={onClickAddButton}
				/>
			</KbProtected>
		</Flex>
	);
};

export default InviewsTargetProfileListHeader;
