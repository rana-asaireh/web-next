import {useState} from 'react';
import {
	IOffer,
	IOfferPayload
} from '@jobs/_lib/models/hiring-process/offer.interface';
import {useParams} from 'next/navigation';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {revalidateProcessLogs} from '@jobs/_lib/utils/hiring-process/offer';
import {revalidateJobApplication} from '@jobs/_lib/utils/hiring-process/hiring-process';
import {revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch} from '@bloovo/web-core/utils';

export const useUploadOffer = (): {
	loading: boolean;
	isSharing: boolean;
	error: Errors | null;
	submitOffer: ({
		offerFile,
		offerLetterId
	}: {
		offerFile: string;
		offerLetterId?: string;
	}) => Promise<IOffer | null>;
	shareOfferWithCandidate: ({offerId}: {offerId: string}) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const [isSharing, setIsSharing] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const params = useParams();
	const applicationId = params?.['application-id']; // get applicationId from url

	const handleSubmitOffer = async ({
		payload
	}: {
		payload: IOfferPayload;
	}): Promise<IOffer> => {
		return await kbFetch(HIRING_PROCESS_API_LINKS.UPLOAD_OFFER, {
			method: 'POST',
			payload
		});
	};

	const shareOfferWithCandidate = async ({
		offerId
	}: {
		offerId: string;
	}): Promise<void> => {
		setIsSharing(true);
		await kbFetch(
			HIRING_PROCESS_API_LINKS.SHARE_OFFER_WITH_CANDIDATE.replace(
				'{offerId}',
				offerId
			),
			{
				method: 'PATCH'
			}
		);
		setIsSharing(false);
	};

	const submitOffer = async ({
		offerFile,
		offerLetterId
	}: {
		offerFile: string;
		offerLetterId?: string;
	}): Promise<IOffer | null> => {
		resetErrors();
		setLoading(true);
		try {
			const data = await handleSubmitOffer({
				payload: {
					offerFile,
					jobApplication: (applicationId as string) || '',
					offerLetter: offerLetterId
				}
			});
			await shareOfferWithCandidate({offerId: data?._id});
			revalidateProcessLogs({applicationId: applicationId as string});
			revalidateJobApplication({applicationId: applicationId as string});
			revalidateByExactMatchApiKeys({
				keysToRevalidate: [
					`${HIRING_PROCESS_API_LINKS.GET_DOCUMENTS}?jobApplication=${applicationId}`
				]
			});
			setLoading(false);

			return data;
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}

		return null;
	};

	return {
		loading,
		isSharing,
		error,
		submitOffer,
		shareOfferWithCandidate
	};
};
