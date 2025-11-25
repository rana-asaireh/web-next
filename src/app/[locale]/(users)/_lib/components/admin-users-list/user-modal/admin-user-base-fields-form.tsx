import {GridCol} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Fragment, ReactNode} from 'react';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';
import {IUseUserModal} from '@users/_lib/models/users-list.interface';

export const AdminUserBaseFieldsForm = ({
	userId,
	websiteSettings,
	onSuccess
}: IUseUserModal): ReactNode => {
	const {baseSchema, hiringManagerSchema, isHiringManagerSelected} =
		useUserModal({
			userId,
			websiteSettings,
			onSuccess
		});

	return (
		<>
			{baseSchema.map((schema) => (
				<Fragment key={schema.name}>
					<GridCol span={schema.columnsSpan}>
						<KbInputsRenderer inputSchema={schema} />
					</GridCol>
					{/* Render hiring manager fields directly after roles field */}
					{schema.name === 'roles' &&
						isHiringManagerSelected &&
						hiringManagerSchema?.map((hmSchema) => (
							<GridCol
								key={hmSchema.name}
								span={hmSchema.columnsSpan}
							>
								<KbInputsRenderer inputSchema={hmSchema} />
							</GridCol>
						))}
				</Fragment>
			))}
		</>
	);
};
