import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {useTranslations} from 'next-intl';
import React from 'react';
import {Stack, Text} from '@mantine/core';
import JbError from '@/core/ui/components/jb-error/jb-error';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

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
					stageName: nextStage
				})}
			</Text>
			<JbInputsRenderer inputSchema={notifyCandidate}></JbInputsRenderer>
			{error && (
				<JbError>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
				</JbError>
			)}
		</Stack>
	);
};
