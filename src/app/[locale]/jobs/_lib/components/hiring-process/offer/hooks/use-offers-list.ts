import {Dispatch, SetStateAction, useEffect, useState} from 'react';
import {useParams} from 'next/navigation';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IStage} from '@jobs/_lib/models/stages.interface';
import {IOffer} from '@jobs/_lib/models/hiring-process/offer.interface';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {mutate} from 'swr';
import {HIRING_PROCESS_STATUS} from '@jobs/_lib/constants/hiring-process';
import {IJbStepperTab} from '@/core/ui/components/jb-stepper/models/stepper-tab.interface';

export const useOffersList = ({
	currentStage,
	activeTab
}: {
	currentStage?: IStage;
	activeTab?: IJbStepperTab;
}): {
	offers: IOffer[] | undefined;
	loadingOffers: boolean;
	hasAcceptedOffer: boolean;
	isRegeneratingMode: boolean;
	setOffers: Dispatch<SetStateAction<IOffer[] | undefined>>;
	revalidateOffers: () => void;
	setIsRegeneratingMode: Dispatch<SetStateAction<boolean>>;
} => {
	const [offers, setOffers] = useState<IOffer[] | undefined>(undefined);
	const [offersLoading, setOffersLoading] = useState(false);
	const [isRegeneratingMode, setIsRegeneratingMode] = useState(false);
	const [hasAcceptedOffer, setHasAcceptedOffer] = useState(false);
	const params = useParams();
	const applicationId = params?.['application-id']; // get applicationId from url
	const stageId = activeTab?._id || currentStage?.stage?._id;

	const {data} = useJbFetch<IOffer[]>({
		url: `${HIRING_PROCESS_API_LINKS.OFFERS_LIST}?jobApplication=${applicationId}&stage=${stageId}`,
		shouldHitApi: !!(applicationId && currentStage?.stage?._id)
	});

	useEffect(() => {
		if (data?.length) {
			setOffers(data);
			// Check if there is an accepted offer
			const acceptedOfferExists = checkIfAcceptedOfferExist({
				offers: data
			});
			setHasAcceptedOffer(acceptedOfferExists);
		}
	}, [data]);

	const checkIfAcceptedOfferExist = ({
		offers
	}: {
		offers?: IOffer[];
	}): boolean => {
		return (
			offers?.some(
				(offer) =>
					offer?.status?.name?.toLowerCase() ===
					HIRING_PROCESS_STATUS.ACCEPTED
			) || false
		);
	};

	// refetch Offers
	const revalidateOffers = async () => {
		setOffersLoading(true);
		await mutate(
			`${HIRING_PROCESS_API_LINKS.OFFERS_LIST}?jobApplication=${applicationId}&stage=${currentStage?.stage?._id}`
		);
		setOffersLoading(false);
	};

	return {
		offers,
		loadingOffers: offersLoading,
		hasAcceptedOffer,
		isRegeneratingMode,
		setOffers,
		revalidateOffers,
		setIsRegeneratingMode
	};
};
