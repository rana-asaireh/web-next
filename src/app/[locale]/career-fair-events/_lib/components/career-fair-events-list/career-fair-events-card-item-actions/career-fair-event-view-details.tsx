'use client';

import React from 'react';
import {IconEye} from '@tabler/icons-react';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';
import useCareerFairEventActions from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-actions';

const CareerFaiEventViewDetails = ({eventId = ''}: {eventId?: string}): React.ReactElement => {
	const {onClickViewDetailsButton} = useCareerFairEventActions();

	return (
		<KbProtected
			requiredPermissions={CAREER_FAIR_EVENTS_PERMISSIONS.canShowCareerFairEventsDetails().requiredPermissions}
		>
			<KbCardActionButton
				icon={IconEye}
				color={LAYOUT_COLORS.BLACK}
				onClick={() => onClickViewDetailsButton({id: eventId})}
			/>
		</KbProtected>
	);
};

export default CareerFaiEventViewDetails;
