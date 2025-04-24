import React from 'react';

import JbLookingStatus from '@core/ui/components/jb-looking-status/jb-looking-status';
import dayjs from 'dayjs';
import {LookingStatusLevel} from '@core/ui/components/jb-looking-status/models/jb-looking-status.type';

const JbLookingStatusWrapper = ({
	lastLoginDate
}: {
	lastLoginDate: string;
}): React.ReactNode => {
	const todayDate = dayjs();
	const loginDate = dayjs(lastLoginDate);
	const diffInDays = todayDate.diff(loginDate, 'day');

	let lookingStatusLevel: LookingStatusLevel = 5;
	if (diffInDays > 90) {
		lookingStatusLevel = 1;
	} else if (diffInDays > 30) {
		lookingStatusLevel = 3;
	}

	return <JbLookingStatus lookingStatusLevel={lookingStatusLevel} />;
};

export default JbLookingStatusWrapper;
