import React, {ReactNode} from 'react';
import {SegmentedControl} from '@mantine/core';
import {IJbSegmentedControl} from '@core/ui/components/jb-segmented-control/models/jb-segmented-control.interface';

const JbSegmentedControl = ({
	schema,
	value,
	onChange
}: {
	schema: IJbSegmentedControl;
	value?: string;
	onChange: React.Dispatch<React.SetStateAction<{value: string | undefined}>>;
}): ReactNode => {
	const handleOnChange = (value?: string) => {
		if (onChange) onChange({value});
	};

	return (
		<SegmentedControl
			w={'100%'}
			value={value}
			onChange={(value) => handleOnChange(value)}
			data={schema.options}
		/>
	);
};

export default JbSegmentedControl;
