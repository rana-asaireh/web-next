import React from 'react';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {IChangePasswordInputsProps} from '@auth/_lib/models/change-password-input.interface';

import {Grid} from '@mantine/core';

const ChangePasswordInputs: React.FC<IChangePasswordInputsProps> = ({
	changePasswordInputSchema
}) => {
	return (
		<Grid gutter="lg">
			{changePasswordInputSchema.map((inputSchema) => (
				<Grid.Col key={inputSchema.name}>
					<JbInputsRenderer inputSchema={inputSchema} />
				</Grid.Col>
			))}
		</Grid>
	);
};

export default ChangePasswordInputs;
