'use client';

import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Card, Group, Stack, Text} from '@mantine/core';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {
	formatCountryCityLabel,
	getJobStatusColor
} from '@jobs/_lib/utils/job-card';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import {useLocale, useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOB_STATUS} from '@jobs/_lib/constants/constants';
import JobsAwaitChangesMessage from '@jobs/_lib/components/jobs-await-changes-message/jobs-await-changes-message';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	LANGUAGES_ABBREVIATION,
	LanguagesAbbreviations
} from '@bloovo/web-core/models';
import {KbUserPicture} from '@bloovo/web-core/ui';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import useCompanyData from '@users/_lib/hooks/use-company-data';

const JobCardBody = ({
	index,
	queryString
}: {
	index: number;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const {data} = useKbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});
	const {
		jobInformation,
		jobStatus,
		publishedDate,
		unsavedChanges,
		updatedAt,
		companyLogo,
		companyTranslations
	} = data?.docs?.[index] || {};

	const {getTranslatedCompanyName} = useCompanyData();
	const companyName = getTranslatedCompanyName({
		companyName: companyTranslations
	});
	const jobStatusEmployer = getFieldTranslation({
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
							<KbUserPicture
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
						getFieldTranslation({
							field: jobStatus,
							locale: 'EN'
						}) || ''
				})}
				fw="bold"
			>
				{getFieldTranslation({
					field: jobStatus,
					locale: locale.toUpperCase()
				})}
			</Text>
		</Group>
	);
};

export default JobCardBody;
