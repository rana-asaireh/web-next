import React from 'react';
import {IForgetPasswordInputsProps} from '@auth/_lib/models/forget-password-input.interface';
import {Grid} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const ForgetPasswordInputs: React.FC<IForgetPasswordInputsProps> = ({
	forgetPasswordInputSchema
}: IForgetPasswordInputsProps) => {
	return (
		<Grid gutter="lg">
			{forgetPasswordInputSchema.map((inputSchema: InputSchema) => (
				<Grid.Col key={inputSchema.name}>
					<KbInputsRenderer inputSchema={inputSchema} />
				</Grid.Col>
			))}
		</Grid>
	);
};

export default ForgetPasswordInputs;
