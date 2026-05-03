'use client';

import {ReactNode} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import CandidateItemCardBody from '@users/_lib/components/candidate-item-card/candidate-item-card-body';
import {useTranslations} from 'next-intl';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {ICandidateItem} from '@users/_lib/models/user.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {isAdmin} from '@users/_lib/utils/user-type';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';
import CandidatesCardActions from '@search/_lib/components/candidates-search-list/candidates-card-actions';

const CandidatesCardItem = ({candidate}: {candidate: ICandidateItem}): ReactNode => {
	const t = useTranslations('search');
	const {userFullData} = useCurrentUserContext();
	const {type: userType} = (userFullData as IAdminUserData & IJobseekerUserData) || {};
	const isAdminUser = isAdmin({userType});

	return (
		<KbListPrimaryCard headerChildren={isAdminUser ? <CandidatesCardActions candidate={candidate} /> : undefined}>
			<KbLink href={JOBSEEKER_ROUTES.JOBSEEKER_PROFILE.replace('[jobseekerId]', candidate._id)} target="_blank">
				<CandidateItemCardBody candidate={candidate} t={t} />
			</KbLink>
		</KbListPrimaryCard>
	);
};

export default CandidatesCardItem;
