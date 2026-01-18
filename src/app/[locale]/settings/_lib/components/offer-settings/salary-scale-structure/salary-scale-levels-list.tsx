'use client';

import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {Box, Grid, Stack, Text, Title} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getLevelNameSchema} from '@settings/_lib/utils/offer-settings/salary-scale/salary-scale-schema';
import {ISalaryScaleLevelsListProps} from '@settings/_lib/models/offer-settings/salary-scale.interface';

/**
 * SalaryScaleLevelsList component renders a dynamic list of salary scale level inputs.
 *
 * @param {ISalaryScaleLevelsListProps} props - Component props.
 * @returns {ReactNode} The rendered levels list component.
 */
const SalaryScaleLevelsList = ({fields}: ISalaryScaleLevelsListProps): ReactNode => {
	const t = useTranslations('salary_scale_structure');

	if (!fields.length) {
		return (
			<Box bg={LAYOUT_COLORS.YELLOW_COLOR} p="md" style={{borderRadius: 'var(--mantine-radius-md)'}}>
				<Text c="white" fw={400} fz="sm">
					{t('one_level_is_required_at_least')}
				</Text>
			</Box>
		);
	}

	return (
		<Stack gap="md">
			<Title order={6} c="dark">
				{t('list_of_levels')}
			</Title>
			<Grid gutter="md">
				{fields.map((field, index) => (
					<Grid.Col key={field.id} span={{base: 12, sm: 6}}>
						<Box bg="gray.0" p="lg" bdrs="lg">
							<KbInputsRenderer inputSchema={getLevelNameSchema({t, index})} />
						</Box>
					</Grid.Col>
				))}
			</Grid>
		</Stack>
	);
};

export default SalaryScaleLevelsList;
