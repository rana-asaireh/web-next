import {GOOGLE_EMBED_URL} from '@/core/constants/general';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {useState, useEffect} from 'react';

const googleMapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

const useJbMap = ({
	address,
	zoom = 10,
	t
}: {
	address?: string;
	zoom?: number;
	t: ITranslateFunction;
}): {
	mapUrl: string | null;
	error: string | null;
} => {
	const [mapUrl, setMapUrl] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (!googleMapsKey) {
			setError(t('google_maps_api_key_missing'));

			return;
		}

		if (address) {
			generateMapUrlWithAddress({address, zoom});
		} else {
			generateMapUrlWithGeolocation({zoom});
		}
	}, [address, zoom]);

	// Generate map URL using address
	const generateMapUrlWithAddress = async ({
		address,
		zoom
	}: {
		address: string;
		zoom: number;
	}) => {
		try {
			const url = `${GOOGLE_EMBED_URL}/place?key=${googleMapsKey}&q=${encodeURIComponent(
				address
			)}&zoom=${zoom}`;
			setMapUrl(url);
			setError(null);
		} catch {
			setError(t('failed_to_generate_map_url'));
			setMapUrl(null);
		}
	};

	// Generate map URL using geolocation
	const generateMapUrlWithGeolocation = ({zoom}: {zoom: number}) => {
		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(
				(position) => {
					const {latitude, longitude} = position.coords;
					const url = `${GOOGLE_EMBED_URL}/view?key=${googleMapsKey}&center=${latitude},${longitude}&zoom=${zoom}`;
					setMapUrl(url);
					setError(null);
				},
				() => {
					setError(t('failed_to_fetch_location'));
					setMapUrl(null);
				}
			);
		} else {
			setError(t('geolocation_not_supported'));
			setMapUrl(null);
		}
	};

	return {mapUrl, error};
};

export default useJbMap;
