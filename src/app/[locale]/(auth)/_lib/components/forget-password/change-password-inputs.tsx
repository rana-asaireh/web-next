import React from 'react';
import {IChangePasswordInputsProps} from '@auth/_lib/models/change-password-input.interface';
import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

const ChangePasswordInputs: React.FC<IChangePasswordInputsProps> = ({
	changePasswordInputSchema
}) => {
	return (
		<Grid gutter="lg">
			{changePasswordInputSchema.map((inputSchema) => (
				<Grid.Col key={inputSchema.name}>
					<KbInputsRenderer inputSchema={inputSchema} />
				</Grid.Col>
			))}
		</Grid>
	);
};

export default ChangePasswordInputs;
