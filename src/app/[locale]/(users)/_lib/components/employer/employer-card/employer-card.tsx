import {Box, Card, Flex, Group, Stack, Text} from '@mantine/core';
import EmployerInfo from './employer-info';
import {useLocale, useTranslations} from 'next-intl';
import {
	getEmployersStatusColor,
	getEmployersStatusText
} from '@users/_lib/utils/employers';
import EmployerActions from '@users/_lib/components/employer/employer-card/employer-actions';
import JbLink from '@core/ui/components/jb-link/jb-link';
import {ADMIN_ROUTES} from '@users/_lib/constants/constants';
import {getNameTranslation} from '@core/utils/general';
import JbUserPicture from '@core/ui/components/jb-user-picture/jb-user-picture';
import {IEmployer} from '@users/_lib/models/employers.interface';

const EmployerCard = ({
	employer,
	queryString
}: {
	employer: IEmployer;
	queryString?: string;
}): React.ReactNode => {
	const t = useTranslations('employer');
	const {
		companyLogo,
		companyName,
		country,
		isActive,
		email,
		_id,
		city,
		sector
	} = employer;
	const locale = useLocale()?.toUpperCase();
	const countryName = getNameTranslation({
		field: country,
		locale: locale
	});
	const cityName = getNameTranslation({
		field: city,
		locale: locale
	});
	const sectorName = getNameTranslation({
		field: sector,
		locale: locale
	});
	const profileUrl = ADMIN_ROUTES.EMPLOYERS_PROFILE.replace(
		'[employerId]',
		_id
	);

	return (
		<Flex justify="space-between">
			<Box w="100%">
				<JbLink href={profileUrl}>
					<Group w="100%">
						<Card
							p="0"
							w="80px"
							h="80px"
							shadow="none"
							radius="sm"
							withBorder
						>
							<JbUserPicture
								iconSize={80}
								userPictureData={{
									srcImage: companyLogo
								}}
							/>
						</Card>
						<Box>
							<EmployerInfo
								name={companyName}
								email={email}
								countryName={countryName}
								cityName={cityName}
								sector={sectorName}
							/>
						</Box>
					</Group>
				</JbLink>
			</Box>
			<Stack align="flex-end">
				<Text c={getEmployersStatusColor({isActive})} fw="bold">
					{getEmployersStatusText({
						isActive,
						t
					})}
				</Text>
				<EmployerActions
					employer={employer}
					queryString={queryString}
				/>
			</Stack>
		</Flex>
	);
};

export default EmployerCard;
