'use client';

import React from 'react';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {getApplicationCheckboxSchema} from '@jobs/_lib/utils/application-card';
import JbListPrimaryCardActionButtons from '@core/ui/components/jb-list-primary-card-action-buttons/jb-list-primary-card-action-buttons';
import {getApplicationActionsCardSchema} from '@jobs/_lib/utils/application-actions-card-schema';
import {IApplicationActionsCardSchema} from '@jobs/_lib/models/job-applications';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {Group, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {getStageName} from '../../utils/applications';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';

const ApplicationCardHeader = ({
	candidateId,
	cvId,
	applicationId,
	currentStage,
	videoProfileId,
	deletedJobseeker
}: IApplicationActionsCardSchema): React.ReactElement => {
	const t = useTranslations('jobs');
	const locale = useLocale().toUpperCase();
	const applicationsCheckboxSchema = getApplicationCheckboxSchema({
		candidateId,
		deletedJobseeker
	});
	const applicationActionsCardSchema = getApplicationActionsCardSchema({
		candidateId,
		cvId,
		applicationId,
		currentStage,
		videoProfileId,
		deletedJobseeker
	});

	return (
		<>
			<JbInputsRenderer inputSchema={applicationsCheckboxSchema} />
			<Group>
				<Group gap="xs">
					<Text c={LAYOUT_COLORS.SUB_HEADING} pe="sm">
						{t('current_stage')}
					</Text>
					<Text c={LAYOUT_COLORS.INFO_HEADING}>
						{getStageName({
							stage: currentStage,
							locale: locale as LanguagesAbbreviations
						})}
					</Text>
				</Group>
				<JbListPrimaryCardActionButtons
					actionsCardSchema={applicationActionsCardSchema}
				/>
			</Group>
		</>
	);
};

export default ApplicationCardHeader;
