'use client';

import {ActionIcon, Flex} from '@mantine/core';
import {IconShare3, IconUserPlus} from '@tabler/icons-react';
import {KbButton} from '@bloovo/web-core/ui';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {useDisclosure} from '@mantine/hooks';
import {useEffect, useState} from 'react';
import {isClient} from '@bloovo/web-core/utils';
import {PUBLIC_JOBS_ROUTES} from '@jobs/_lib/constants/routes.constants';
import PublicJobShareModal from './public-job-share-modal';
import {PublicJobActionsProps} from '@jobs/_lib/models/public-job-search.interface';

const PublicJobActions = ({
	jobId,
	isApplied,
	isGuest,
	showShare,
	labels,
	showRefer,
	onRefer
}: PublicJobActionsProps): React.ReactNode => {
	const [opened, {open, close}] = useDisclosure(false);
	const [shareUrl, setShareUrl] = useState('');

	useEffect(() => {
		if (isClient) {
			setShareUrl(`${window.location.origin}${PUBLIC_JOBS_ROUTES.PUBLIC_JOB_DETAILS(jobId)}`);
		}
	}, [jobId]);

	return (
		<>
			<Flex gap="sm" align="center">
				{showShare && (
					<ActionIcon variant="default" size="md" onClick={open}>
						<IconShare3 size={16} />
					</ActionIcon>
				)}
				<KbLink href={PUBLIC_JOBS_ROUTES.PUBLIC_JOB_DETAILS(jobId)}>
					<KbButton
						schema={{
							label: isApplied ? labels.applied : isGuest ? labels.viewDetails : labels.viewAndApply,
							variant: 'filled',
							disabled: isApplied
						}}
					/>
				</KbLink>
				{showRefer && (
					<KbButton
						schema={{
							label: labels.refer,
							variant: 'outline',
							leftSection: <IconUserPlus size={18} />
						}}
						onClick={(e) => {
							e.preventDefault();
							onRefer?.();
						}}
					/>
				)}
			</Flex>

			<PublicJobShareModal opened={opened} onClose={close} jobId={jobId} url={shareUrl} />
		</>
	);
};

export default PublicJobActions;
