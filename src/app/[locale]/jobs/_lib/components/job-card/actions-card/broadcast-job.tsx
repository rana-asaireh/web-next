'use client';

import React from 'react';
import {IconBroadcast} from '@tabler/icons-react';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import BroadcastAvatarContainer from '@jobs/_lib/components/job-card/broadcast/broadcast-avatar-container';
import BroadcastForm from '@jobs/_lib/components/job-card/broadcast/broadcast-form';
import useBroadcastJob from '@jobs/_lib/components/job-card/actions-card/hooks/use-broadcast-job';
import BroadcastJobFooter from '@jobs/_lib/components/job-card/broadcast/broadcast-job-footer';
import InfoBroadcast from '@jobs/_lib/components/job-card/info-broadcast/info-broadcast';
import {
	IKbButton,
	IKbModalSchema,
	KbButton,
	KbModal,
	MODAL_SIZE,
	Size,
	MODAL_TYPE,
	TypeModal
} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const BroadcastJob = (): React.ReactNode => {
	const {
		openedBroadcastModal,
		setOpenedBroadcastModal,
		handleSubmitBroadCastOpenInfoBroadcast,
		openedInfoBroadcastModal,
		setOpenedInfoBroadcastModal
	} = useBroadcastJob();

	const t = useTranslations('jobs');

	const actionButtonProps: IKbButton = {
		leftSection: <IconBroadcast size={18} />,
		variant: 'gradient',
		label: t('broadcast_this_job')
	};

	const modalSchema: IKbModalSchema = {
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
			<KbButton
				schema={{...actionButtonProps}}
				onClick={() => setOpenedBroadcastModal(true)}
			></KbButton>
			<KbModal
				modalSchema={modalSchema}
				opened={openedBroadcastModal}
				setOpened={setOpenedBroadcastModal}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<Stack>
					<BroadcastForm />
					<BroadcastAvatarContainer />
				</Stack>
			</KbModal>
			<KbModal
				modalSchema={{
					size: MODAL_SIZE.MD as Size,
					type: MODAL_TYPE.INFO as TypeModal
				}}
				opened={openedInfoBroadcastModal}
				setOpened={setOpenedInfoBroadcastModal}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<InfoBroadcast
					onSubmitClick={() => setOpenedInfoBroadcastModal(false)}
				/>
			</KbModal>
		</>
	);
};

export default BroadcastJob;
