import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_SURVEY_BUILDER_LIST_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder-list.permissions';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {IconPlus} from '@tabler/icons-react';
import {ISurveyBuilderListHeaderActionsProps} from '@settings/_lib/models/survey-builder-list.interface';

export const SurveyBuilderListHeaderActions = ({
	handleCreate
}: ISurveyBuilderListHeaderActionsProps): React.ReactElement => {
	const t = useTranslations('survey_builder_list');

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
		>
			<Box flex={1} w={{base: '100%', lg: 'auto'}} miw="100">
				<DropdownStatusSearch
					revalidateApiKey={SURVEY_BUILDER_API_LINKS.GET_ALL}
					name="filter"
				/>
			</Box>
			<Box flex={1} w={{base: '100%', lg: 'auto'}}>
				<KbProtected
					{...SETTINGS_SURVEY_BUILDER_LIST_PERMISSIONS.canCreateSurveyBuilderList()}
				>
					<KbButton
						schema={{
							label: t('create_new'),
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
