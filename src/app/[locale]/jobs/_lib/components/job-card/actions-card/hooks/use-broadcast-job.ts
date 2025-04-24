import {useState} from 'react';

const useBroadcastJob = (): {
	openedBroadcastModal: boolean;
	setOpenedBroadcastModal: (opened: boolean) => void;
	openedInfoBroadcastModal: boolean;
	setOpenedInfoBroadcastModal: (opened: boolean) => void;
	handleSubmitBroadCastOpenInfoBroadcast: () => void;
} => {
	const [openedInfoBroadcastModal, setOpenedInfoBroadcastModal] =
		useState(false);
	const [openedBroadcastModal, setOpenedBroadcastModal] = useState(false);

	const handleSubmitBroadCastOpenInfoBroadcast = () => {
		setOpenedBroadcastModal(false);
		setOpenedInfoBroadcastModal(true);
	};

	return {
		openedInfoBroadcastModal,
		setOpenedInfoBroadcastModal,
		openedBroadcastModal,
		setOpenedBroadcastModal,
		handleSubmitBroadCastOpenInfoBroadcast
	};
};

export default useBroadcastJob;
