'use client';

import {ReactNode} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {Stack, Breadcrumbs, Anchor, Text} from '@mantine/core';
import Link from 'next/link';
import useDashboardRecruiterConversionsWrapper from '@dashboard/_lib/hooks/use-dashboard-recruiter-conversions-wrapper';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import DashboardRecruiterGradientBar from '@dashboard/_lib/components/dashboard-recruitment-conversions/dashboard-recruiter-gradient-bar';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {IconChevronRight} from '@tabler/icons-react';

const DashboardRecruiterConversionsWrapper = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const {recruitmentConversionsData, isLoadingRecruitmentConversions, page, recruiterConversionsPage, dashboardPage} =
		useDashboardRecruiterConversionsWrapper({
			searchParams
		});

	const {
		totalPages = 0,
		totalDocs = 0,
		docs: recruitmentConversionsList = []
	} = recruitmentConversionsData?.records ?? {};

	return (
		<Stack>
			<Breadcrumbs
				separator={<IconChevronRight fontSize={24} color="var(--mantine-color-secondary-text)" />}
				separatorMargin="0"
			>
				<Anchor component={Link} href={dashboardPage} c="secondary" tt="uppercase">
					{t('dashboard')}
				</Anchor>
				<Text c="primary" tt="uppercase">
					{t('recruitment_conversions')}
				</Text>
			</Breadcrumbs>

			<KbPrimaryListLayout
				headerSecondaryChildren={null}
				page={page}
				pages={totalPages}
				isLoading={isLoadingRecruitmentConversions}
				totalDocs={totalDocs}
				numberOfCards={10}
				searchResetConfig={{
					canReset: true,
					redirectionPath: recruiterConversionsPage
				}}
			>
				<Stack>
					{recruitmentConversionsList?.map((item, index) => (
						<KbListPrimaryCard key={index}>
							<DashboardRecruiterGradientBar
								key={index}
								item={item}
								locale={locale}
								avgLabel={t('average_time_to_hire')}
							/>
						</KbListPrimaryCard>
					))}
				</Stack>
			</KbPrimaryListLayout>
		</Stack>
	);
};

export default DashboardRecruiterConversionsWrapper;
