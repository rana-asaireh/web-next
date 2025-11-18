'use client';

import {use} from 'react';
import {Stack} from '@mantine/core';
import InterviewSettingsCustomizingFieldsForm from '@settings/_lib/components/interview-settings-customizing-fields/interview-settings-customizing-fields-form';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES} from '@settings/_lib/constants/routes.constants';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {INTERVIEW_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {formatInputBuilderItemFormDefaultValue} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import InputBuilderFormLoading from '@settings/_lib/components/input-builder/input-builder-form-loading';

const InterviewSettingsCustomizingFieldsUpdatePage = ({
	params
}: {
	params: Promise<{id: string}>;
}): React.ReactNode => {
	const {id} = use(params);
	const t = useTranslations('interview_customizing_fields');

	// Fetch extra field data
	const {data: customiziedFieldData} = useKbFetch<IInputBuilderData>({
		url: INTERVIEW_EXTRA_FIELDS_API_LINKS.GET_BY_ID(id)
	});

	if (!customiziedFieldData) {
		return <InputBuilderFormLoading />;
	}

	const formattedData = formatInputBuilderItemFormDefaultValue({
		inputBuilderItem: customiziedFieldData
	});

	return (
		<Stack>
			<KbBackWithTitle
				title={t('update_interview_extra_field')}
				withBack={true}
				route={
					INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_ROUTES.LIST_INTERVIEW_EXTRA_FIELDS
				}
				withLocale
			/>

			<InterviewSettingsCustomizingFieldsForm
				customiziedFieldData={formattedData}
			/>
		</Stack>
	);
};

export default InterviewSettingsCustomizingFieldsUpdatePage;
