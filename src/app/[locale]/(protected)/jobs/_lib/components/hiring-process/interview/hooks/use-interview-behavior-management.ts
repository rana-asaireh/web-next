import {useState} from 'react';

export const useInterviewBehaviorManagement = (): {
	showHistoryList: boolean;
	rescheduleMode: boolean;
	handleShowHistory: () => void;
	handleCancel: () => void;
	handleInterviewRescheduleRequest: () => void;
	setRescheduleMode: React.Dispatch<React.SetStateAction<boolean>>;
} => {
	const [showHistoryList, setShowHistoryList] = useState(false);
	const [rescheduleMode, setRescheduleMode] = useState(false);

	const handleShowHistory = (): void => {
		setShowHistoryList(true);
		setRescheduleMode(false);
	};

	const handleCancel = (): void => {
		setShowHistoryList(false);
		setRescheduleMode(false);
	};

	const handleInterviewRescheduleRequest = (): void => {
		setRescheduleMode(true);
		setShowHistoryList(false);
	};

	return {
		showHistoryList,
		rescheduleMode,
		handleShowHistory,
		handleCancel,
		handleInterviewRescheduleRequest,
		setRescheduleMode
	};
};
