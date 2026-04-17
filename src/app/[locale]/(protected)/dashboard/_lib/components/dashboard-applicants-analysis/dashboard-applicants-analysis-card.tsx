'use client';

import {Card, Text, Box, Progress, Stack, Group, ScrollArea, Flex, Skeleton, Divider} from '@mantine/core';
import {KbNoResult} from '@bloovo/web-core/ui';
import {
	DashboardApplicantsAnalysisCardProps,
	IElasticAggregationBucket
} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import {getAnalysisLabel, getAnalysisPercentage} from '@dashboard/_lib/utils/dashboard-applicants-analysis';
import {useTranslations} from 'next-intl';

const DashboardApplicantsAnalysisCard = ({
	title,
	data,
	total,
	isLoading
}: DashboardApplicantsAnalysisCardProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const buckets: IElasticAggregationBucket[] = data?.buckets || [];

	return (
		<Card shadow="sm" p="0" h="100%">
			<Text size="sm" fw="700" c="dark.9" p="md">
				{title}
			</Text>
			<Divider />
			<Box p="md">
				{!isLoading && buckets.length > 0 ? (
					<ScrollArea.Autosize h={280} offsetScrollbars scrollbarSize={6}>
						<Stack>
							{buckets.map((bucket, index) => {
								const label = getAnalysisLabel({bucket});
								const percentage = getAnalysisPercentage({bucket, total});

								return (
									<Box key={bucket.key ?? `bucket-${index}`}>
										<Group justify="space-between" mb={6}>
											<Text component="span" size="xs" fw={500} maw={180}>
												{label}
											</Text>
											<Text component="span" size="xs" c="dark.9">
												{percentage.toFixed(2)}%
											</Text>
										</Group>
										<Progress value={percentage} color="primary" size="md" radius="sm" />
									</Box>
								);
							})}
						</Stack>
					</ScrollArea.Autosize>
				) : isLoading ? (
					<Stack gap="lg">
						{[...Array(5)].map((_, index) => (
							<Box key={index}>
								<Flex justify="space-between" mb={8}>
									<Skeleton h={12} w="40%" radius="xs" />
									<Skeleton h={12} w="15%" radius="xs" />
								</Flex>
								<Skeleton h={8} w="100%" radius="xl" />
							</Box>
						))}
					</Stack>
				) : (
					<KbNoResult label={t('no_available_data')} />
				)}
			</Box>
		</Card>
	);
};

export default DashboardApplicantsAnalysisCard;
