import React from 'react';
import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import {IUserInfo} from '@users/_lib/models/user.interface';

const UserInfo: React.FC<IUserInfo> = ({
	fullName,
	sequentialId,
	currentCityOfResidence,
	currentCountryOfResidence,
	functionalArea,
	sectorExperience
}) => {
	const t = useTranslations('jobs');

	return (
		<Stack gap="xs">
			{sequentialId && (
				<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{`${t('ref_id')} `}
					<Text
						size="sm"
						c={LAYOUT_COLORS.INFO_HEADING}
						component="span"
					>
						{sequentialId}
					</Text>
				</Text>
			)}
			{fullName && (
				<Text fw="bold" c={LAYOUT_COLORS.HEADING}>
					{fullName}
				</Text>
			)}
			{functionalArea && (
				<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{functionalArea?.translations ||
						functionalArea?.name ||
						'-'}
				</Text>
			)}
			{sectorExperience && (
				<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{sectorExperience?.translations ||
						sectorExperience?.name ||
						'-'}
				</Text>
			)}
			{currentCityOfResidence && (
				<Text size="sm" c={LAYOUT_COLORS.SUB_HEADING}>
					{`${
						currentCityOfResidence?.translations ||
						currentCityOfResidence?.name
					}${t('comma')} ${currentCountryOfResidence?.translations || currentCountryOfResidence?.name}`}
				</Text>
			)}
		</Stack>
	);
};

export default UserInfo;
