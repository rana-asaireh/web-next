'use client';

import {ReactNode} from 'react';
import GraduateCardActions from '@graduates/_lib/components/graduate-search-list/graduate-card-actions';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';
import CandidateItemCard from '@users/_lib/components/candidate-item-card/candidate-item-card';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const GraduateCard = ({candidate}: {candidate?: IGraduateCandidate}): ReactNode => {
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const canAdminPerformAction = isAllowedUserTypeToPerformAction({userTypes: [USER_TYPE.ADMIN]});

	return (
		<KbListPrimaryCard headerChildren={canAdminPerformAction && <GraduateCardActions />}>
			<CandidateItemCard candidate={candidate} />
		</KbListPrimaryCard>
	);
};

export default GraduateCard;
