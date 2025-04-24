'use client';

import React, {useEffect} from 'react';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {IconUsersPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {IJbModalSchema} from '@core/ui/components/jb-modal/models/jb-modal.interface';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import useBulkInviteCandidatesSearch from '@search/_lib/components/action-candidates-search-list/hook/use-bulk-invite-candidate-search';
import InviteCandidatesToJobForm from '@jobs/_lib/components/invite-candidates-to-job-form-modal/invite-candidates-to-job-form';
import {Box, Text} from '@mantine/core';
import JbBlockquoteMessage from '@core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@core/utils/validations/schema-validations/form-schema.validation';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import useGetSelectAllPagesCheckbox from '@hooks/use-get-select-all-pages-checkbox';
import {CandidateSourceToApplyInvite} from '@jobs/_lib/models/candidate-source.type';

const BulkInviteCandidateSearch = ({
	candidateSourceToApplyInvite = 'candidateSearch'
}: {
	candidateSourceToApplyInvite?: CandidateSourceToApplyInvite;
}): React.ReactNode => {
	const {
		openedBulkInviteCandidatesSearchModal,
		setOpenedBulkInviteCandidatesSearchModal,
		handleSubmitBulkInviteCandidatesSearchModal,
		candidatesIds,
		error,
		isSubmitted
	} = useBulkInviteCandidatesSearch();
	const {isSelectAllPagesSelected} = useGetSelectAllPagesCheckbox();

	const t = useTranslations('search');

	const bulkInviteCandidateButtonProps: IJbButton = {
		leftSection: <IconUsersPlus size={18} />,
		variant: 'linkOutline',
		label: t('invite_selected_candidates')
	};
	const modalSchema: IJbModalSchema = {
		title: t('select_job_for_invite_candidates'),
		size: 'sm',
		growSubmitButtons: true
	};
	const handleFormSubmit = ({jobPost}: FieldValues) => {
		handleSubmitBulkInviteCandidatesSearchModal({
			isSelectAllPagesSelected,
			payload: {
				jobPost,
				source: candidateSourceToApplyInvite,
				...(!isSelectAllPagesSelected
					? {jobseekers: candidatesIds}
					: {selectAllPages: true})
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
		if (openedBulkInviteCandidatesSearchModal) {
			methods.reset();
		}
	}, [openedBulkInviteCandidatesSearchModal, methods]);

	return (
		<>
			<JbButton
				schema={{...bulkInviteCandidateButtonProps}}
				onClick={() => setOpenedBulkInviteCandidatesSearchModal(true)}
			></JbButton>
			<FormProvider {...methods}>
				<JbModal
					modalSchema={modalSchema}
					opened={openedBulkInviteCandidatesSearchModal}
					onSubmitClick={methods.handleSubmit(handleFormSubmit)}
					setOpened={setOpenedBulkInviteCandidatesSearchModal}
				>
					<InviteCandidatesToJobForm
						openedInviteCandidatesModal={
							openedBulkInviteCandidatesSearchModal
						}
						candidateSourceToApplyInvite={
							candidateSourceToApplyInvite
						}
						isSubmitted={isSubmitted}
						candidatesIds={candidatesIds}
						isSelectAllPagesSelected={isSelectAllPagesSelected}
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
		</>
	);
};

export default BulkInviteCandidateSearch;
