'use client';

import React from 'react';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {IconBroadcast} from '@tabler/icons-react';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import BroadcastAvatarContainer from '@jobs/_lib/components/job-card/broadcast/broadcast-avatar-container';
import BroadcastForm from '@jobs/_lib/components/job-card/broadcast/broadcast-form';
import {IJbModalSchema} from '@core/ui/components/jb-modal/models/jb-modal.interface';
import useBroadcastJob from '@jobs/_lib/components/job-card/actions-card/hooks/use-broadcast-job';
import BroadcastJobFooter from '@jobs/_lib/components/job-card/broadcast/broadcast-job-footer';
import {
	MODAL_SIZE,
	MODAL_TYPE,
	TypeModal
} from '@core/ui/components/jb-modal/models/modal.type';
import {Size} from '@core/ui/components/models/input-base.type';
import InfoBroadcast from '@jobs/_lib/components/job-card/info-broadcast/info-broadcast';

const BroadcastJob = (): React.ReactNode => {
	const {
		openedBroadcastModal,
		setOpenedBroadcastModal,
		handleSubmitBroadCastOpenInfoBroadcast,
		openedInfoBroadcastModal,
		setOpenedInfoBroadcastModal
	} = useBroadcastJob();

	const t = useTranslations('jobs');

	const actionButtonProps: IJbButton = {
		leftSection: <IconBroadcast size={18} />,
		variant: 'gradient',
		label: t('broadcast_this_job')
	};

	const modalSchema: IJbModalSchema = {
		title: t('broadcast_my_job'),
		footer: (
			<BroadcastJobFooter
				onCloseModal={() => setOpenedBroadcastModal(false)}
				onSubmitClick={handleSubmitBroadCastOpenInfoBroadcast}
			/>
		)
	};

	return (
		<>
			<JbButton
				schema={{...actionButtonProps}}
				onClick={() => setOpenedBroadcastModal(true)}
			></JbButton>
			<JbModal
				modalSchema={modalSchema}
				opened={openedBroadcastModal}
				setOpened={setOpenedBroadcastModal}
			>
				<Stack>
					<BroadcastForm />
					<BroadcastAvatarContainer />
				</Stack>
			</JbModal>
			<JbModal
				modalSchema={{
					size: MODAL_SIZE.MD as Size,
					type: MODAL_TYPE.INFO as TypeModal
				}}
				opened={openedInfoBroadcastModal}
				setOpened={setOpenedInfoBroadcastModal}
			>
				<InfoBroadcast
					onSubmitClick={() => setOpenedInfoBroadcastModal(false)}
				/>
			</JbModal>
		</>
	);
};

export default BroadcastJob;
