import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import {IconPlus} from '@tabler/icons-react';
import {SETTINGS_EVALUATION_FORM_PERMISSIONS} from '@settings/_lib/permissions/settings.evaluation-form.permissions';

export const EvaluationFormListHeader = ({handleCreate}: {handleCreate: () => void}): React.ReactElement => {
	const t = useTranslations('evaluation_form');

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
				<DropdownStatusSearch revalidateApiKey={EVALUATION_FORM_API_LINKS.GET_ALL} name="status" />
			</Box>
			<KbProtected {...SETTINGS_EVALUATION_FORM_PERMISSIONS.canCreateEvaluationFormList()}>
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
