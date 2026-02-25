import {useTranslations} from 'next-intl';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useEvaluationFormLayoutsActions} from './hooks/use-evaluation-form-layouts-actions';
import {SETTINGS_EVALUATION_FORM_PERMISSIONS} from '@settings/_lib/permissions/settings.evaluation-form.permissions';
import {KbButton} from '@bloovo/web-core/ui';

export const EvaluationFormLayoutsHeaderActions = (): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const {onClickCreateButton} = useEvaluationFormLayoutsActions();

	return (
		<Flex gap="sm" w="100%" direction={{base: 'column', xs: 'row'}}>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch revalidateApiKey={EVALUATION_FORM_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST} />
			</Box>
			<KbProtected {...SETTINGS_EVALUATION_FORM_PERMISSIONS.canCreateEvaluationFormLayout()}>
				<Box>
					<KbButton
						schema={{
							label: t('create_new'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={onClickCreateButton}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
