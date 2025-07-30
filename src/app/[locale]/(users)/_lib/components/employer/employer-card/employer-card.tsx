import {Box, Card, Flex, Group, Stack, Text} from '@mantine/core';
import EmployerInfo from './employer-info';
import {useLocale, useTranslations} from 'next-intl';
import {
	getEmployersStatusColor,
	getEmployersStatusText
} from '@users/_lib/utils/employers';
import EmployerActions from '@users/_lib/components/employer/employer-card/employer-actions';
import {ADMIN_EMPLOYERS_ROUTES} from '@users/_lib/constants/constants';
import {IEmployer} from '@users/_lib/models/employers.interface';
import {KbUserPicture} from '@bloovo/web-core/ui';
import useCompanyData from '@users/_lib/hooks/use-company-data';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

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
		translations,
		country,
		isActive,
		email,
		_id,
		city,
		sector
	} = employer;
	const locale = useLocale()?.toUpperCase() as LANGUAGES_ABBREVIATION;
	const {getTranslatedCompanyName} = useCompanyData();
	const companyName = getTranslatedCompanyName({
		companyName: translations
	});
	const countryName = getFieldTranslation({
		field: country,
		locale: locale
	});
	const cityName = getFieldTranslation({
		field: city,
		locale: locale
	});
	const sectorName = getFieldTranslation({
		field: sector,
		locale: locale
	});
	const profileUrl = ADMIN_EMPLOYERS_ROUTES.EMPLOYERS_PROFILE.replace(
		'[employerId]',
		_id
	);

	return (
		<Flex justify="space-between">
			<Box w="100%">
				<KbLink href={profileUrl}>
					<Group w="100%">
						<Card
							p="0"
							w="80px"
							h="80px"
							shadow="none"
							radius="sm"
							withBorder
						>
							<KbUserPicture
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
				</KbLink>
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
