import {GridCol} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';
import {useUserModal} from '../../../hooks/users-list/use-user-modal';

export const ConvertInternalCandidateToAdmin = ({
	isInternalCandidate
}: {
	isInternalCandidate: boolean;
}): ReactNode => {
	const {convertToAdminSchema} = useUserModal({});
	if (!isInternalCandidate) return null;

	return (
		<GridCol span={convertToAdminSchema.columnsSpan ?? 12}>
			<KbInputsRenderer inputSchema={convertToAdminSchema} />
		</GridCol>
	);
};
