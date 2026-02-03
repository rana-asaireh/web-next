'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Stack, Box} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';
import {getStageBuilderTemplateInputSchema} from '@settings/_lib/utils/stages-builder/stages-builder-schema';
import {IStageTemplateFormProps} from '@settings/_lib/models/stages-builder/stage.interface';

export const StageTemplateForm = ({methods, onSubmit}: IStageTemplateFormProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {handleSubmit} = methods;
	const stageBuilderTemplateInputSchema = getStageBuilderTemplateInputSchema({t});

	return (
		<FormProvider {...methods}>
			<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
				<Stack gap="md">
					{stageBuilderTemplateInputSchema?.map((inputSchema: InputSchema) => (
						<Box key={inputSchema.name} pb="md">
							<KbInputsRenderer inputSchema={inputSchema} />
						</Box>
					))}
				</Stack>
			</form>
		</FormProvider>
	);
};
