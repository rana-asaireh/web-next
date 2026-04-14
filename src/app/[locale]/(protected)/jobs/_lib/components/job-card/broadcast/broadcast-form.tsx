import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {broadcastSchema} from '@jobs/_lib/utils/broadcast-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import useUserLookupType from '@core-adapter/_lib/hooks/use-lookup-type';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const BroadcastForm = (): React.ReactNode => {
	const t = useTranslations('jobs');
	const {lookupType} = useUserLookupType();

	const inputsBroadcastSchema = broadcastSchema({t, lookupType});
	const methods = useZodForm({
		inputSchema: inputsBroadcastSchema
	});

	return (
		<FormProvider {...methods}>
			<form>
				<Grid>
					{inputsBroadcastSchema.map((inputSchema) => (
						<Grid.Col span={{sm: 6, xl: 4}} key={inputSchema.name}>
							<KbInputsRenderer inputSchema={inputSchema} />
						</Grid.Col>
					))}
				</Grid>
			</form>
		</FormProvider>
	);
};

export default BroadcastForm;
