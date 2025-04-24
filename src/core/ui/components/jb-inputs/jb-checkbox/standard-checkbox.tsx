import React from 'react';
import {Checkbox, Grid, GridCol, Input, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import classes from '@core/ui/components/jb-inputs/jb-checkbox/styles/jb-checkbox.module.css';
import {IStandardCheckboxProps} from '@core/ui/components/jb-inputs/jb-checkbox/models/standard-card-checkbox.interface';
import {getStandardCheckboxSpan} from '@core/utils/checkbox';

const StandardCheckbox: React.FC<IStandardCheckboxProps> = ({
	value,
	error,
	onChange,
	options,
	spacing,
	radius,
	size,
	label,
	description,
	isFilterInput,
	isRequired,
	direction,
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
			{description && (
				<Text c={LAYOUT_COLORS.SUB_HEADING}>{description}</Text>
			)}
			<Grid gutter={spacing}>
				{options?.map(
					(
						{
							id,
							value,
							label,
							disabled,
							optionDescription,
							indeterminate
						},
						index
					) => (
						<GridCol
							span={getStandardCheckboxSpan({span, direction})}
							key={`${id}-${index}`}
						>
							<Checkbox
								value={value}
								label={label}
								radius={radius}
								disabled={schemaDisabled || disabled}
								description={optionDescription}
								size={size}
								data-testid={`check-box-${value}`}
								indeterminate={indeterminate}
								classNames={{
									body: isFilterInput
										? classes.filterCheckbox
										: '',
									label: isFilterInput
										? classes.filterCheckboxLabel
										: ''
								}}
							/>
						</GridCol>
					)
				)}
			</Grid>
		</Checkbox.Group>
	);
};

export default StandardCheckbox;
