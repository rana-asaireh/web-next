'use client';

import React from 'react';
import {IconPencilMinus} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useRouter} from 'next/navigation';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IEditJobProps} from '@jobs/_lib/models/jobs-list';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';

const EditJob: React.FC<IEditJobProps> = ({id}) => {
	const router = useRouter();
	const handleOnClick = () => {
		// Handle onClick and use id if needed
		router.push(JOBS_ROUTES.EDIT_JOB.replace('[jobId]', id || ''));
	};

	return (
		<KbProtectedButton
			requiredPermissions={[
				USER_PERMISSIONS.JOB_POST_LIST,
				USER_PERMISSIONS.JOB_POST_UPDATE
			]}
			allowedUserTypes={[USER_TYPE.ADMIN]}
		>
			<KbCardActionButton
				color={LAYOUT_COLORS.HEADING}
				icon={IconPencilMinus}
				onClick={handleOnClick}
			/>
		</KbProtectedButton>
	);
};

export default EditJob;
