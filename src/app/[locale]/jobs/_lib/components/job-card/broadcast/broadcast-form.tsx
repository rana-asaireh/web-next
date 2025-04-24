import React from 'react';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {FormProvider, useForm} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {broadcastSchema} from '@jobs/_lib/utils/broadcast-schema';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@core/utils/validations/schema-validations/form-schema.validation';
import {useTranslations} from 'next-intl';

const BroadcastForm = (): React.ReactNode => {
	const t = useTranslations('jobs');
	const inputsBroadcastSchema = broadcastSchema({t});
	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: inputsBroadcastSchema
			})
		)
	});

	return (
		<FormProvider {...methods}>
			<form>
				<Grid>
					{inputsBroadcastSchema.map((inputSchema) => (
						<Grid.Col span={{sm: 6, xl: 4}} key={inputSchema.name}>
							<JbInputsRenderer inputSchema={inputSchema} />
						</Grid.Col>
					))}
				</Grid>
			</form>
		</FormProvider>
	);
};

export default BroadcastForm;
