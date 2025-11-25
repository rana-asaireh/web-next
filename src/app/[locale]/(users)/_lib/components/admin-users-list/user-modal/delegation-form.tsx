import {Flex, Grid, Text} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ReactNode} from 'react';

export const DelegationForm = ({
	isDelegated,
	isGrantedUsersListType,
	delegationFormSchema
}: {
	isDelegated: boolean;
	isGrantedUsersListType?: boolean;
	delegationFormSchema: InputSchema[];
}): ReactNode => {
	if (
		!isDelegated ||
		isGrantedUsersListType ||
		!delegationFormSchema ||
		delegationFormSchema.length === 0
	)
		return null;

	return (
		<>
			{delegationFormSchema.map((schema) => (
				<Grid.Col key={schema.name} span={schema.columnsSpan}>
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
