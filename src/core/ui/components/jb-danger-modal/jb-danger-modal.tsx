import React from 'react';
import {Stack} from '@mantine/core';
import {IJbDangerModal} from '@core/ui/components/jb-danger-modal/models/jb-danger-modal.interface';
import JbPulse from '@core/ui/components/jb-pulse/jb-pulse';
import JbDangerContent from '@core/ui/components/jb-danger-modal/jb-danger-content';

const JbDangerModal: React.FC<IJbDangerModal> = (
	dangerModal
): React.ReactNode => {
	return (
		<Stack align="center" justify="center" gap="xs" p="lg" pb={0}>
			<JbPulse />
			<JbDangerContent {...dangerModal} />
		</Stack>
	);
};

export default JbDangerModal;
