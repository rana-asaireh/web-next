'use client';

import {
	Card,
	Grid,
	GridCol,
	Group,
	Stack,
	Text,
	Title,
	Tooltip
} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IBaseEmployer} from '@users/_lib/models/employer-profile.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {KbListPrimaryCard, KbUserPicture} from '@bloovo/web-core/ui';
import useCompanyData from '@users/_lib/hooks/use-company-data';

const AllPartnersList = ({
	data,
	t
}: {
	data: IBaseEmployer[];
	t: ITranslateFunction;
}): React.ReactNode => {
	const {getTranslatedCompanyName} = useCompanyData();

	return (
		<Grid gutter="sm">
			{data?.map(({_id, city, companyLogo, country, translations}) => {
				const companyName = getTranslatedCompanyName({
					companyName: translations
				});

				return (
					<GridCol key={_id} span={{lg: 6}}>
						<KbListPrimaryCard schema={{shadow: 'xs'}}>
							<Group wrap="nowrap">
								<Card
									p="0"
									w="80px"
									miw="80px"
									h="80px"
									shadow="none"
									radius="sm"
								>
									<KbUserPicture
										iconSize={80}
										userPictureData={{
											srcImage: companyLogo
										}}
									/>
								</Card>
								<Stack gap={0}>
									<Tooltip
										label={companyName}
										multiline
										maw={300}
									>
										<Title order={6} fz="sm" lineClamp={1}>
											{companyName}
										</Title>
									</Tooltip>
									<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
										{city?.name && country?.name
											? `${city.name}${t('comma')} ${country.name}`
											: city?.name || country?.name}
									</Text>
								</Stack>
							</Group>
						</KbListPrimaryCard>
					</GridCol>
				);
			})}
		</Grid>
	);
};

export default AllPartnersList;
