import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconCirclePlusFilled} from '@tabler/icons-react';
import React from 'react';
import {useScreen} from '@bloovo/web-core/hooks';
import {Box} from '@mantine/core';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_REMINDERS_PERMISSIONS} from '@settings/_lib/permissions/settings.reminders.permissions';

export const RemindersHeaderActions = ({
	handleCreate
}: {
	handleCreate: () => void;
}): React.ReactElement => {
	const t = useTranslations('reminders');
	const {isMediumScreen} = useScreen();

	return (
		<Box w={{base: '100%', md: 'auto'}}>
			<KbProtected
				{...SETTINGS_REMINDERS_PERMISSIONS.canCreateRemindersSettings()}
			>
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
			</KbProtected>
		</Box>
	);
};
