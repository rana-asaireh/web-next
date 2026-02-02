'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {IStageTemplateFormProps} from '@settings/_lib/models/stages-builder/stage.interface';

export const StageTemplateForm = ({
	methods,
	stageBuilderTemplateInputSchema,
	onSubmit
}: IStageTemplateFormProps): React.ReactElement => {
	const {handleSubmit} = methods;

	return (
		<FormProvider {...methods}>
			<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
				<Stack gap="md">
					{stageBuilderTemplateInputSchema?.map((inputSchema: InputSchema) => {
						return <KbInputsRenderer key={inputSchema.name} inputSchema={inputSchema} />;
					})}
				</Stack>
			</form>
		</FormProvider>
	);
};
