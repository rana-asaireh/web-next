'use client';

import React, {useEffect} from 'react';
import {Box, Text} from '@mantine/core';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import {IJbModalSchema} from '@core/ui/components/jb-modal/models/jb-modal.interface';
import {useTranslations} from 'next-intl';
import InviteCandidatesToJobForm from './invite-candidates-to-job-form';
import {IInviteCandidatesToJob} from '@jobs/_lib/models/invite-candidates-to-job.interface';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@core/utils/validations/schema-validations/form-schema.validation';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import JbBlockquoteMessage from '@core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {ITranslateFunction} from '@/core/models/translation.interface';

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

	const modalSchema: IJbModalSchema = {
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

	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: [
					{
						inputType: INPUT_TYPE.SELECT,
						name: 'jobPost',
						label: t('job'),
						placeholder: t('select'),
						validations: [{rule: 'required'}],
						options: []
					}
				]
			})
		)
	});
	useEffect(() => {
		if (opened) {
			methods.reset();
		}
	}, [opened, methods]);

	return (
		<FormProvider {...methods}>
			<JbModal
				modalSchema={modalSchema}
				opened={opened}
				onSubmitClick={methods.handleSubmit(handleFormSubmit)}
				setOpened={setOpened}
			>
				<InviteCandidatesToJobForm
					candidatesIds={[candidateId]}
					openedInviteCandidatesModal={opened}
					isSubmitted={isSubmitted}
				/>
				{error?.message && (
					<Box mt="lg">
						<JbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</JbBlockquoteMessage>
					</Box>
				)}
			</JbModal>
		</FormProvider>
	);
};

export default InviteCandidateToJobModal;
