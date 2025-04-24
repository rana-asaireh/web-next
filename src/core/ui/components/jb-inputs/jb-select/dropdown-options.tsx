'use client';

import React from 'react';
import {Combobox, Checkbox, Group} from '@mantine/core';
import {IconCheck} from '@tabler/icons-react';
import {IJbOption} from '@core/ui/components/models/input-base.interface';

// DropdownOptions component to handle rendering dropdown options
const DropdownOptions: React.FC<{
	filteredOptions: IJbOption[];
	selectedOptions: string[];
	multiselect: boolean;
	handleOptionSubmit: (_params: {
		selectedOption: string;
		multiselect: boolean;
	}) => void;
}> = ({filteredOptions, selectedOptions, multiselect, handleOptionSubmit}) => {
	return (
		<>
			{filteredOptions?.map(({value, label}, index) => (
				<Combobox.Option
					value={value!}
					key={`${label}_${index}` as string}
				>
					{multiselect ? (
						<Checkbox
							label={label}
							checked={selectedOptions?.includes(value!)}
							onChange={() =>
								handleOptionSubmit({
									selectedOption: value!,
									multiselect
								})
							}
						/>
					) : (
						<Group justify="space-between" gap={4}>
							{label}
							{selectedOptions.includes(value!) && (
								<IconCheck size={14} color="grey" />
							)}
						</Group>
					)}
				</Combobox.Option>
			))}
		</>
	);
};

export default DropdownOptions;
