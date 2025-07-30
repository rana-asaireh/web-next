import React from 'react';
import {Box, Title} from '@mantine/core';
import {
	getPreOfferRejectBody,
	getRejectionParamValue
} from '@jobs/_lib/components/hiring-process/pre-offer/utils/pre-offer';
import {useLocale, useTranslations} from 'next-intl';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

const PreOfferRejectModal = ({
	inputSchema,
	checkListSchema,
	checkListValue
}: {
	inputSchema: InputSchema;
	checkListSchema: InputSchema;
	checkListValue: string | string[] | undefined;
}): React.ReactNode => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const t = useTranslations('jobs');
	const value = getRejectionParamValue({checkListValue, t});

	const params = {
		inputSchema: checkListSchema,
		value,
		locale,
		t
	};

	return (
		<>
			<Title fw="bolder" c="black" mt="lg" order={6}>
				{getPreOfferRejectBody({checkListSchema, params})}
			</Title>
			<Box mt="xs">
				<KbInputsRenderer inputSchema={inputSchema}></KbInputsRenderer>
			</Box>
		</>
	);
};

export default PreOfferRejectModal;
