import {Box, Flex, Stack, Text} from '@mantine/core';
import {IDashboardRecruiterGradientBarProps} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';
import {
	getRecruiterBarBgColor,
	getRecruiterBarTextColor,
	getRecruiterBarBorderRadius,
	getJobTitle,
	getStageName
} from '@dashboard/_lib/utils/dashboard-recruitment-conversions';
import {useTranslations} from 'next-intl';
import {useDirection} from '@mantine/core';

const DashboardRecruiterGradientBar = ({
	item,
	locale,
	avgLabel
}: IDashboardRecruiterGradientBarProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const {dir} = useDirection();
	const isRTL = dir === 'rtl';
	const {recruiter, average_days_to_hire, funnel_analysis} = item;
	const jobTitle = getJobTitle({item, locale});

	return (
		<Box>
			<Flex justify="space-between" align="flex-start" mb={8} gap="md">
				<Stack gap={2}>
					<Text fw={700} size="sm" c="misc.5">
						{recruiter?.full_name}
					</Text>
					<Text size="sm" c="misc.5" fw={500}>
						{jobTitle}
					</Text>
				</Stack>
				<Stack gap={2} align="flex-end" miw="fit-content">
					<Text fw={700} size="sm" c="primary.6">
						{Number(average_days_to_hire ?? 0).toFixed(2)} {t('days')}
					</Text>
					<Text size="sm" c="misc.5" fw={500}>
						{avgLabel}
					</Text>
				</Stack>
			</Flex>
			<Flex gap={0}>
				{(funnel_analysis ?? []).map((funnelItem, index) => {
					const stageName = getStageName({funnelItem, locale});
					const isFirst = index === 0;
					const isLast = index === (funnel_analysis ?? []).length - 1;
					const borderRadius = getRecruiterBarBorderRadius({isFirst, isLast, isRTL});

					return (
						<Box
							key={index}
							flex={1}
							px="sm"
							py="md"
							bg={getRecruiterBarBgColor({index})}
							style={{borderRadius}}
						>
							<Text fw={700} size="md" c={getRecruiterBarTextColor({index})} lh={1.3}>
								{funnelItem.count}
							</Text>
							<Text size="sm" c={getRecruiterBarTextColor({index})} lh={1.3} truncate>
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
