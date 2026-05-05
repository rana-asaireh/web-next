import React from 'react';
import {Card, Grid, Group, Box, Stack, Title} from '@mantine/core';
import {KbInputsRenderer, KbNoResult} from '@bloovo/web-core/ui';
import {IDashboardHiringStatusSectionProps} from '@dashboard/_lib/models/dashboard-hiring-status.interface';
import {getDashboardHiringStatusTemplateSchema} from '@dashboard/_lib/utils/dashboard-hiring-status-schema';
import DashboardHiringStatusItem from './dashboard-hiring-status-item';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {STAGES_ORDER} from '@jobs/_lib/constants/constants';

const DashboardHiringStatusSection = ({
	title,
	fieldName,
	buckets,
	isLoading,
	locale,
	noResultsLabel,
	stageTemplatePlaceholder,
	onBucketClick
}: IDashboardHiringStatusSectionProps): React.ReactNode => {
	const templateSchema = getDashboardHiringStatusTemplateSchema({
		fieldName,
		placeholder: stageTemplatePlaceholder,
		locale
	});
	const bucketsLength = buckets?.length;

	const renderContent = (): React.ReactNode => {
		if (!isLoading && !!bucketsLength) {
			return (
				<Grid>
					{buckets.map((bucket) => {
						const bucketValue = bucket.value?.buckets?.[0];
						const count = bucketValue?.doc_count ?? 0;
						const label =
							getFieldTranslation({field: bucket, locale, translationKey: 'name'}) ||
							(bucketValue?.key ?? bucket.key);

						return (
							<Grid.Col key={bucket.key} span={{base: 12, sm: 4}}>
								<DashboardHiringStatusItem
									count={count}
									label={label}
									isUnsuccessful={bucket.order === STAGES_ORDER.UNSUCCESSFUL}
									isSuccessful={bucket.order === STAGES_ORDER.SUCCESSFUL}
									onClick={onBucketClick ? () => onBucketClick(bucket) : undefined}
								/>
							</Grid.Col>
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
					<Grid.Col key={index} span={{base: 12, sm: 4}}>
						<DashboardHiringStatusItem count={0} label="" isLoading />
					</Grid.Col>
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
			<Card p={!bucketsLength ? 'md' : '0'} bg={!!bucketsLength ? 'transparent' : '#fff'} radius="lg" flex={1}>
				{renderContent()}
			</Card>
		</Stack>
	);
};

export default DashboardHiringStatusSection;
