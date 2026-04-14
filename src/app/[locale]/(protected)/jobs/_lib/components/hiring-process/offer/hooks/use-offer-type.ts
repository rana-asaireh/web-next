import {useState} from 'react';
import {OfferType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';

const useOfferType = (): {
	offerType: {offerType: OfferType};
	handleOfferTypeChange: (type: OfferType) => void;
} => {
	const [offerType, setOfferType] = useState<{offerType: OfferType}>({
		offerType: 'file'
	});

	const handleOfferTypeChange = (type: OfferType) => {
		setOfferType({offerType: type});
	};

	return {
		offerType,
		handleOfferTypeChange
	};
};

export default useOfferType;
