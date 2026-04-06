'use client';

import {IDashboardActivity} from '@dashboard/_lib/models/dashboard-activities.interface';
import {Card, Flex, Group, Stack, Text} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useLocale, useTranslations} from 'next-intl';
import ProcessLogs from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/process-logs';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {KbButton, KbModal} from '@bloovo/web-core/ui';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useDashboardActivitiesItem} from './hooks/use-dashboard-activities-item';

const DashboardActivitiesItem = ({activity}: {activity: IDashboardActivity}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const [opened, {open: openModal, close: closeModal}] = useDisclosure(false);
	const {getActionText, getTranslatedComment} = useDashboardActivitiesItem({activity, t, locale});
	const actionText = getActionText();
	const jobPost = activity?.job_application?.job_post;
	const jobTitle = jobPost?.translations?.[locale.toUpperCase()]?.title || jobPost?.basic_details?.title;
	const fullName = activity?.job_application?.jobseeker?.fullName;
	const comments = activity?.comments;

	return (
		<>
			<Card bg="primary.1" p="md" radius="lg">
				<Stack gap="xs">
					<Flex justify="space-between" align="center">
						<Text fw="bold" size="sm" c="dark.9">
							{jobTitle}
						</Text>
						<KbButton
							schema={{
								label: t('view_details'),
								variant: 'light',
								fullWidth: false
							}}
							onClick={openModal}
						></KbButton>
					</Flex>
					<Group gap="xs">
						<Text>{t('published_on')}</Text>
						<Text fw="bold" c="dark.9">
							{formatDate({
								dateString: jobPost?.publishing_date,
								locale: locale as LanguagesAbbreviations
							})}
						</Text>
					</Group>
					<Text c="dark.9">{fullName}</Text>
					<Group gap="xs">
						<Text fw="500">
							{getFieldTranslation({
								field: activity.stage,
								locale: locale.toUpperCase()
							})}
						</Text>
						<Text fw="500">{t('stage')}</Text>
					</Group>
					{actionText ? (
						<Text c="dark.9">{actionText}</Text>
					) : (
						<Text c="dark.9">
							{comments?.comment
								?.map((part) => {
									const cleanPart = part.replace('talent_acquisition.', '');
									// Check if it's a known translation key or starts with the prefix
									const isKey =
										part.startsWith('talent_acquisition.') ||
										[
											'applied',
											'reviewed',
											'shortlisted',
											'shared',
											'interview',
											'test',
											'selected',
											'under_offer',
											'hired',
											'on_boarding',
											'successful',
											'unsuccessful',
											'junk',
											'blacklisted',
											'moved_to',
											'joining_date',
											'is_set',
											'offer'
										].includes(cleanPart.toLowerCase());

									if (isKey) {
										return getTranslatedComment(part);
									}

									return cleanPart;
								})
								.join(' ')}
						</Text>
					)}
				</Stack>
			</Card>
			<KbModal
				modalSchema={{
					size: 'md',
					closeIcon: true,
					withoutFooter: true,
					title: t('process_logs')
				}}
				opened={opened}
				setOpened={closeModal}
				allowedUserTypes={[USER_TYPE.ADMIN]}
			>
				<ProcessLogs applicationId={activity?.job_application?._id} jobTitle={jobTitle} fullName={fullName} />
			</KbModal>
		</>
	);
};

export default DashboardActivitiesItem;
