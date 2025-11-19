import {Flex, GridCol, Text} from '@mantine/core';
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
	if (!isDelegated || isGrantedUsersListType) {
		return null;
	}

	if (!delegationFormSchema || delegationFormSchema.length === 0) {
		return null;
	}

	return (
		<>
			{delegationFormSchema.map((schema) => (
				<GridCol key={schema.name} span={schema.columnsSpan ?? 12}>
					{schema.inputType === INPUT_TYPE.TEXT ? (
						<GridCol span={schema.columnsSpan} p="0">
							<Flex align="center" p="0">
								<Text p="0">{schema.label}</Text>
							</Flex>
						</GridCol>
					) : (
						<KbInputsRenderer inputSchema={schema as InputSchema} />
					)}
				</GridCol>
			))}
		</>
	);
};
