'use client';

import React from 'react';
import {Flex, Text, Box, Divider, Stack} from '@mantine/core';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {IPublicJobHit} from '@jobs/_lib/models/public-job-search.interface';
import {usePublicJobCard} from '@jobs/_lib/hooks/use-public-job-card';
import PublicJobActions from './public-job-actions';
import PublicJobLogo from './public-job-logo';
import PublicJobInfoSection from './public-job-info-section';
import PublicJobSalary from './public-job-salary';

const PublicJobCard = ({
	job,
	layout = 'vertical'
}: {
	job: IPublicJobHit;
	layout?: 'vertical' | 'horizontal';
}): React.ReactNode => {
	const {
		t,
		jobId,
		isApplied,
		isAuthenticated,
		isAllShareOptionsOff,
		logoSrc,
		company,
		title,
		locationText,
		postedOnText,
		closeDateText,
		daysAgoText,
		canDisplayMonthlySalaryRange,
		decodedCurrencyAbbreviation,
		monthlySalaryRange,
		convertedCurrency,
		convertedMonthlySalaryRange
	} = usePublicJobCard({job});

	const commonActionProps = {
		jobId: jobId,
		isApplied: !!isApplied,
		isGuest: !isAuthenticated,
		showShare: !isAllShareOptionsOff,
		labels: {
			applied: t('applied_v2'),
			viewDetails: t('view_job_details'),
			viewAndApply: t('view_and_apply_v2')
		}
	};

	return (
		<>
			{layout === 'horizontal' ? (
				<KbListPrimaryCard schema={{shadow: 'sm', radius: 'lg', withBorder: false}}>
					<Flex align="center" gap="md" justify="space-between" wrap={{base: 'wrap', md: 'nowrap'}}>
						<Flex align="center" gap="md" flex={1}>
							<PublicJobLogo logoSrc={logoSrc} alt={company} isAuthenticated={false} />
							<PublicJobInfoSection
								title={title}
								company={company}
								location={locationText}
								postedOn={postedOnText}
								closesOn={closeDateText}
								showFullDates={false}
								t={t}
							/>
						</Flex>
						<Flex gap="xl" align="center" mt={{base: 'md', md: 0}}>
							<PublicJobActions {...commonActionProps} />
						</Flex>
					</Flex>
				</KbListPrimaryCard>
			) : (
				<KbListPrimaryCard schema={{shadow: 'sm', radius: 'lg', withBorder: false, px: 0}}>
					<Flex justify="space-between" align="flex-start" px="md" mb="md">
						<Stack>
							<PublicJobLogo logoSrc={logoSrc} alt={company} isAuthenticated={true} />
							<PublicJobInfoSection
								title={title}
								company={company}
								location={locationText}
								postedOn={postedOnText}
								closesOn={closeDateText}
								showFullDates={true}
								t={t}
							/>
						</Stack>

						<Stack align="center">
							<Text size="sm" opacity={0.5}>
								{daysAgoText}
							</Text>
						</Stack>
					</Flex>
					<Divider />
					<Box mt="auto" pt="md" px="md">
						<Flex justify="space-between" align="center">
							<PublicJobActions {...commonActionProps} />
							<PublicJobSalary
								canDisplay={canDisplayMonthlySalaryRange}
								currency={decodedCurrencyAbbreviation}
								range={monthlySalaryRange}
								convertedCurrency={convertedCurrency}
								convertedRange={convertedMonthlySalaryRange}
								monthLabel={t('month')}
								notFoundLabel={t('not_found')}
							/>
						</Flex>
					</Box>
				</KbListPrimaryCard>
			)}
		</>
	);
};

export default PublicJobCard;
