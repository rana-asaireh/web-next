import {
	Divider,
	Flex,
	Stack,
	Tabs,
	TabsList,
	TabsPanel,
	TabsTab
} from '@mantine/core';
import {useTranslations} from 'next-intl';
import HiringProcess from '../hiring-process';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import classes from './styles/candidate-hiring-process-management-panel-tabs.module.css';
import {getProcessLogManagementPanelTabs} from '@jobs/_lib/utils/process-logs';
import JobseekerProfileWrapper from '@users/_lib/components/jobseeker/jobseeker-profile-wrapper';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import TeamFeeds from './team-feed-form/team-feeds';
import Ratings from './ratings/ratings';
import HiringProcessDocuments from './hiring-process-documents/hiring-process-documents';
import {IJbStepperTab} from '@/core/ui/components/jb-stepper/models/stepper-tab.interface';
import HiringProcessLogsWrapper from './process-log/hiring-process-log-wrapper';
import JobseekerProfileNotFound from '@users/_lib/components/jobseeker/jobseeker-profile-not-found';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const CandidateHiringProcessManagementPanel = ({
	activeTab
}: {
	activeTab?: IJbStepperTab;
}): React.ReactNode => {
	const {applicationData, applicant, isJobseekerDeleted} =
		useInternalStages();
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const t = useTranslations('hiring_process');
	const tabStylingProps = {
		p: 'sm',
		c: LAYOUT_COLORS.HEADING,
		classNames: {tab: classes.activeTab}
	};

	const tabsList = getProcessLogManagementPanelTabs({
		t,
		feedsCount: applicationData?.teamFeedsCount,
		ratingsCount: applicationData?.ratingsCount,
		documentsCount: applicationData?.documentsCount
	});
	const visibleTabs = tabsList?.filter(
		({requiredPermissions}) =>
			!requiredPermissions ||
			hasPermission({
				requiredPermissions: requiredPermissions as string[]
			}) ||
			isAllowedUserTypeToPerformAction({
				userTypes: [USER_TYPE.EMPLOYER]
			})
	);

	return (
		<Tabs
			color="transparent"
			radius="xs"
			variant="pills"
			defaultValue="hiring_process"
			keepMounted={false}
			flex={1}
		>
			<Stack h="100%" gap="0">
				<TabsList py="md">
					{visibleTabs?.map(({value, label}, index) => (
						<Flex key={value} h={20} gap={0} align="center">
							<TabsTab value={value} {...tabStylingProps}>
								{label}
							</TabsTab>
							{index !== visibleTabs.length - 1 && (
								<Divider
									size="sm"
									mx="sm"
									color={LAYOUT_COLORS.SUB_HEADING}
									orientation="vertical"
								/>
							)}
						</Flex>
					))}
				</TabsList>

				<TabsPanel h="100%" value="hiring_process">
					<HiringProcess activeTab={activeTab} />
				</TabsPanel>
				<TabsPanel value="profile" h="100%">
					{isJobseekerDeleted ? (
						<JobseekerProfileNotFound />
					) : (
						<JobseekerProfileWrapper
							applicantId={applicant?._id as string}
						></JobseekerProfileWrapper>
					)}
				</TabsPanel>
				<TabsPanel value="process_logs">
					<HiringProcessLogsWrapper />
				</TabsPanel>
				{(isAllowedUserTypeToPerformAction({
					userTypes: [USER_TYPE.EMPLOYER]
				}) ||
					hasPermission({
						requiredPermissions: [USER_PERMISSIONS.VIEW_TEAM_FEEDS]
					})) && (
					<TabsPanel value="team_feeds">
						<TeamFeeds />
					</TabsPanel>
				)}
				{(isAllowedUserTypeToPerformAction({
					userTypes: [USER_TYPE.EMPLOYER]
				}) ||
					hasPermission({
						requiredPermissions: [USER_PERMISSIONS.VIEW_RATINGS]
					})) && (
					<TabsPanel value="rating">
						<Ratings />
					</TabsPanel>
				)}
				<TabsPanel value="documents">
					<HiringProcessDocuments />
				</TabsPanel>
			</Stack>
		</Tabs>
	);
};

export default CandidateHiringProcessManagementPanel;
