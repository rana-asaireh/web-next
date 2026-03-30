import React from 'react';
import {SETTINGS_SURVEY_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder.permissions';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {IconPlus} from '@tabler/icons-react';
import {useSurveyBuilderLayoutsActions} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-layouts-actions';

const SurveyBuilderLayoutsHeaderActions = (): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {onClickCreateButton} = useSurveyBuilderLayoutsActions();

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			w="100%"
		>
			<Box w={{base: '100%', sm: '50%', md: 166}}>
				<DropdownStatusSearch revalidateApiKey={SURVEY_BUILDER_API_LINKS.GET_ALL_LAYOUTS} name="status" />
			</Box>
			<KbProtected {...SETTINGS_SURVEY_BUILDER_PERMISSIONS.canCreateSurveyBuilderLayout()}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('layout_create_new_button'),
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={onClickCreateButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};

export default SurveyBuilderLayoutsHeaderActions;
