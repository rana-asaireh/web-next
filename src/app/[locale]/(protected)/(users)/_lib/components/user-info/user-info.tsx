'use client';

import React, {ReactNode} from 'react';
import {useLocale} from 'next-intl';
import {Text, Stack, Box, Flex} from '@mantine/core';
import {formatDate, getFieldTranslation, getUserFullAddress} from '@bloovo/web-core/utils';
import CandidateTag from '@users/_lib/components/candidate-item-card/candidate-tag/candidate-tag';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IBaseCandidateInfo} from '@users/_lib/models/user.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {getCurrentExperience} from '@users/_lib/utils/user.formatter';

const UserInfo = ({candidate, t}: {candidate?: IBaseCandidateInfo; t: ITranslateFunction}): ReactNode => {
	const locale = useLocale();
	const {
		jssi,
		full_name: fullName,
		current_city_of_residence: currentCityOfResidence,
		current_country_of_residence: currentCountryOfResidence,
		last_login_date: lastLoginDate,
		work_experiences: workExperiences,
		internal_database_fields: internalDatabaseFields,
		is_internal: isInternal,
		uploaded_by: uploadedBy,
		completed
	} = candidate || {};
	const city = getFieldTranslation({
		field: currentCityOfResidence,
		locale,
		translationKey: 'job_seeker'
	});
	const country = getFieldTranslation({
		field: currentCountryOfResidence,
		locale,
		translationKey: 'job_seeker'
	});
	const location = getUserFullAddress({t, city, country});
	const currentExperience = getCurrentExperience({
		workExperiences,
		latestPosition: internalDatabaseFields?.additional_info?.latest_position
	});

	return (
		<Stack gap="sm">
			<Box>
				<Text c="gray.9">{fullName}</Text>
				<Text c={LAYOUT_COLORS.BLACK}>
					{`${t('reference_id')}: `}
					<Text component="span">#{jssi}</Text>
				</Text>
			</Box>
			<Box>
				{[currentExperience?.job, currentExperience?.company, location].map((value, index) => (
					<Text c={LAYOUT_COLORS.SUB_HEADING} key={`${index}-${value}`}>
						{value}
					</Text>
				))}
			</Box>
			<Stack gap="sm">
				{lastLoginDate && (
					<Flex align="center" py="xs" px="sm" gap="xs" bd="1px solid success" bdrs="xl" w="fit-content">
						<Text size="sm" c={LAYOUT_COLORS.HEADING}>
							{t('last_seen')}
						</Text>
						<Text size="sm" component="span" c="gray.9">
							{formatDate({locale, dateString: lastLoginDate})}
						</Text>
					</Flex>
				)}
				<CandidateTag completed={completed} uploadedBy={uploadedBy} isInternal={isInternal} t={t} />
			</Stack>
		</Stack>
	);
};

export default UserInfo;
