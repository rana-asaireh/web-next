import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {Divider, Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider, useForm} from 'react-hook-form';
import useFeedback from './hooks/use-feedback';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {getTeamFeedFormSchema} from '@jobs/_lib/utils/hiring-process/schemas/team-feed-form-schema';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const TeamFeedForm = (): React.ReactNode => {
	const t = useTranslations('team_feed');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const {createFeedback, isLoading} = useFeedback();
	const teamFeedFormSchema = getTeamFeedFormSchema({t});
	const methods = useForm<{feedback: string}>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: [teamFeedFormSchema]
			})
		)
	});

	const postFeedbackButtonSchema: IJbButton = {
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
				requiredPermissions: [USER_PERMISSIONS.ADD_TEAM_FEEDS]
			}) ||
				isAllowedUserTypeToPerformAction({
					userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
				})) && (
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(postFeedback)}>
						<Stack px="md">
							<JbInputsRenderer
								inputSchema={teamFeedFormSchema}
							/>
						</Stack>
						<Divider my="md" />
						<Flex justify="flex-end" px="md">
							<JbButton schema={postFeedbackButtonSchema} />
						</Flex>
					</form>
				</FormProvider>
			)}
		</>
	);
};

export default TeamFeedForm;
