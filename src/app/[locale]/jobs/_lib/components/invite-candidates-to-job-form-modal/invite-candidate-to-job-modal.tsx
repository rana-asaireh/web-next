'use client';

import React, {useEffect} from 'react';
import {Box, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import InviteCandidatesToJobForm from './invite-candidates-to-job-form';
import {IInviteCandidatesToJob} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import {FieldValues, FormProvider} from 'react-hook-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {
	IKbModalSchema,
	KbModal,
	KbBlockquoteMessage
} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const InviteCandidateToJobModal: React.FC<{
	opened: boolean;
	setOpened: (opened: boolean) => void;
	onSubmit: ({
		payload,
		t
	}: {
		payload: IInviteCandidatesToJob;
		t: ITranslateFunction;
	}) => void;
	candidateId: string;
	error: Error | null;
	isSubmitted: boolean;
}> = ({opened, setOpened, onSubmit, candidateId, error, isSubmitted}) => {
	const t = useTranslations('search');

	const modalSchema: IKbModalSchema = {
		title: t('select_job_for_invite_candidate'),
		size: 'sm',
		growSubmitButtons: true
	};

	const handleFormSubmit = (data: FieldValues) => {
		onSubmit({
			payload: {
				jobPost: data.jobPost,
				jobseeker: candidateId
			},
			t
		});
	};

	const methods = useZodForm({
		inputSchema: [
			{
				inputType: INPUT_TYPE.SELECT,
				SWRConfig,
				name: 'jobPost',
				label: t('job'),
				placeholder: t('select'),
				validations: [{rule: 'required'}],
				options: []
			}
		]
	});
	useEffect(() => {
		if (opened) {
			methods.reset();
		}
	}, [opened, methods]);

	return (
		<FormProvider {...methods}>
			<KbModal
				modalSchema={modalSchema}
				opened={opened}
				onSubmitClick={methods.handleSubmit(handleFormSubmit)}
				setOpened={setOpened}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<InviteCandidatesToJobForm
					candidatesIds={[candidateId]}
					openedInviteCandidatesModal={opened}
					isSubmitted={isSubmitted}
				/>
				{error?.message && (
					<Box mt="lg">
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</KbBlockquoteMessage>
					</Box>
				)}
			</KbModal>
		</FormProvider>
	);
};

export default InviteCandidateToJobModal;
