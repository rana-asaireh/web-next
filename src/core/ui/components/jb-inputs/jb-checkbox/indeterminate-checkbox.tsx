import React from 'react';
import {Checkbox, Grid, GridCol} from '@mantine/core';
import {IStandardCheckboxProps} from '@core/ui/components/jb-inputs/jb-checkbox/models/standard-card-checkbox.interface';
import {useIndeterminateCheckbox} from './hooks/use-indeterminate-checkbox';

const IndeterminateCheckbox: React.FC<IStandardCheckboxProps> = ({
	value,
	error,
	options,
	label,
	size,
	schemaDisabled,
	iconLabel,
	radius,
	schemaName,
	onChange
}) => {
	const {
		values,
		allChecked,
		allDisabled,
		indeterminate,
		handleChange,
		handleOptionChange
	} = useIndeterminateCheckbox({value, options, schemaName, onChange});

	return (
		<Grid gutter="md">
			{/* Parent Checkbox */}
			<GridCol span={{md: 3}}>
				<Checkbox
					checked={allChecked}
					indeterminate={indeterminate}
					label={label || iconLabel}
					onChange={(event) =>
						handleChange(event.currentTarget.checked)
					}
					size={size}
					disabled={allDisabled || schemaDisabled}
					error={error}
					radius={radius}
				/>
			</GridCol>

			{/* Child Checkboxes */}
			<GridCol span={{md: 9}}>
				<Grid>
					{values.map((item, index) => (
						<GridCol span={{md: 5}} key={item.key}>
							<Checkbox
								label={item.label}
								checked={item.checked}
								size={size}
								disabled={item.disabled}
								description={item?.description}
								radius={radius}
								onChange={(event) =>
									handleOptionChange({
										index,
										isChecked: event.currentTarget.checked
									})
								}
							/>
						</GridCol>
					))}
				</Grid>
			</GridCol>
		</Grid>
	);
};

export default IndeterminateCheckbox;
