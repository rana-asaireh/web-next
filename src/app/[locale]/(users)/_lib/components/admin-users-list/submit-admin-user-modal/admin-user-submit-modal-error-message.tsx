import {GridCol} from '@mantine/core';
import {KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';

export const AdminUserSubmitErrorMessage = ({
	message
}: {
	message?: string;
}): ReactNode => {
	if (!message) return null;

	return (
		<GridCol span={12}>
			<KbBlockquoteMessage>{message}</KbBlockquoteMessage>
		</GridCol>
	);
};
