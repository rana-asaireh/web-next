import {Paper} from '@mantine/core';
import JbLabelValuePreview from '../jb-label-value-preview/jb-label-value-preview';

const JbLabelValueMiniCard = ({
	label,
	value
}: {
	label: string;
	value: string;
}): React.ReactNode => {
	return (
		<Paper withBorder px="md" py="sm">
			<JbLabelValuePreview label={label} value={value} />
		</Paper>
	);
};

export default JbLabelValueMiniCard;
