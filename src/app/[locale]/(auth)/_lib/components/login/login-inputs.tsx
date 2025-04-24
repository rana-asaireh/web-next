import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {Grid, Group} from '@mantine/core';

const LoginInputs: React.FC<{
	loginInputsSchema: InputSchema[];
	children: React.ReactNode;
}> = ({loginInputsSchema, children}) => {
	return (
		<Grid gutter="lg">
			{loginInputsSchema.map((inputSchema) => (
				<Grid.Col key={inputSchema.name} span={inputSchema.columnsSpan}>
					<JbInputsRenderer inputSchema={inputSchema} />
				</Grid.Col>
			))}
			<Grid.Col span={6}>
				<Group justify="flex-end">{children}</Group>
			</Grid.Col>
		</Grid>
	);
};

export default LoginInputs;
