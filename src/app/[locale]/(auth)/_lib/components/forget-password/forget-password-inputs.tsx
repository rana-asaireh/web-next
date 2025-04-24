import React from 'react';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {IForgetPasswordInputsProps} from '@auth/_lib/models/forget-password-input.interface';
import {Grid} from '@mantine/core';

const ForgetPasswordInputs: React.FC<IForgetPasswordInputsProps> = ({
	forgetPasswordInputSchema
}: IForgetPasswordInputsProps) => {
	return (
		<Grid gutter="lg">
			{forgetPasswordInputSchema.map((inputSchema: InputSchema) => (
				<Grid.Col key={inputSchema.name}>
					<JbInputsRenderer inputSchema={inputSchema} />
				</Grid.Col>
			))}
		</Grid>
	);
};

export default ForgetPasswordInputs;
