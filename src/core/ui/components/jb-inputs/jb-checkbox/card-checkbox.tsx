import React from 'react';
import {Checkbox, Flex, Grid, Input, Text} from '@mantine/core';
import {ICardCheckboxProps} from '@core/ui/components/jb-inputs/jb-checkbox/models/standard-card-checkbox.interface';

const CardCheckbox: React.FC<ICardCheckboxProps> = ({
	isRequired,
	label,
	value,
	error,
	onChange,
	options,
	span,
	schemaDisabled
}) => {
	return (
		<Checkbox.Group value={value} error={error} onChange={onChange}>
			{label && (
				<Input.Label required={isRequired} mb="md">
					{label}
				</Input.Label>
			)}
			<Grid>
				{options?.map(({id, value, label, disabled}) => (
					<Grid.Col key={id} span={span}>
						<Checkbox.Card
							key={id}
							bg="#ffffff"
							value={value}
							miw={334.52}
							h={140}
							disabled={schemaDisabled || disabled}
						>
							<Flex p="lg" h="100%">
								<Checkbox.Indicator radius="xs" />
								<Flex
									align="center"
									justify="center"
									direction="column"
									w="100%"
								>
									<Text>{label}</Text>
								</Flex>
							</Flex>
						</Checkbox.Card>
					</Grid.Col>
				))}
			</Grid>
		</Checkbox.Group>
	);
};

export default CardCheckbox;
