import {PASSWORD_ACCEPTANCE_STRENGTH_COLORS} from '@/app/[locale]/(auth)/_lib/constants/constants';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Group, Text} from '@mantine/core';
import {IconX, IconCheck} from '@tabler/icons-react';

const PasswordAcceptanceListItem: React.FC<{
	isPassPasswordRegexPattern: boolean;
	label: string;
}> = ({isPassPasswordRegexPattern, label}) => {
	return (
		<Group
			style={{
				display: 'flex',
				alignItems: 'center',
				flexWrap: 'nowrap',
				color: isPassPasswordRegexPattern
					? PASSWORD_ACCEPTANCE_STRENGTH_COLORS.SUCCESS
					: PASSWORD_ACCEPTANCE_STRENGTH_COLORS.ERROR
			}}
			mt={7}
			gap={5}
		>
			{isPassPasswordRegexPattern ? <IconCheck /> : <IconX />}
			<Text c={LAYOUT_COLORS.SUB_HEADING}>{label}</Text>
		</Group>
	);
};

export default PasswordAcceptanceListItem;
