import {Flex, InputLabel} from '@mantine/core';
import {ElementType, ReactNode} from 'react';
import {IconSizeValues} from '@core/ui/theme/constants';

const JbLabelWithIcon = ({
	icon: Icon,
	label
}: {
	icon: ElementType;
	label: string;
}): ReactNode => {
	return (
		<Flex align="center" gap="sm">
			<Icon
				color="var(--mantine-color-misc-4)"
				size={IconSizeValues.md}
			/>
			<InputLabel mb={0}>{label}</InputLabel>
		</Flex>
	);
};

export default JbLabelWithIcon;
