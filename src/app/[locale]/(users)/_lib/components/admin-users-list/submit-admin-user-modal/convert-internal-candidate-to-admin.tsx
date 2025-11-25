import {GridCol} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';

export const ConvertInternalCandidateToAdmin = (): ReactNode => {
	const {convertToAdminSchema, isInternalCandidate} = useUserModal({});
	if (!isInternalCandidate) return null;

	return (
		<GridCol span={convertToAdminSchema.columnsSpan ?? 12}>
			<KbInputsRenderer inputSchema={convertToAdminSchema} />
		</GridCol>
	);
};
