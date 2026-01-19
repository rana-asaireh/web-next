import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {EVALUATION_FORM_LAYOUTS_API_LINKS} from '@settings/_lib/constants/api';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.builder.permissions';
import {useEvaluationFormLayouts} from './hooks/use-evaluation-form-layouts';

export const EvaluationFormLayoutsHeaderActions = (): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const {handleCreateLayout} = useEvaluationFormLayouts();

	return (
		<Flex gap="sm" w="100%" direction={{base: 'column', xs: 'row'}}>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch
					revalidateApiKey={EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST}
					name="status"
				/>
			</Box>
			<KbProtected {...SETTINGS_BUILDER_PERMISSIONS.canCreateEvaluationFormLayout()}>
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
						onClick={handleCreateLayout}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
