import React, {ReactNode} from 'react';
import {Container, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import AddJob from '../_lib/components/submit-job/add-job';

const Page = (): ReactNode => {
	const t = useTranslations('jobs');

	return (
		<Container fluid>
			<Title mb="md" order={3}>
				{t('add_a_new_job')}
			</Title>
			<AddJob></AddJob>
		</Container>
	);
};

export default Page;
