import {IconSizeValues} from '@bloovo/web-core/theme';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';
import {IconFileText, IconUserPlus} from '@tabler/icons-react';
import React from 'react';

export const getInviteButtonSchema = ({
	isCandidateInvited,
	t
}: {
	isCandidateInvited: boolean;
	t: ITranslateFunction;
}): IKbButton => {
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
}): IKbButton => {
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
