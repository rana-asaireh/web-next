'use client';

import JbButton from '@/core/ui/components/jb-button/jb-button';
import {formatDate} from '@/core/utils/time';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import {IDashboardActivity} from '@dashboard/_lib/models/dashboard-activities.interface';
import {Card, Flex, Group, Stack, Text} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useLocale, useTranslations} from 'next-intl';
import {getNameTranslation} from '@/core/utils/general';
import {useDashboardActivitiesItem} from './hooks/use-dashboard-activities-item';
import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import ProcessLogs from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/process-logs';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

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
						<Text fw="bold" fz="md" c={LAYOUT_COLORS.HEADING}>
							{jobTitle}
						</Text>
						<JbButton
							schema={{
								label: t('view_details'),
								variant: 'default',
								fullWidth: false
							}}
							onClick={open}
						></JbButton>
					</Flex>
					<Group gap="xs">
						<Text c={LAYOUT_COLORS.SUB_HEADING} fz="md">
							{t('published_on')}
						</Text>
						<Text fw="bold" c={LAYOUT_COLORS.SUB_HEADING} fz="md">
							{formatDate({
								dateString: activity?.jobPost?.publishedDate,
								locale: locale as LanguagesAbbreviations
							})}
						</Text>
					</Group>
					<Text c={LAYOUT_COLORS.SUB_HEADING} fz="md">
						{fullName}
					</Text>
					<Group gap="xs">
						<Text c={LAYOUT_COLORS.SUB_HEADING} fw="bold" fz="md">
							{t('stage')}
						</Text>
						<Text c={LAYOUT_COLORS.SUB_HEADING} fz="md">
							{getNameTranslation({
								field: activity.stage,
								locale: locale.toUpperCase()
							})}
						</Text>
					</Group>
					<Text c={LAYOUT_COLORS.SUB_HEADING} fz="md">
						{logSentence}
					</Text>
				</Stack>
			</Card>
			<JbModal
				modalSchema={{
					size: 'md',
					closeIcon: true,
					withoutFooter: true,
					title: t('process_logs')
				}}
				opened={opened}
				setOpened={close}
			>
				<ProcessLogs
					applicationId={activity?.jobApplication?._id}
					jobTitle={jobTitle}
					fullName={fullName}
				/>
			</JbModal>
		</>
	);
};

export default DashboardActivitiesItem;
