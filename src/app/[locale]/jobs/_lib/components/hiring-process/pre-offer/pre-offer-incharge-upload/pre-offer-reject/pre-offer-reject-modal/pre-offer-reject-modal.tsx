import React from 'react';
import {Box, Title} from '@mantine/core';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {
	getPreOfferRejectBody,
	getRejectionParamValue
} from '@jobs/_lib/components/hiring-process/pre-offer/utils/pre-offer';
import {useLocale, useTranslations} from 'next-intl';
import {LANGUAGES} from '@core/models/core.type';

const PreOfferRejectModal = ({
	inputSchema,
	checkListSchema,
	checkListValue
}: {
	inputSchema: InputSchema;
	checkListSchema: InputSchema;
	checkListValue: string | string[] | undefined;
}): React.ReactNode => {
	const locale = useLocale().toUpperCase() as LANGUAGES;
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
				<JbInputsRenderer inputSchema={inputSchema}></JbInputsRenderer>
			</Box>
		</>
	);
};

export default PreOfferRejectModal;
