import {Grid, Flex, GridCol} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import TopSearchWrapper from '@/core/ui/components/jb-top-shared-bar/top-search-wrapper';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const JobsTopBar = (): React.ReactElement => {
	const t = useTranslations('jobs');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const addNewJobButtonSchema: IJbButton = {
		label: t('add_new_job'),
		fullWidth: false,
		leftSection: <IconPlus size={20} stroke={2} />
	};

	return (
		<TopSearchWrapper>
			<Grid>
				<GridCol span={{base: 'auto', lg: 6}}>
					<TopSearchPrimaryInput />
				</GridCol>
				{(hasPermission({
					requiredPermissions: [
						USER_PERMISSIONS.VIEW_JOBS,
						USER_PERMISSIONS.ADD_JOBS
					]
				}) ||
					isAllowedUserTypeToPerformAction({
						userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
					})) && (
					<GridCol span={{base: 'auto', lg: 6}}>
						<Flex justify="flex-end" gap="sm">
							<JbLink href={JOBS_ROUTES.ADD_JOB}>
								<JbButton schema={addNewJobButtonSchema} />
							</JbLink>
						</Flex>
					</GridCol>
				)}
			</Grid>
		</TopSearchWrapper>
	);
};

export default JobsTopBar;
