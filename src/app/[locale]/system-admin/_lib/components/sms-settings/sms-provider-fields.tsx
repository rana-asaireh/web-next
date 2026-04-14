'use client';

import {ReactNode} from 'react';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {SmsServiceProviderName} from '@system-admin/_lib/models/sms-settings.interface';

export const SmsProviderFieldsRenderer = ({
	providerName,
	schemasByProvider
}: {
	providerName: SmsServiceProviderName | null;
	schemasByProvider: Record<SmsServiceProviderName, InputSchema[]>;
}): ReactNode => {
	if (!providerName) return null;

	const schemas: InputSchema[] = schemasByProvider[providerName] ?? [];

	return (
		<>
			{schemas.map((field) => (
				<KbInputsRenderer key={field.name} inputSchema={field} />
			))}
		</>
	);
};
