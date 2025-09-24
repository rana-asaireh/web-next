import {Grid, Flex, GridCol} from '@mantine/core';
import {IconPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbButton, TopSearchWrapper, KbButton} from '@bloovo/web-core/ui';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const JobsTopBar = (): React.ReactElement => {
	const t = useTranslations('jobs');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const addNewJobButtonSchema: IKbButton = {
		label: t('add_new_job'),
		fullWidth: false,
		leftSection: <IconPlus size={20} stroke={2} />
	};

	return (
		<TopSearchWrapper>
			<Grid>
				<GridCol span={{base: 'auto', lg: 6}}>
					<KbTopSearchPrimaryInput
						resetConfig={{
							resetAdvanceFilter: true,
							canReset: true
						}}
					/>
				</GridCol>
				{(hasPermission({
					requiredPermissions: [
						USER_PERMISSIONS.JOB_POST_LIST,
						USER_PERMISSIONS.JOB_POST_CREATE
					]
				}) ||
					isAllowedUserTypeToPerformAction({
						userTypes: [USER_TYPE.ADMIN]
					})) && (
					<GridCol span={{base: 'auto', lg: 6}}>
						<Flex justify="flex-end" gap="sm">
							<KbLink href={JOBS_ROUTES.ADD_JOB}>
								<KbButton schema={addNewJobButtonSchema} />
							</KbLink>
						</Flex>
					</GridCol>
				)}
			</Grid>
		</TopSearchWrapper>
	);
};

export default JobsTopBar;
