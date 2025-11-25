'use client';

import React from 'react';
import {FormProvider, UseFormReturn} from 'react-hook-form';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {Flex, Grid, GridCol, Text} from '@mantine/core';
import {GrantedUsersEditFormSkeleton} from './granted-users-edit-form-skeleton';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {FieldValues} from 'react-hook-form';

interface IGrantedUsersEditFormProps {
	methods: UseFormReturn<FieldValues>;
	grantedUsersEditSchema: InputSchema[];
	isFormDataReady: boolean;
}

const GrantedUsersEditForm = ({
	methods,
	grantedUsersEditSchema,
	isFormDataReady
}: IGrantedUsersEditFormProps): React.ReactNode => {
	if (!isFormDataReady) {
		return <GrantedUsersEditFormSkeleton />;
	}

	return (
		<FormProvider {...methods}>
			<Grid gutter="sm" w="100%">
				{grantedUsersEditSchema.map((field) => (
					<GridCol key={field.name} span={field.columnsSpan || 12}>
						{field.inputType === INPUT_TYPE.TEXT ? (
							<GridCol span={field.columnsSpan} p="0">
								<Flex align="center" p="0">
									<Text p="0">{field.label}</Text>
								</Flex>
							</GridCol>
						) : (
							<KbInputsRenderer inputSchema={field} />
						)}
					</GridCol>
				))}
			</Grid>
		</FormProvider>
	);
};

export default GrantedUsersEditForm;
