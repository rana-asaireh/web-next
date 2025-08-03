'use client';

import React, {ReactNode} from 'react';
import {Container, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import AddJob from '../_lib/components/submit-job/add-job';
import {ADD_JOB_PLUGINS, featureFlags} from '@jobs/_lib/use-cases/config';
import {applyPlugins} from '@bloovo/web-core/utils';

const Page = (): ReactNode => {
	const t = useTranslations('jobs');

	//SETUP:: example for plugin you can delete safely after looking
	const AddJobWithPlugins = applyPlugins({
		baseComponent: AddJob,
		plugins: ADD_JOB_PLUGINS,
		flags: featureFlags
	});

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
