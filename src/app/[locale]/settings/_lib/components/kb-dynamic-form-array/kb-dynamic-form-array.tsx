import {ReactNode} from 'react';
import {InputLabel, Stack} from '@mantine/core';
import {KbCounter} from '@bloovo/web-core/ui';
import {IKbDynamicFormArrayProps} from '@core-adapter/_lib/model/kb-dynamic-form-array.interface';

export const KbDynamicFormArray = ({
	label,
	counterValue,
	fields,
	required = false,
	onIncrement,
	onDecrement,
	renderItem
}: IKbDynamicFormArrayProps): ReactNode => {
	return (
		<Stack>
			<Stack gap="0">
				<InputLabel required={required}>{label}</InputLabel>
				<KbCounter value={counterValue ?? 0} min={0} onIncrement={onIncrement} onDecrement={onDecrement} />
			</Stack>

			{fields.map((field, index) => renderItem(field, index))}
		</Stack>
	);
};
