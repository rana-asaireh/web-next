'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';

/**
 * SalaryScaleUnitsHeaderActions component renders the header actions for the salary scale units list.
 * Includes status filter dropdown, create button, and edit structure button.
 *
 * @param {ISalaryScaleUnitsHeaderActionsProps} props - Component props.
 * @returns {React.ReactElement} The rendered header actions component.
 */
export const SalaryScaleUnitsHeaderActions = (): React.ReactElement => {
	return (
		<Flex gap="sm" w="100%" direction={{base: 'column', xs: 'row'}} wrap="wrap">
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch revalidateApiKey={SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS} name="status" />
			</Box>
			<KbBack route={OFFER_SETTINGS_ROUTES.SALARY_SCALE_STRUCTURE} withLocale={true} />
		</Flex>
	);
};

export default SalaryScaleUnitsHeaderActions;
