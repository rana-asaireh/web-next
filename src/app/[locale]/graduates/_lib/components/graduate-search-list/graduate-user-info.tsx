'use client';

import React, {ReactNode} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Text, Stack, Box, Flex} from '@mantine/core';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import CandidateTag from '@search/_lib/components/candidate-tag/candidate-tag';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';
import {formatLocation} from '@graduates/_lib/utils/graduate-search-list';

const GraduateUserInfo = ({candidate}: {candidate?: IGraduateCandidate}): ReactNode => {
	const t = useTranslations('graduate_search');
	const locale = useLocale();
	const {
		jssi,
		full_name: fullName,
		current_city_of_residence: currentCityOfResidence,
		current_country_of_residence: currentCountryOfResidence,
		job_by_title,
		company,
		last_login_date: lastLoginDate
	} = candidate || {};
	const city = getFieldTranslation({
		field: currentCityOfResidence,
		locale,
		translationKey: 'job_post'
	});
	const country = getFieldTranslation({
		field: currentCountryOfResidence,
		locale,
		translationKey: 'job_post'
	});
	const location = formatLocation({t, city, country});

	return (
		<Stack gap={0}>
			<Box mb="sm">
				<Text size="sm" fw="bold" c={LAYOUT_COLORS.SUB_HEADING}>
					{fullName}
				</Text>
				<Text size="xs" c={LAYOUT_COLORS.HEADING}>
					{`${t('reference_id')}: `}
					<Text size="xs" component="span">
						#{jssi}
					</Text>
				</Text>
			</Box>
			<Box mb="sm">
				{[job_by_title, company, location].map((value, index) => (
					<Text size="xs" c={LAYOUT_COLORS.HEADING} key={`${index}-${value}`}>
						{value}
					</Text>
				))}
			</Box>
			<Stack gap="xs">
				{lastLoginDate && (
					<Flex
						align="center"
						py="xs"
						px="sm"
						gap="xs"
						c={LAYOUT_COLORS.HEADING}
						bd="1px solid success"
						bdrs="xl"
						w="fit-content"
					>
						<Text size="xs">{t('last_seen')}</Text>
						<Text size="xs" component="span">
							{formatDate({locale, dateString: lastLoginDate})}
						</Text>
					</Flex>
				)}
				<CandidateTag candidate={candidate} />
			</Stack>
		</Stack>
	);
};

export default GraduateUserInfo;
