'use client';

import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Card, Group, Stack, Text} from '@mantine/core';
import {formatDate} from '@/core/utils/time';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {
	formatCountryCityLabel,
	getJobStatusColor
} from '@jobs/_lib/utils/job-card';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import {useLocale, useTranslations} from 'next-intl';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {JOB_STATUS} from '@jobs/_lib/constants/constants';
import JobsAwaitChangesMessage from '@jobs/_lib/components/jobs-await-changes-message/jobs-await-changes-message';
import {getNameTranslation} from '@/core/utils/general';
import JbUserPicture from '@core/ui/components/jb-user-picture/jb-user-picture';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@core/constants/general';

const JobCardBody = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const locale = useLocale();
	const {data} = useJbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});
	const {
		jobInformation,
		jobStatus,
		publishedDate,
		unsavedChanges,
		updatedAt,
		companyLogo,
		companyName
	} = data?.docs?.[index] || {};

	const jobStatusEmployer = getNameTranslation({
		field: jobStatus,
		locale: 'EN'
	});
	const shouldShowAwaitingChangeMessage =
		unsavedChanges &&
		(jobStatusEmployer === JOB_STATUS.PUBLISHED ||
			jobStatusEmployer === JOB_STATUS.EXPIRED);
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const isAllowed = isAllowedUserTypeToPerformAction({
		userTypes: [USER_TYPE.ADMIN]
	});

	return (
		<Group justify="space-between" py="md" wrap="nowrap">
			<Group justify="space-between" wrap="nowrap">
				{isAllowed && (
					<Stack>
						<Card
							p="0"
							w="80px"
							h="80px"
							shadow="none"
							radius="sm"
							withBorder
						>
							<JbUserPicture
								iconSize={80}
								userPictureData={{
									srcImage: companyLogo
								}}
							/>
						</Card>
					</Stack>
				)}
				<Stack align="stretch" gap="sm">
					{companyName && isAllowed && (
						<Group gap="xs">
							<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
								{companyName}
							</Text>
						</Group>
					)}

					<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
						{formatCountryCityLabel({
							country: jobInformation?.country,
							city: jobInformation?.city,
							locale: locale as LanguagesAbbreviations,
							t
						})}
					</Text>
					{publishedDate && (
						<Group gap="xs">
							<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
								{t('posted_on')}:
							</Text>
							<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
								{formatDate({
									dateString: publishedDate || '',
									locale
								})}
							</Text>
						</Group>
					)}
					{shouldShowAwaitingChangeMessage && (
						<Group gap="xs">
							<JobsAwaitChangesMessage
								updatedAt={updatedAt}
								color={LAYOUT_COLORS.INFO_HEADING}
								size="sm"
							></JobsAwaitChangesMessage>
						</Group>
					)}
				</Stack>
			</Group>

			<Text
				size="sm"
				c={getJobStatusColor({
					status:
						getNameTranslation({
							field: jobStatus,
							locale: 'EN'
						}) || ''
				})}
				fw="bold"
			>
				{getNameTranslation({
					field: jobStatus,
					locale: locale.toUpperCase()
				})}
			</Text>
		</Group>
	);
};

export default JobCardBody;
