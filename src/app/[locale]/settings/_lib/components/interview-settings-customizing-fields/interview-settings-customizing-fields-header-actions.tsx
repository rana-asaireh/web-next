import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.interview-extra-fields.permissions';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {INTERVIEW_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {IconPlus} from '@tabler/icons-react';

export const InterviewSettingsCustomizingFieldsHeaderActions = ({
	handleCreate
}: {
	handleCreate: () => void;
}): React.ReactElement => {
	const t = useTranslations('interview_customizing_fields');

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
		>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch revalidateApiKey={INTERVIEW_EXTRA_FIELDS_API_LINKS.GET_ALL} name="status" />
			</Box>
			<KbProtected
				{...INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS.canViewInterviewSettingsCreateCustomizingField()}
			>
				<Box
					w={{
						base: '100%',
						sm: '50%',
						md: 166
					}}
				>
					<KbButton
						schema={{
							label: t('add_new_button'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={handleCreate}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
