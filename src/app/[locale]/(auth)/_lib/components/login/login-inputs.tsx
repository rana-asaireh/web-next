import {Grid, Group} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const LoginInputs: React.FC<{
	loginInputsSchema: InputSchema[];
	children: React.ReactNode;
}> = ({loginInputsSchema, children}) => {
	return (
		<Grid gutter="lg">
			{loginInputsSchema.map((inputSchema) => (
				<Grid.Col key={inputSchema.name} span={inputSchema.columnsSpan}>
					<KbInputsRenderer inputSchema={inputSchema} />
				</Grid.Col>
			))}
			<Grid.Col span={6}>
				<Group justify="flex-end">{children}</Group>
			</Grid.Col>
		</Grid>
	);
};

export default LoginInputs;
