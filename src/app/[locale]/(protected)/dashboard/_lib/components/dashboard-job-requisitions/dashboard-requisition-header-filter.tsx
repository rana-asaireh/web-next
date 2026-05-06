'use client';

import React from 'react';
import {Card, Group, Box, InputLabel} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import useDashboardJobRequisitionsFilter from '@dashboard/_lib/hooks/use-dashboard-job-requisitions-filter';
import {useTranslations} from 'next-intl';

const DashboardRequisitionHeaderFilter = (): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {filterSchema, handleRadioChange, handleJobChange} = useDashboardJobRequisitionsFilter();

	return (
		<Card p="md" w="100%" h="max-content">
			<Group gap="xl" mih="40px">
				<KbInputsRenderer
					inputSchema={filterSchema[0]}
					onInputChange={({inputValue}) => handleRadioChange({inputValue: inputValue as string})}
				/>

				{filterSchema.length > 1 && (
					<Group>
						<InputLabel mb="0">{t('selected_jobs')}</InputLabel>
						<Box w={300}>
							<KbInputsRenderer
								inputSchema={filterSchema[1]}
								onInputChange={({inputValue}) => handleJobChange({inputValue: inputValue as string})}
							/>
						</Box>
					</Group>
				)}
			</Group>
		</Card>
	);
};

export default DashboardRequisitionHeaderFilter;
