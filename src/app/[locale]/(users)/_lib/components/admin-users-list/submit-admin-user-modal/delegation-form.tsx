// delegation-form.tsx (unchanged, uses props)
import {Flex, Grid, Text} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ReactNode} from 'react';

export const DelegationForm = ({
	isDelegated,
	delegationFormSchema,
	delegationRolesKey
}: {
	isDelegated: boolean;
	delegationFormSchema: InputSchema[];
	delegationRolesKey: string;
}): ReactNode => {
	if (
		!isDelegated ||
		!delegationFormSchema ||
		delegationFormSchema.length === 0
	) {
		return null;
	}

	const getFieldKey = (fieldName: string) => {
		if (fieldName === 'delegation_roles') {
			return delegationRolesKey;
		}

		return fieldName;
	};

	return (
		<>
			{delegationFormSchema.map((schema) => (
				<Grid.Col
					key={getFieldKey(schema.name)}
					span={schema.columnsSpan}
				>
					{schema.inputType === INPUT_TYPE.TEXT ? (
						<Flex align="center" p={0}>
							<Text p={0}>{schema.label}</Text>
						</Flex>
					) : (
						<KbInputsRenderer inputSchema={schema} />
					)}
				</Grid.Col>
			))}
		</>
	);
};
