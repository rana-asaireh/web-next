'use client';

import React, {useEffect} from 'react';
import {Box, Grid, GridCol, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {InviteCandidatesFormSchema} from '@jobs/_lib/utils/invite-candidates-form-schema';
import useInviteCandidateToJob from '@jobs/_lib/components/invite-candidates-to-job-form-modal/hook/use-invite-candidate-to-job';
import {CandidateSourceToApplyInvite} from '@jobs/_lib/models/candidate-source.type';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbInputsRenderer, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {IKbSelect} from '@bloovo/web-core/inputs';

const InviteCandidatesToJobForm = ({
	openedInviteCandidatesModal,
	candidatesIds,
	isSelectAllPagesSelected,
	isSubmitted,
	candidateSourceToApplyInvite
}: {
	openedInviteCandidatesModal: boolean;
	candidatesIds: string[];
	isSelectAllPagesSelected?: boolean;
	isSubmitted?: boolean;
	candidateSourceToApplyInvite?: CandidateSourceToApplyInvite;
}): React.ReactNode => {
	const t = useTranslations('search');
	const {options, error, getDropdownJobPosts} = useInviteCandidateToJob({
		candidateSourceToApplyInvite
	});
	const inviteCandidatesSchema = InviteCandidatesFormSchema({
		t
	});

	useEffect(() => {
		if (openedInviteCandidatesModal && !isSubmitted) {
			getDropdownJobPosts({candidatesIds, isSelectAllPagesSelected});
		}
	}, []);

	const handleOnSearch = (searchValue: string): void => {
		if (!searchValue) return;
		getDropdownJobPosts({
			candidatesIds,
			isSelectAllPagesSelected,
			newSearchValue: searchValue
		});
	};

	return (
		<Grid>
			<GridCol key={inviteCandidatesSchema?.name}>
				<KbInputsRenderer
					inputSchema={{
						...(inviteCandidatesSchema as IKbSelect),
						options
					}}
					onSearch={(searchValue) =>
						handleOnSearch(searchValue as string)
					}
				/>
			</GridCol>
			{error?.message && (
				<Box mt="lg">
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>
							{error?.message}
						</Text>
					</KbBlockquoteMessage>
				</Box>
			)}
		</Grid>
	);
};

export default InviteCandidatesToJobForm;
