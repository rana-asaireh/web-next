'use clint';

import React, {useEffect} from 'react';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {Box, Grid, GridCol, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {InviteCandidatesFormSchema} from '@jobs/_lib/utils/invite-candidates-form-schema';
import useInviteCandidateToJob from '@jobs/_lib/components/invite-candidates-to-job-form-modal/hook/use-invite-candidate-to-job';
import JbBlockquoteMessage from '@core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {CandidateSourceToApplyInvite} from '@jobs/_lib/models/candidate-source.type';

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
				<JbInputsRenderer
					inputSchema={{...inviteCandidatesSchema, options}}
					onSearch={(searchValue) =>
						handleOnSearch(searchValue as string)
					}
				/>
			</GridCol>
			{error?.message && (
				<Box mt="lg">
					<JbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>
							{error?.message}
						</Text>
					</JbBlockquoteMessage>
				</Box>
			)}
		</Grid>
	);
};

export default InviteCandidatesToJobForm;
