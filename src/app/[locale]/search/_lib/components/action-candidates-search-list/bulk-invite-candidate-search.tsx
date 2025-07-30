'use client';

import React, {useEffect} from 'react';
import {IconUsersPlus} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useBulkInviteCandidatesSearch from '@search/_lib/components/action-candidates-search-list/hook/use-bulk-invite-candidate-search';
import InviteCandidatesToJobForm from '@jobs/_lib/components/invite-candidates-to-job-form-modal/invite-candidates-to-job-form';
import {Box, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {FieldValues, FormProvider} from 'react-hook-form';
import {CandidateSourceToApplyInvite} from '@jobs/_lib/models/candidate-source.type';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {useGetSelectAllPagesCheckbox} from '@bloovo/web-core/hooks';
import {
	IKbButton,
	IKbModalSchema,
	KbButton,
	KbModal,
	KbBlockquoteMessage
} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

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

	const bulkInviteCandidateButtonProps: IKbButton = {
		leftSection: <IconUsersPlus size={18} />,
		variant: 'linkOutline',
		label: t('invite_selected_candidates')
	};
	const modalSchema: IKbModalSchema = {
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
		if (openedBulkInviteCandidatesSearchModal) {
			methods.reset();
		}
	}, [openedBulkInviteCandidatesSearchModal, methods]);

	return (
		<>
			<KbButton
				schema={{...bulkInviteCandidateButtonProps}}
				onClick={() => setOpenedBulkInviteCandidatesSearchModal(true)}
			></KbButton>
			<FormProvider {...methods}>
				<KbModal
					modalSchema={modalSchema}
					opened={openedBulkInviteCandidatesSearchModal}
					onSubmitClick={methods.handleSubmit(handleFormSubmit)}
					setOpened={setOpenedBulkInviteCandidatesSearchModal}
					allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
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
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>
									{error?.message}
								</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
				</KbModal>
			</FormProvider>
		</>
	);
};

export default BulkInviteCandidateSearch;
