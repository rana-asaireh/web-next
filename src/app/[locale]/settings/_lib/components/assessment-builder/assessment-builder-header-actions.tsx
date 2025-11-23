import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.assessment-builder.permissions';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {ASSESSMENT_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {IconPlus} from '@tabler/icons-react';

export const AssessmentBuilderHeaderActions = ({
	handleCreate
}: {
	handleCreate: () => void;
}): React.ReactElement => {
	const t = useTranslations('assessment_builder');

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
			w="100%"
		>
			<Box flex={1} w={{base: '100%', lg: 'auto'}} miw="100">
				<DropdownStatusSearch
					revalidateApiKey={ASSESSMENT_BUILDER_API_LINKS.GET_ALL}
					name="status"
				/>
			</Box>
			<Box flex={1} w={{base: '100%', lg: 'auto'}}>
				<KbProtected
					{...SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canCreateAssessmentBuilder()}
				>
					<KbButton
						schema={{
							label: t('add_new_button'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={handleCreate}
					/>
				</KbProtected>
			</Box>
		</Flex>
	);
};
