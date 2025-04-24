'use client';

import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {Grid} from '@mantine/core';
import EmployerRegisterFormNote from './employer-register-form-note';

const EmployerRegisterInputs: React.FC<{
	employerRegisterInputsSchema: InputSchema[];
}> = ({employerRegisterInputsSchema}) => {
	return (
		<Grid gutter="lg">
			{employerRegisterInputsSchema.map((inputSchema) => (
				<Grid.Col key={inputSchema.name} span={inputSchema.columnsSpan}>
					<JbInputsRenderer inputSchema={inputSchema} />
				</Grid.Col>
			))}
			<Grid.Col span={12}>
				<EmployerRegisterFormNote />
			</Grid.Col>
		</Grid>
	);
};

export default EmployerRegisterInputs;
