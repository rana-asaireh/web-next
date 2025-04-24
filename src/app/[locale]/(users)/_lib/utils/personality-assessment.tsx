import {IconFileText, IconUserPlus} from '@tabler/icons-react';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {ITranslateFunction} from '@core/models/translation.interface';
import React from 'react';
import {IconSizeValues} from '@core/ui/theme/constants';

export const getInviteButtonSchema = ({
	isCandidateInvited,
	t
}: {
	isCandidateInvited: boolean;
	t: ITranslateFunction;
}): IJbButton => {
	const buttonLabel = isCandidateInvited ? 're_invite_now' : 'invite_now';
	const buttonVariant = isCandidateInvited ? 'default' : 'filled';

	return {
		label: t(buttonLabel),
		leftSection: <IconUserPlus size={IconSizeValues.lg} />,
		fullWidth: false,
		variant: buttonVariant
	};
};
export const getDownloadReportButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbButton => {
	return {
		label: t('download_report'),
		leftSection: <IconFileText size={IconSizeValues.lg} />,
		variant: 'default'
	};
};

export const getDescriptionText = ({
	isCandidateInvited
}: {
	isCandidateInvited: boolean;
}): string => {
	return isCandidateInvited
		? 'candidate_has_been_invited_to_take_the_assessment'
		: 'no_data_available';
};
