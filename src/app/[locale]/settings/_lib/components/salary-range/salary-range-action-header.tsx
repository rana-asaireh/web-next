import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {Box} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import React from 'react';
import {useTranslations} from 'next-intl';

export const SalaryRangeActionHeader = ({onClickAddButton}: {onClickAddButton: () => void}): React.ReactElement => {
	const t = useTranslations('dynamic_document');

	return (
		<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<KbButton
					schema={{
						label: t('create_new'),
						leftSection: <IconPlus size={20} stroke={2} />,
						size: 'lg'
					}}
					onClick={onClickAddButton}
				/>
			</Box>
		</KbProtected>
	);
};
