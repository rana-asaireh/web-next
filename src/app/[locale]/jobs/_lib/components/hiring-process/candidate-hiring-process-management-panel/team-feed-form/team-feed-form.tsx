import {Divider, Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import useFeedback from './hooks/use-feedback';
import {getTeamFeedFormSchema} from '@jobs/_lib/utils/hiring-process/schemas/team-feed-form-schema';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbButton, KbInputsRenderer, KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const TeamFeedForm = (): React.ReactNode => {
	const t = useTranslations('team_feed');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const {createFeedback, isLoading} = useFeedback();
	const teamFeedFormSchema = getTeamFeedFormSchema({t});
	const methods = useZodForm<{feedback: string}>({
		inputSchema: [teamFeedFormSchema]
	});

	const postFeedbackButtonSchema: IKbButton = {
		type: 'submit',
		label: t('post'),
		fullWidth: false,
		loading: isLoading,
		disabled: !methods.watch('feedback')
	};

	const postFeedback = (data: {feedback: string}) => {
		const trimmedFeedback = data?.feedback?.trim();

		if (!trimmedFeedback) {
			methods.setValue('feedback', '');

			return;
		}
		createFeedback(trimmedFeedback);
		methods.setValue('feedback', '');
	};

	return (
		<>
			{(hasPermission({
				requiredPermissions: [
					USER_PERMISSIONS.JOB_APPLICATION_TEAM_FEEDS
				]
			}) ||
				isAllowedUserTypeToPerformAction({
					userTypes: [USER_TYPE.ADMIN]
				})) && (
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(postFeedback)}>
						<Stack px="md">
							<KbInputsRenderer
								inputSchema={teamFeedFormSchema}
							/>
						</Stack>
						<Divider my="md" />
						<Flex justify="flex-end" px="md">
							<KbButton schema={postFeedbackButtonSchema} />
						</Flex>
					</form>
				</FormProvider>
			)}
		</>
	);
};

export default TeamFeedForm;
