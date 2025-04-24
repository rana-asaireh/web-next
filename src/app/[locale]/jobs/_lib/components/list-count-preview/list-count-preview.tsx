import {Group, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

const ListCountPreview = ({
	number,
	label
}: {
	number: number;
	label: string;
}): React.ReactNode => {
	return (
		<Group>
			<Text fw="bold">
				{number}
				<Text component="span" px="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{label}
				</Text>
			</Text>
		</Group>
	);
};

export default ListCountPreview;
