'use client';

import {ReactNode} from 'react';
import GraduateCardActions from '@graduates/_lib/components/graduate-search-list/graduate-card-actions';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';
import CandidateItemCardBody from '@users/_lib/components/candidate-item-card/candidate-item-card-body';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {isAdmin} from '@users/_lib/utils/user-type';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {Flex} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getCandidateCheckboxSchema} from '@search/_lib/components/utils/candidate-list-card';

const GraduateCardItem = ({graduateCandidate}: {graduateCandidate: IGraduateCandidate}): ReactNode => {
	const {userFullData} = useCurrentUserContext();
	const canAdminPerformAction = isAdmin({userType: userFullData?.type!});
	const t = useTranslations('graduates_search');
	const {jobseeker} = graduateCandidate || {};

	return (
		<KbListPrimaryCard
			headerChildren={
				canAdminPerformAction && (
					<Flex
						align="center"
						justify={!graduateCandidate.linked_company ? 'space-between' : 'flex-end'}
						w="100%"
						gap="sm"
					>
						{!graduateCandidate.linked_company && (
							<KbInputsRenderer
								inputSchema={getCandidateCheckboxSchema({
									candidateId: graduateCandidate._id
								})}
							/>
						)}
						<GraduateCardActions graduateCandidate={graduateCandidate} />
					</Flex>
				)
			}
		>
			<KbLink href={JOBSEEKER_ROUTES.JOBSEEKER_PROFILE.replace('[jobseekerId]', jobseeker._id)} target="_blank">
				<CandidateItemCardBody candidate={jobseeker} t={t} />
			</KbLink>
		</KbListPrimaryCard>
	);
};

export default GraduateCardItem;
