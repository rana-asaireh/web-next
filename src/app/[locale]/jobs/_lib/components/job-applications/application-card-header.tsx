'use client';

import React from 'react';
import {getApplicationCheckboxSchema} from '@jobs/_lib/utils/application-card';
import {getApplicationActionsCardSchema} from '@jobs/_lib/utils/application-actions-card-schema';
import {IApplicationActionsCardSchema} from '@jobs/_lib/models/job-applications';
import {Group, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {getStageName} from '../../utils/applications';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {
	KbInputsRenderer,
	KbListPrimaryCardActionButtons
} from '@bloovo/web-core/ui';

const ApplicationCardHeader = ({
	candidateId,
	cvId,
	applicationId,
	currentStage,
	videoProfileId,
	deletedJobseeker,
	jobPostId,
	isPasswordUpdated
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
		deletedJobseeker,
		jobPostId,
		isPasswordUpdated
	});

	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<>
			<KbInputsRenderer inputSchema={applicationsCheckboxSchema} />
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
				<KbListPrimaryCardActionButtons
					actionsCardSchema={applicationActionsCardSchema}
					isAllowedUserTypeToPerformAction={
						isAllowedUserTypeToPerformAction
					}
				/>
			</Group>
		</>
	);
};

export default ApplicationCardHeader;
