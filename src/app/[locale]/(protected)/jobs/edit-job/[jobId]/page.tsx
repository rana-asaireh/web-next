import React, {ReactNode, use} from 'react';
import {Container, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import EditJob from '../../_lib/components/submit-job/edit-job';

const Page = (props: {params: Promise<{[key: string]: string}>}): ReactNode => {
	const params = use(props.params);
	const t = useTranslations('jobs');

	return (
		<Container fluid>
			<Title mb="md" order={3}>
				{t('edit_job')}
			</Title>
			<EditJob params={params}></EditJob>
		</Container>
	);
};

export default Page;
