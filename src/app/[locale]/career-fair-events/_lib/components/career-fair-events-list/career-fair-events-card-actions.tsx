import React, {ReactElement} from 'react';
import {KbListPrimaryCardActionButtons} from '@bloovo/web-core/ui';
import {ICareerFairEventsCardExtraActions} from '@career/_lib/models/career-fair-events.interface';
import {getCareerFairEventsCardItemActionSchema} from '@career/_lib/utils/career-fair-events-card-item-actions';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

const CareerFairEventsCardExtraActions = ({
	careerFairEvent,
	canViewDetails
}: ICareerFairEventsCardExtraActions): ReactElement => {
	const actionsCardSchema = getCareerFairEventsCardItemActionSchema({eventId: careerFairEvent._id, canViewDetails});
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<KbListPrimaryCardActionButtons
			actionsCardSchema={actionsCardSchema}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
		/>
	);
};

export default CareerFairEventsCardExtraActions;
