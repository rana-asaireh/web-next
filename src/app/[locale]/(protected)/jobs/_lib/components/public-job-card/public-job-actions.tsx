'use client';

import {ActionIcon, Box, Flex} from '@mantine/core';
import {IconShare3} from '@tabler/icons-react';
import {KbButton} from '@bloovo/web-core/ui';
import {useDisclosure} from '@mantine/hooks';
import {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import {isClient} from '@bloovo/web-core/utils';
import {PUBLIC_JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {IPublicJobActionsProps} from '@jobs/_lib/models/public-job-search.interface';
import {stopEventDefaultPropagation} from '@core-adapter/_lib/utils/html-renderer';
import PublicJobShareModal from './public-job-share-modal';

const PublicJobActions = ({jobId, isApplied, isGuest, showShare, labels}: IPublicJobActionsProps): React.ReactNode => {
	const [opened, {open, close}] = useDisclosure(false);
	const [shareUrl, setShareUrl] = useState('');
	const router = useRouter();

	useEffect(() => {
		if (isClient) {
			setShareUrl(PUBLIC_JOBS_ROUTES.PUBLIC_JOB_DETAILS(jobId));
		}
	}, [jobId]);

	return (
		<>
			<Flex gap="sm" align="center" onClick={stopEventDefaultPropagation}>
				{showShare && (
					<ActionIcon
						variant="default"
						size="md"
						onClick={(e) => {
							stopEventDefaultPropagation(e);
							open();
						}}
					>
						<IconShare3 size={16} />
					</ActionIcon>
				)}
				<KbButton
					schema={{
						label: isApplied ? labels.applied : isGuest ? labels.viewDetails : labels.viewAndApply,
						variant: 'filled',
						disabled: isApplied
					}}
					onClick={() => router.push(PUBLIC_JOBS_ROUTES.PUBLIC_JOB_DETAILS(jobId))}
				/>
			</Flex>

			<Box onClick={stopEventDefaultPropagation}>
				<PublicJobShareModal opened={opened} onClose={close} jobId={jobId} url={shareUrl} />
			</Box>
		</>
	);
};

export default PublicJobActions;
