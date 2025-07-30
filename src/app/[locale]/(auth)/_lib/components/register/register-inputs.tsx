'use client';

import {Grid} from '@mantine/core';
import RegisterFormLegalNotice from '@auth/_lib/components/register/register-form-legal-notice';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const RegisterInputs: React.FC<{
	registerInputsSchema: InputSchema[];
}> = ({registerInputsSchema}) => {
	return (
		<Grid gutter="lg">
			{registerInputsSchema.map((inputSchema) => (
				<Grid.Col key={inputSchema.name} span={inputSchema.columnsSpan}>
					<KbInputsRenderer inputSchema={inputSchema} />
				</Grid.Col>
			))}
			<Grid.Col span={12}>
				<RegisterFormLegalNotice />
			</Grid.Col>
		</Grid>
	);
};

export default RegisterInputs;
