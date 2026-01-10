import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_SURVEY_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder.permissions';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {IconPlus} from '@tabler/icons-react';
import {ISurveyBuilderListHeaderActionsProps} from '@settings/_lib/models/survey-builder.interface';

export const SurveyBuilderListHeaderActions = ({
	handleCreate
}: ISurveyBuilderListHeaderActionsProps): React.ReactElement => {
	const t = useTranslations('survey_builder');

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
				<DropdownStatusSearch revalidateApiKey={SURVEY_BUILDER_API_LINKS.GET_ALL_SURVEYS} name="filter" />
			</Box>
			<KbProtected {...SETTINGS_SURVEY_BUILDER_PERMISSIONS.canCreateSurveyBuilderList()}>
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
						onClick={handleCreate}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
