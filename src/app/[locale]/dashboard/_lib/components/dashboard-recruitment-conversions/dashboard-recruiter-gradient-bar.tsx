'use client';

import {Box, Flex, Stack, Text} from '@mantine/core';
import {DashboardRecruiterGradientBarProps} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';
import {
	getRecruiterBarBgColor,
	getRecruiterBarTextColor
} from '@dashboard/_lib/utils/dashboard-recruitment-conversions';
import {useTranslations} from 'next-intl';
import {useDirection} from '@mantine/core';

const DashboardRecruiterGradientBar = ({
	item,
	locale,
	avgLabel
}: DashboardRecruiterGradientBarProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {dir} = useDirection();
	const isRTL = dir === 'rtl';
	const jobTitle =
		item.job_post?.translations?.[locale.toUpperCase()]?.title || item.job_post?.basic_details?.title || '';

	return (
		<Box>
			<Flex justify="space-between" align="flex-start" mb={4}>
				<Stack gap={2}>
					<Text fw={700} size="sm" c="dark.8">
						{item.recruiter?.full_name}
					</Text>
					<Text size="xs" c="primary.6" fw={600}>
						{jobTitle}
					</Text>
				</Stack>
				<Stack gap={2} align="flex-end">
					<Text fw={700} size="sm" c="primary.6">
						{Number(item.average_days_to_hire ?? 0).toFixed(2)} {t('days')}
					</Text>
					<Text size="xs" c="dark.4">
						{avgLabel}
					</Text>
				</Stack>
			</Flex>
			<Flex gap={0}>
				{(item.funnel_analysis ?? []).map((funnelItem, index) => {
					const stageName =
						funnelItem.stage?.translations?.[locale.toUpperCase()]?.name || funnelItem.stage?.name || '';
					const isFirst = index === 0;
					const isLast = index === (item.funnel_analysis ?? []).length - 1;
					const borderRadius = isFirst
						? isRTL
							? '0 6px 6px 0'
							: '6px 0 0 6px'
						: isLast
							? isRTL
								? '6px 0 0 6px'
								: '0 6px 6px 0'
							: '0';

					return (
						<Box
							key={index}
							flex={1}
							px="xs"
							py="sm"
							style={{
								background: getRecruiterBarBgColor({index}),
								borderRadius
							}}
						>
							<Text fw={700} size="xs" style={{color: getRecruiterBarTextColor({index})}} lh={1.3}>
								{funnelItem.count}
							</Text>
							<Text size="xs" style={{color: getRecruiterBarTextColor({index})}} lh={1.3} truncate>
								{stageName}
							</Text>
						</Box>
					);
				})}
			</Flex>
		</Box>
	);
};

export default DashboardRecruiterGradientBar;
