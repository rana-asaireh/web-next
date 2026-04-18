'use client';

import React from 'react';
import {Card, Grid, GridCol, Group, Box, Stack, Title} from '@mantine/core';
import {KbInputsRenderer, KbNoResult} from '@bloovo/web-core/ui';
import {DashboardHiringStatusSectionProps} from '@dashboard/_lib/models/dashboard-hiring-status.interface';
import {getDashboardHiringStatusTemplateSchema} from '@dashboard/_lib/utils/dashboard-hiring-status-schema';
import DashboardHiringStatusItem from './dashboard-hiring-status-item';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {STAGE_ORDER} from '@dashboard/_lib/constants/dashboard-funnel-analytics.constants';

const DashboardHiringStatusSection = ({
	title,
	fieldName,
	buckets,
	isLoading,
	locale,
	noResultsLabel,
	stageTemplatePlaceholder,
	onBucketClick
}: DashboardHiringStatusSectionProps): React.ReactNode => {
	const templateSchema = getDashboardHiringStatusTemplateSchema({
		fieldName,
		placeholder: stageTemplatePlaceholder,
		locale
	});

	const renderContent = (): React.ReactNode => {
		if (!isLoading && buckets.length > 0) {
			return (
				<Grid>
					{buckets
						.sort((bucketA, bucketB) => bucketA.order - bucketB.order)
						.map((bucket) => {
							const bucketValue = bucket.value?.buckets?.[0];
							const count = bucketValue?.doc_count ?? 0;
							const label =
								getFieldTranslation({field: bucket, locale, translationKey: 'name'}) ||
								(bucketValue?.key ?? bucket.key);

							return (
								<GridCol key={bucket.key} span={{base: 12, sm: 4}}>
									<DashboardHiringStatusItem
										count={count}
										label={label}
										isUnsuccessful={bucket.order === STAGE_ORDER.UNSUCCESSFUL}
										onClick={onBucketClick ? () => onBucketClick(bucket) : undefined}
									/>
								</GridCol>
							);
						})}
				</Grid>
			);
		}
		if (!isLoading) {
			return <KbNoResult label={noResultsLabel} />;
		}

		return (
			<Grid>
				{[...Array(4)].map((_, index) => (
					<GridCol key={index} span={{base: 12, sm: 4}}>
						<DashboardHiringStatusItem count={0} label="" isLoading />
					</GridCol>
				))}
			</Grid>
		);
	};

	return (
		<Stack gap="sm" h="100%">
			<Group justify="space-between" align="center" wrap="nowrap" px={4}>
				<Title order={5} tt="uppercase" fw="500" c="primary">
					{title}
				</Title>
				<Box w={200}>
					<KbInputsRenderer inputSchema={templateSchema} />
				</Box>
			</Group>
			<Card p="md" bg={!!buckets?.length ? 'transparent' : '#fff'} radius="lg" flex={1}>
				{renderContent()}
			</Card>
		</Stack>
	);
};

export default DashboardHiringStatusSection;
