'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import KbCardFormWrapperWithTitle from '@core-adapter/_lib/components/kb-card-form-wrapper-with-title/kb-card-form-wrapper-with-title';
import {useApplicationStagesFormSelector} from '@jobs/_lib/hooks/application-stages/use-application-stages-form-selector';
import {IApplicationStagesProps} from '@jobs/_lib/models/application-stages.interface';

const ApplicationStagesFormSelector = ({
	schema,
	isDisabled,
	// in some cases we should view the deleted template in the form
	// for example when we are updating the job and there is already applicants_count in the job
	// so we should not reset the stage template and stages clone fields
	shouldResetOnDeletedTemplate = true
}: IApplicationStagesProps): React.ReactElement => {
	const t = useTranslations('jobs');
	const {stageTemplatesSchema, stageCloneSchema, onTemplateChange, onStagesCloneChange} =
		useApplicationStagesFormSelector({
			schema,
			shouldResetOnDeletedTemplate
		});

	return (
		<KbCardFormWrapperWithTitle title={t('application_stages')}>
			<Stack p="md">
				{stageTemplatesSchema && (
					<KbInputsRenderer
						inputSchema={{...stageTemplatesSchema, disabled: isDisabled}}
						onInputChange={onTemplateChange}
					/>
				)}
				<KbInputsRenderer
					inputSchema={{...stageCloneSchema, disabled: isDisabled}}
					onInputChange={onStagesCloneChange}
				/>
			</Stack>
		</KbCardFormWrapperWithTitle>
	);
};

export default ApplicationStagesFormSelector;
