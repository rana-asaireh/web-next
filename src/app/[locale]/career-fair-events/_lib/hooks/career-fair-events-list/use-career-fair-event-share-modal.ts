import {useMemo, useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {ICareerFairEvent, IUseCareerFairEventShareModal} from '@career/_lib/models/career-fair-events.interface';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {isClient} from '@bloovo/web-core/utils';

const useCareerFairEventShareModal = (): IUseCareerFairEventShareModal => {
	const [selectedEvent, setSelectedEvent] = useState<ICareerFairEvent | null>(null);
	const [opened, {open, close}] = useDisclosure(false);

	const openShareModal = (event: ICareerFairEvent) => {
		setSelectedEvent(event);
		open();
	};

	const closeShareModal = () => {
		close();
		setSelectedEvent(null);
	};

	const shareUrl = useMemo(() => {
		if (!selectedEvent) {
			return '';
		}

		const origin = isClient ? window.location.origin : '';
		const localizedRoute = CAREER_FAIR_EVENTS_ROUTES.REGISTRATION.replace('[id]', selectedEvent._id);

		return `${origin}${localizedRoute}`;
	}, [selectedEvent]);

	return {
		opened,
		shareUrl,
		openShareModal,
		closeShareModal
	};
};

export default useCareerFairEventShareModal;
