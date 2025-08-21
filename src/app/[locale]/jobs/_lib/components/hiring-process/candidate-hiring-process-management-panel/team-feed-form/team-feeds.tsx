import {Box, Card, Divider, Stack} from '@mantine/core';
import {useTeamFeeds} from './hooks/use-team-feeds';
import TeamFeedItemDetails from './team-feed-item-details';
import TeamFeedForm from './team-feed-form';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const TeamFeeds = (): React.ReactNode => {
	const {teamFeeds} = useTeamFeeds();
	const {isJobseekerDeleted} = useInternalStages();
	const ComponentWrapper =
		isJobseekerDeleted && !teamFeeds?.length ? Box : Card;
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<ComponentWrapper shadow="sm" radius="sm" px={0}>
			<Stack gap="md" px="md">
				{teamFeeds?.map(({feeds, stage}, teamIndex) => (
					<Stack key={teamIndex}>
						{feeds?.map((feed, feedIndex) => (
							<Box key={feedIndex}>
								<TeamFeedItemDetails
									feed={feed}
									stage={stage}
								/>
							</Box>
						))}
						{teamIndex !== teamFeeds.length - 1 && <Divider />}
					</Stack>
				))}
			</Stack>
			{!isJobseekerDeleted && (
				<>
					{(hasPermission({
						requiredPermissions: [
							USER_PERMISSIONS.JOB_APPLICATION_TEAM_FEEDS
						]
					}) ||
						isAllowedUserTypeToPerformAction({
							userTypes: [USER_TYPE.ADMIN]
						})) && (
						<>{!!teamFeeds?.length && <Divider my="md" />}</>
					)}
					<TeamFeedForm />
				</>
			)}
		</ComponentWrapper>
	);
};

export default TeamFeeds;
