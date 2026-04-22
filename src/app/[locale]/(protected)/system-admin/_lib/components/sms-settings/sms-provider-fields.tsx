'use client';

import {ReactNode} from 'react';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ISmsProviderFieldsRendererProps} from '@system-admin/_lib/models/sms-settings.interface';

export const SmsProviderFieldsRenderer = ({
	providerName,
	schemasByProvider
}: ISmsProviderFieldsRendererProps): ReactNode => {
	const schemas: InputSchema[] = schemasByProvider?.[providerName] ?? [];

	return (
		<>
			{schemas.map((field) => (
				<KbInputsRenderer key={field.name} inputSchema={field} />
			))}
		</>
	);
};
