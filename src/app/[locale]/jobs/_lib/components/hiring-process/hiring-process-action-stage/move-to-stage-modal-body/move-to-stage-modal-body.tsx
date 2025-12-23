import {useTranslations} from 'next-intl';
import React from 'react';
import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema, KbInputsRenderer, KbError} from '@bloovo/web-core/ui';

export const MoveToStageModalBody = ({
	nextStage,
	error
}: {
	nextStage?: string;
	error: Error | null;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');

	const notifyCandidate: InputSchema = {
		name: 'notifyCandidate',
		inputType: INPUT_TYPE.SWITCH,
		label: t('notify_candidate'),
		size: 'sm'
	};

	return (
		<Stack mt="lg">
			<Text fw="bold">
				{t('are_you_sure_you_want_to_move_this_candidate_to_stage', {
					stageName: nextStage as string
				})}
			</Text>
			<KbInputsRenderer inputSchema={notifyCandidate}></KbInputsRenderer>
			{error && (
				<KbError>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
				</KbError>
			)}
		</Stack>
	);
};
