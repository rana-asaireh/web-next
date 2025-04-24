import {Flex, Group, Input} from '@mantine/core';
import {InputSchema} from '../models/input-base.type';
import JbInputsRenderer from '../jb-inputs-renderer/jb-inputs-renderer';
import {useFormContext} from 'react-hook-form';
import {useEffect} from 'react';

const JbFieldWithCheckbox: React.FC<{schema: InputSchema}> = ({schema}) => {
	const {label, children} = schema;
	const {watch, setValue} = useFormContext();
	const checkboxValue = watch(`${children?.[1]?.name}`);

	useEffect(() => {
		if (checkboxValue && children?.[0]?.name) {
			setValue(children[0].name, undefined);
		}
	}, [checkboxValue]);

	return (
		<Flex
			direction="column"
			h={'100%'}
			justify={checkboxValue ? 'center' : ''}
		>
			<Group justify="space-between" mb="1px">
				<Input.Label>{label}</Input.Label>
				{children?.[1] && (
					<JbInputsRenderer
						inputSchema={children[1]}
					></JbInputsRenderer>
				)}
			</Group>
			{children?.[0] && !checkboxValue && (
				<JbInputsRenderer inputSchema={children[0]}></JbInputsRenderer>
			)}
		</Flex>
	);
};

export default JbFieldWithCheckbox;
