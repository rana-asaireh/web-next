import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.assessment-builder.permissions';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {IconPlus} from '@tabler/icons-react';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';

export const CareerFairEventsListHeaderActions = ({handleCreate}: {handleCreate: () => void}): React.ReactElement => {
	const t = useTranslations('career_fair_events');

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
				miw={100}
			>
				<DropdownStatusSearch
					revalidateApiKey={CAREER_FAIR_EVENTS_API_LINKS.GET_CAREER_FAIR_EVENTS}
					name="status"
				/>
			</Box>
			<KbProtected {...SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canCreateAssessmentBuilder()}>
				<Box w={{base: '100%', lg: 'auto'}}>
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
