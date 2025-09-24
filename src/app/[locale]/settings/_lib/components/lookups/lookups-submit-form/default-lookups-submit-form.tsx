'use client';

import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const DefaultLookupsSubmitForm = ({
	schemaForm
}: {
	schemaForm: InputSchema[];
}): ReactNode => {
	return (
		<Stack>
			{schemaForm.map((schema) => (
				<KbInputsRenderer inputSchema={schema} key={schema.name} />
			))}
		</Stack>
	);
};

export default DefaultLookupsSubmitForm;
