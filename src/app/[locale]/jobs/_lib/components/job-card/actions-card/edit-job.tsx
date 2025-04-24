'use client';

import React from 'react';
import {IconPencilMinus} from '@tabler/icons-react';
import JbCardActionButton from '@core/ui/components/jb-card-action-button/jb-card-action-button';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {useRouter} from 'next/navigation';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';
import {IEditJobProps} from '@jobs/_lib/models/jobs-list';

const EditJob: React.FC<IEditJobProps> = ({id}) => {
	const router = useRouter();
	const handleOnClick = () => {
		// Handle onClick and use id if needed
		router.push(JOBS_ROUTES.EDIT_JOB.replace('[jobId]', id || ''));
	};

	return (
		<JbCardActionButton
			color={LAYOUT_COLORS.HEADING}
			icon={IconPencilMinus}
			permissions={[
				USER_PERMISSIONS.VIEW_JOBS,
				USER_PERMISSIONS.EDIT_JOBS
			]}
			allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			onClick={handleOnClick}
		/>
	);
};

export default EditJob;
