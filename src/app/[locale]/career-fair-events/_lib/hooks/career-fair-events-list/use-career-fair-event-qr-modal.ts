import {useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {ICareerFairEvent, IUseCareerFairEventQrModal} from '@career/_lib/models/career-fair-events.interface';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {isClient} from '@bloovo/web-core/utils';

const useCareerFairEventQrModal = (): IUseCareerFairEventQrModal => {
	const [selectedEvent, setSelectedEvent] = useState<ICareerFairEvent | null>(null);
	const [opened, {open, close}] = useDisclosure(false);

	const openQrModal = (event: ICareerFairEvent) => {
		setSelectedEvent(event);
		open();
	};

	const closeQrModal = () => {
		close();
		setSelectedEvent(null);
	};

	const qrUrl = selectedEvent
		? `${isClient ? window.location.origin : ''}${CAREER_FAIR_EVENTS_ROUTES.REGISTRATION.replace(
				'[id]',
				selectedEvent._id
			)}`
		: '';

	return {
		opened,
		qrUrl,
		openQrModal,
		closeQrModal
	};
};

export default useCareerFairEventQrModal;
