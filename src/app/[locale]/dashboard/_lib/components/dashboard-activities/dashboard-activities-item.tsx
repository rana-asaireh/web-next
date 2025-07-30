'use client';

import {IDashboardActivity} from '@dashboard/_lib/models/dashboard-activities.interface';
import {Card, Flex, Group, Stack, Text} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useLocale, useTranslations} from 'next-intl';
import {useDashboardActivitiesItem} from './hooks/use-dashboard-activities-item';
import ProcessLogs from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/process-logs';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {KbButton, KbModal} from '@bloovo/web-core/ui';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const DashboardActivitiesItem = ({
	activity
}: {
	activity: IDashboardActivity;
}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const [opened, {open, close}] = useDisclosure(false);
	const {getActionText} = useDashboardActivitiesItem({activity});
	const logSentence = getActionText();
	const jobTitle = activity?.jobPost?.jobInformation?.jobTitle;
	const fullName = activity?.jobApplication?.jobseeker?.fullName;

	return (
		<>
			<Card bg={LAYOUT_COLORS.LIGHT_COLOR_INFO_BG} p="md" radius="sm">
				<Stack gap="xs">
					<Flex justify="space-between" align="center">
						<Text fw="bold" c={LAYOUT_COLORS.HEADING}>
							{jobTitle}
						</Text>
						<KbButton
							schema={{
								label: t('view_details'),
								variant: 'default',
								fullWidth: false
							}}
							onClick={open}
						></KbButton>
					</Flex>
					<Group gap="xs">
						<Text c={LAYOUT_COLORS.SUB_HEADING}>
							{t('published_on')}
						</Text>
						<Text fw="bold" c={LAYOUT_COLORS.SUB_HEADING}>
							{formatDate({
								dateString: activity?.jobPost?.publishedDate,
								locale: locale as LanguagesAbbreviations
							})}
						</Text>
					</Group>
					<Text c={LAYOUT_COLORS.SUB_HEADING}>{fullName}</Text>
					<Group gap="xs">
						<Text c={LAYOUT_COLORS.SUB_HEADING} fw="bold">
							{t('stage')}
						</Text>
						<Text c={LAYOUT_COLORS.SUB_HEADING}>
							{getFieldTranslation({
								field: activity.stage,
								locale: locale.toUpperCase()
							})}
						</Text>
					</Group>
					<Text c={LAYOUT_COLORS.SUB_HEADING}>{logSentence}</Text>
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
				setOpened={close}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<ProcessLogs
					applicationId={activity?.jobApplication?._id}
					jobTitle={jobTitle}
					fullName={fullName}
				/>
			</KbModal>
		</>
	);
};

export default DashboardActivitiesItem;
