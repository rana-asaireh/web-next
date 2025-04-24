import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Group, Stack, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';

const EmployeeInfo = ({
	name,
	role,
	email,
	phone
}: {
	name: string;
	role: string;
	email: string;
	phone: string;
}): React.ReactNode => {
	const t = useTranslations('employee');

	return (
		<Stack gap={0} mih={95}>
			<Title order={6} fz="sm">
				{name}
			</Title>
			<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
				{role}
			</Text>
			<Group gap="xs">
				<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{t('email')}:
				</Text>
				<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{email}
				</Text>
			</Group>
			<Group gap="xs">
				<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{t('phone_number')}:
				</Text>
				<Text
					fz="sm"
					c={LAYOUT_COLORS.SUB_HEADING}
					className="phone-unicode"
				>
					{phone}
				</Text>
			</Group>
		</Stack>
	);
};

export default EmployeeInfo;
