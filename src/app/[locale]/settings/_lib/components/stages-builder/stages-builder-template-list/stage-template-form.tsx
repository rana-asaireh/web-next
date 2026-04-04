'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Stack, Box, Skeleton} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {IStageTemplateFormProps} from '@settings/_lib/models/stages-builder/stage.interface';

export const StageTemplateForm = ({
	methods,
	onSubmit,
	inputSchemas,
	isLoadingLanguages
}: IStageTemplateFormProps): React.ReactElement => {
	const {handleSubmit} = methods;

	return (
		<FormProvider {...methods}>
			<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
				{isLoadingLanguages ? (
					<Stack gap="md">
						{Array.from({length: 2}).map((_, index) => (
							<Stack key={index} gap="xs">
								<Skeleton height={24} w={150} />
								<Skeleton height={40} />
							</Stack>
						))}
					</Stack>
				) : (
					<Stack pb="md">
						{inputSchemas?.map((inputSchema: InputSchema) => (
							<Box key={inputSchema.name}>
								<KbInputsRenderer inputSchema={inputSchema} />
							</Box>
						))}
					</Stack>
				)}
			</form>
		</FormProvider>
	);
};
