'use client';

import {Flex, Text, Box, Divider, Stack} from '@mantine/core';
import React from 'react';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {IPublicJobHit} from '@jobs/_lib/models/public-job-search.interface';
import {usePublicJobCard} from '@jobs/_lib/hooks/use-public-job-card';
import PublicJobActions from './public-job-actions';
import PublicJobInfoSection from './public-job-info-section';
import PublicJobLogo from './public-job-logo';
import PublicJobSalary from './public-job-salary';
import PublicJobScore from './public-job-score';
import PublicJobReferModal from './public-job-refer-modal';
import {usePublicJobReferModal} from '@jobs/_lib/hooks/use-public-job-refer-modal';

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
		shouldShowReferCandidateButton,
		logoSrc,
		company,
		title,
		locationText,
		postedOnText,
		closeDateText,
		score,
		showScore,
		daysAgoText,
		canDisplayMonthlySalaryRange,
		decodedCurrencyAbbreviation,
		monthlySalaryRange,
		convertedCurrency,
		convertedMonthlySalaryRange,
		orgStructureUnitsName
	} = usePublicJobCard({job});

	const {
		opened: openedReferModal,
		open: openReferModal,
		handleClose: closeReferModal
	} = usePublicJobReferModal({jobId, jobTitle: title});

	const commonActionProps = {
		jobId: jobId,
		isApplied: !!isApplied,
		isGuest: !isAuthenticated,
		showShare: !isAllShareOptionsOff,
		showRefer: shouldShowReferCandidateButton,
		onRefer: openReferModal,
		labels: {
			applied: t('applied_v2'),
			viewDetails: t('view_job_details'),
			viewAndApply: t('view_and_apply_v2'),
			refer: t('refer_candidate')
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
								orgStructureUnitsName={orgStructureUnitsName}
								postedOn={postedOnText}
								closesOn={closeDateText}
								showFullDates={false}
								t={t}
							/>
						</Flex>
						<Flex gap="xl" align="center" mt={{base: 'md', md: 0}}>
							<PublicJobScore score={score} showScore={showScore} label={t('matching_score')} />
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
								orgStructureUnitsName={orgStructureUnitsName}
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
							<PublicJobScore score={score} showScore={showScore} label={t('matching_score')} />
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
			<PublicJobReferModal opened={openedReferModal} onClose={closeReferModal} jobId={jobId} jobTitle={title} />
		</>
	);
};

export default PublicJobCard;
