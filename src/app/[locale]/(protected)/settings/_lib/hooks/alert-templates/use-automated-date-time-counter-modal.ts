'use client';

import {useEffect, useState} from 'react';
import {
	IUseDateTimeCounterModal,
	IUseDateTimeCounterModalProps
} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useAutomatedDateTimeCounterModal = ({
	initialDays = 0,
	initialHours = 0,
	onSubmit,
	onClose
}: IUseDateTimeCounterModalProps): IUseDateTimeCounterModal => {
	const [days, setDays] = useState(initialDays);
	const [hours, setHours] = useState(initialHours);

	useEffect(() => {
		setDays(initialDays);
		setHours(initialHours);
	}, [initialDays, initialHours]);

	const handleSubmit = (): void => {
		onSubmit({days, hours});
		onClose();
	};

	const handleClose = (): void => {
		setDays(initialDays);
		setHours(initialHours);
		onClose();
	};

	const incrementDays = (): void => {
		setDays((prev) => prev + 1);
	};

	const decrementDays = (): void => {
		setDays((prev) => Math.max(0, prev - 1));
	};

	const incrementHours = (): void => {
		setHours((prev) => Math.min(23, prev + 1));
	};

	const decrementHours = (): void => {
		setHours((prev) => Math.max(0, prev - 1));
	};

	return {
		days,
		hours,
		handleSubmit,
		handleClose,
		incrementDays,
		decrementDays,
		incrementHours,
		decrementHours
	};
};
