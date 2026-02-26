'use client';

import {ReactNode} from 'react';
import GraduateCardActions from '@graduates/_lib/components/graduate-search-list/graduate-card-actions';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';
import CandidateItemCardBody from '@users/_lib/components/candidate-item-card/candidate-item-card-body';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useTranslations} from 'next-intl';

const GraduateCardItem = ({candidate}: {candidate?: IGraduateCandidate}): ReactNode => {
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const canAdminPerformAction = isAllowedUserTypeToPerformAction({userTypes: [USER_TYPE.ADMIN]});
	const t = useTranslations('graduate_search');

	return (
		<KbListPrimaryCard headerChildren={canAdminPerformAction && <GraduateCardActions />}>
			<CandidateItemCardBody candidate={candidate} t={t} />
		</KbListPrimaryCard>
	);
};

export default GraduateCardItem;
