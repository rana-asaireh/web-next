import {Grid} from '@mantine/core';
import {KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {ReactNode} from 'react';

export const AdminUserSubmitErrorMessage = ({message}: {message?: string}): ReactNode => {
	if (!message) return null;

	return (
		<Grid.Col>
			<KbBlockquoteMessage>{message}</KbBlockquoteMessage>
		</Grid.Col>
	);
};
