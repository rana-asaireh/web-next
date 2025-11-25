import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Fragment, ReactNode} from 'react';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';

export const AdminUserBaseFieldsForm = (): ReactNode => {
	const {baseSchema, hiringManagerSchema, isHiringManagerSelected} =
		useUserModal({});

	return (
		<>
			{baseSchema.map((schema) => (
				<Fragment key={schema.name}>
					<Grid.Col span={schema.columnsSpan}>
						<KbInputsRenderer inputSchema={schema} />
					</Grid.Col>
					{/* Render hiring manager fields directly after roles field */}
					{schema.name === 'roles' &&
						isHiringManagerSelected &&
						hiringManagerSchema?.map((hmSchema) => (
							<Grid.Col
								key={hmSchema.name}
								span={hmSchema.columnsSpan}
							>
								<KbInputsRenderer inputSchema={hmSchema} />
							</Grid.Col>
						))}
				</Fragment>
			))}
		</>
	);
};
