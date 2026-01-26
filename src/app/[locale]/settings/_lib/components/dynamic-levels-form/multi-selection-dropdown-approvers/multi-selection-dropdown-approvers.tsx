'use client';

import {ReactNode} from 'react';
import {FieldValues, ArrayPath, FieldArrayWithId} from 'react-hook-form';
import {Stack, InputLabel} from '@mantine/core';
import {KbInputsRenderer, KbCounter} from '@bloovo/web-core/ui';
import {IMultiSelectionDropdownApproversProps} from '@settings/_lib/models/dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers.interface';
import {useMultiSelectionDropdownApprovers} from '@settings/_lib/hooks/dynamic-levels-form/multi-selection-dropdown-approvers/use-multi-selection-dropdown-approvers';
import {getApproverLevelSchema} from '@settings/_lib/utils/dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers-schema';

const MultiSelectionDropdownApprovers = <T extends FieldValues = FieldValues>(
	props: IMultiSelectionDropdownApproversProps<T>
): ReactNode => {
	const {fields, counterValue, handleIncrement, handleDecrement} = useMultiSelectionDropdownApprovers<T>(props);
	const {label, required, name, dropdownConfig, t} = props;

	return (
		<Stack w="100%">
			<Stack gap="0">
				<InputLabel required={required}>{label}</InputLabel>
				<KbCounter
					value={counterValue ?? 0}
					min={0}
					onIncrement={handleIncrement}
					onDecrement={handleDecrement}
				/>
			</Stack>

			{fields.map((field: FieldArrayWithId<T, ArrayPath<T>>, index: number) => (
				<KbInputsRenderer
					key={field.id}
					inputSchema={getApproverLevelSchema({
						t,
						index,
						namePrefix: name,
						dropdownConfig
					})}
				/>
			))}
		</Stack>
	);
};

export default MultiSelectionDropdownApprovers;
