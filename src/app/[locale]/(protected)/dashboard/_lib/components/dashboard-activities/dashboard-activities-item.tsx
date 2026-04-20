'use client';

import React from 'react';
import {IDashboardActivity} from '@dashboard/_lib/models/dashboard-activities.interface';
import {Card, Flex, Group, Stack, Text} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useLocale, useTranslations} from 'next-intl';
import {IconDownload} from '@tabler/icons-react';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {KbButton} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import DashboardProcessLogs from './dashboard-process-logs';
import {useDashboardProcessLogs} from '@dashboard/_lib/hooks/dashboard-activities/use-dashboard-process-logs';
import {useDashboardProcessLogsDownload} from '@dashboard/_lib/hooks/dashboard-activities/use-dashboard-process-logs-download';
import {useDashboardActivitiesItem} from '@dashboard/_lib/hooks/dashboard-activities/use-dashboard-activities-item';
import {ACTIVITY_TRANSLATION_KEYS} from '@dashboard/_lib/constants/constants';

const DashboardActivitiesItem = ({activity}: {activity: IDashboardActivity}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const [opened, {open: openModal, close: closeModal}] = useDisclosure(false);
	const applicationId = activity?.job_application?._id;
	const jobPost = activity?.job_application?.job_post;
	const jobTitle = jobPost?.translations?.[locale.toUpperCase()]?.title || jobPost?.basic_details?.title;
	const fullName = activity?.job_application?.jobseeker?.fullName;
	const comments = activity?.comments;
	const {getActionText, getTranslatedComment} = useDashboardActivitiesItem({activity, t, locale});
	const actionText = getActionText();
	const {processLogs, isLoading} = useDashboardProcessLogs({applicationId: opened ? applicationId : undefined});
	const {isDownloading, handleDownload} = useDashboardProcessLogsDownload();

	return (
		<>
			<Card bg="primary.1" p="md" radius="lg">
				<Stack gap="xs">
					<Flex justify="space-between" align="center">
						<Text fw="bold" size="sm" c="dark.9">
							{jobTitle}
						</Text>
						<KbButton
							schema={{label: t('view_details'), variant: 'light', fullWidth: false}}
							onClick={openModal}
						/>
					</Flex>
					<Group gap="xs">
						<Text fw="lighter">{t('published_on')}</Text>
						<Text fw="bold" c="dark.9">
							{formatDate({
								dateString: jobPost?.publishing_date,
								locale: locale as LanguagesAbbreviations
							})}
						</Text>
					</Group>
					<Text c="dark.9">{fullName}</Text>
					<Text fw="500">
						{t('at_stage_v2', {
							stageName: getFieldTranslation({field: activity.stage, locale: locale.toUpperCase()})
						})}
					</Text>
					{actionText ? (
						<Text c="dark.9">{actionText}</Text>
					) : (
						<Text c="dark.9">
							{comments?.comment
								?.map((part) => {
									const cleanPart = part.replace('talent_acquisition.', '');
									const isKey =
										(part.startsWith('talent_acquisition.') && !cleanPart.includes(' ')) ||
										ACTIVITY_TRANSLATION_KEYS.includes(cleanPart.toLowerCase());

									return isKey ? getTranslatedComment(part) : cleanPart;
								})
								.join(' ')}
						</Text>
					)}
				</Stack>
			</Card>

			<KbModal
				modalSchema={{size: 'lg', closeIcon: true, withoutFooter: true, title: t('process_logs')}}
				opened={opened}
				setOpened={closeModal}
			>
				<Stack gap="md">
					<Flex justify="flex-end">
						<KbButton
							schema={{
								label: t('download_process_logs'),
								fullWidth: false,
								loading: isDownloading,
								disabled: !processLogs.length,
								leftSection: <IconDownload size={16} />
							}}
							onClick={() => handleDownload(processLogs)}
						/>
					</Flex>
					<DashboardProcessLogs
						processLogs={processLogs}
						isLoading={isLoading}
						fullName={fullName}
						jobTitle={jobTitle}
					/>
				</Stack>
			</KbModal>
		</>
	);
};

export default DashboardActivitiesItem;
