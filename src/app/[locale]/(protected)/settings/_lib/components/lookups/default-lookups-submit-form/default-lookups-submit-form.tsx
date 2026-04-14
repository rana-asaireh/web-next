'use client';

import {Stack, Text} from '@mantine/core';
import {InputSchema, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ComponentType, ReactNode} from 'react';

const DefaultLookupsSubmitForm = ({
	schemaForm,
	error,
	SubmitLookupFormComponent
}: {
	schemaForm: InputSchema[];
	error?: {message?: string} | null;
	SubmitLookupFormComponent: ComponentType<{
		schemaForm: InputSchema[];
	}>;
}): ReactNode => {
	return (
		<Stack>
			<SubmitLookupFormComponent schemaForm={schemaForm} />
			{error?.message && (
				<KbBlockquoteMessage>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
				</KbBlockquoteMessage>
			)}
		</Stack>
	);
};

export default DefaultLookupsSubmitForm;
