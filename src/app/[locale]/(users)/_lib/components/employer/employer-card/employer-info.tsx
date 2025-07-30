import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Flex, Text} from '@mantine/core';
import {getEmployerDetails} from '@users/_lib/utils/employers';
import {useTranslations} from 'next-intl';

const EmployerInfo = ({
	name,
	email,
	countryName,
	cityName,
	sector
}: {
	name: string;
	email: string;
	countryName: string;
	cityName?: string;
	sector: string;
}): React.ReactNode => {
	const t = useTranslations('employer');
	const employerDetails = getEmployerDetails({
		cityName,
		name,
		email,
		countryName,
		sector,
		t
	});

	return (
		<Flex direction="column" gap="xs">
			<Text
				fz="sm"
				truncate
				maw="250px"
				c={LAYOUT_COLORS.HEADING}
				fw="bold"
			>
				{name || '-'}
			</Text>
			{employerDetails.map((value, index) => (
				<Text
					fz="sm"
					c={LAYOUT_COLORS.SUB_HEADING}
					key={`${value}${email}-${index}`}
				>
					{value || '-'}
				</Text>
			))}
		</Flex>
	);
};

export default EmployerInfo;
