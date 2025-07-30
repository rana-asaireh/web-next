'use client';

import React, {ReactNode} from 'react';
import {Container, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import AddJob from '../_lib/components/submit-job/add-job';
import {applyPlugins} from '@core-adapter/_lib/utils/pluginManager/pluginManager';
import {ADD_JOB_PLUGINS, featureFlags} from '@jobs/_lib/use-cases/config';

const Page = (): ReactNode => {
	const t = useTranslations('jobs');

	//SETUP:: example for plugin you can delete safely after looking
	const AddJobWithPlugins = applyPlugins(
		AddJob,
		ADD_JOB_PLUGINS,
		featureFlags
	);

	return (
		<Container fluid>
			<Title mb="md" order={3}>
				{t('add_a_new_job')}
			</Title>
			<AddJobWithPlugins></AddJobWithPlugins>
		</Container>
	);
};

export default Page;
