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
import JbListPrimaryCard from '@/core/ui/components/jb-list-primary-card/jb-list-primary-card';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbUserPicture from '@/core/ui/components/jb-user-picture/jb-user-picture';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {IBaseEmployer} from '@users/_lib/models/employer-profile.interface';

const AllPartnersList = ({
	data,
	t
}: {
	data: IBaseEmployer[];
	t: ITranslateFunction;
}): React.ReactNode => {
	return (
		<Grid gutter="sm">
			{data?.map(({_id, city, companyLogo, country, companyName}) => {
				return (
					<GridCol key={_id} span={{lg: 6}}>
						<JbListPrimaryCard schema={{shadow: 'xs'}}>
							<Group wrap="nowrap">
								<Card
									p="0"
									w="80px"
									miw="80px"
									h="80px"
									shadow="none"
									radius="sm"
								>
									<JbUserPicture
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
						</JbListPrimaryCard>
					</GridCol>
				);
			})}
		</Grid>
	);
};

export default AllPartnersList;
