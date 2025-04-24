'use client';

import {IPrimaryFilterWrapper} from '@/core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {ActionIcon, Card, Divider, Group, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import PrimaryFilterWrapper from './primary-filter-wrapper';
import {IconAdjustmentsFilled} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {useEffect} from 'react';
import JbCollapsableContainer from '@core/ui/components/jb-collapsable-container/jb-collapsable-container';
import {useScreen} from '@hooks/use-screen';

/**
 * PrimaryFilterWrapper Component
 *
 * This component is a server-side wrapper for the `JbPrimaryFilter` component.
 * It handles fetching data based on the provided search parameters and filter schema,
 * and passes the data to `JbPrimaryFilter` for rendering.
 *
 * @param {IPrimaryFilterWrapper} props - The props for the component.
 * @param {URLSearchParams} props.searchParams - The search parameters used to generate the query string for the API request.
 * @param {Array} props.filterSchema - The schema defining the filter structure to be used in `JbPrimaryFilter`.
 * @param {string} props.apiLink - The base API link to which the query string is appended for data fetching.
 *
 * @returns {React.ReactNode} A React element that renders the `JbPrimaryFilter` component with the fetched data.
 */

const PrimaryFilterCardWrapper = ({
	searchParams,
	filterSchema,
	apiLink,
	updateOnSubmit
}: IPrimaryFilterWrapper): React.ReactNode => {
	const {isXsSmallScreen} = useScreen();
	const [opened, {toggle, close, open}] = useDisclosure(false);

	useEffect(() => {
		// Collapse container if on mobile and open it on desktop
		if (isXsSmallScreen || isXsSmallScreen === undefined) {
			close();
		} else {
			open();
		}
	}, [isXsSmallScreen]);
	const t = useTranslations('filter');

	return (
		<Card withBorder radius="sm" h="100%" shadow="sm" p="0">
			<Group justify="space-between" p="lg">
				<Title order={6}>{t('advanced_filter')}</Title>
				<ActionIcon
					hiddenFrom="xs"
					variant="filled"
					c="white"
					onClick={toggle}
					size="xl"
				>
					<IconAdjustmentsFilled
						style={{width: '70%', height: '70%'}}
						stroke={1}
					/>
				</ActionIcon>
			</Group>
			<JbCollapsableContainer isCollapsed={opened}>
				<Divider mb="lg" />
				<PrimaryFilterWrapper
					filterSchema={filterSchema}
					searchParams={searchParams}
					apiLink={apiLink}
					updateOnSubmit={updateOnSubmit}
				/>
			</JbCollapsableContainer>
		</Card>
	);
};

export default PrimaryFilterCardWrapper;
