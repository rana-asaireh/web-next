import {useLocale, useTranslations} from 'next-intl';
import {
	getInterviewAddress,
	getInterviewTimeZone
} from '@jobs/_lib/utils/hiring-process/interview';
import {INTERVIEW_TYPE} from '@jobs/_lib/constants/hiring-process';
import {
	IInterviewAddress,
	IInterviewHistoryDoc,
	IInterviewLocation,
	IUseInterviewDetailsResponse
} from '@jobs/_lib/models/hiring-process/interview.interface';
import {GOOGLE_MAP_ADDRESS_API} from '@bloovo/web-core/constants';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {DATE_TIME_FORMAT} from '@bloovo/web-core/utils';

const useInterviewDetails = ({
	interview
}: {
	interview: IInterviewHistoryDoc;
}): IUseInterviewDetailsResponse => {
	const locale = useLocale();
	const t = useTranslations('core');
	const {details, slots} = interview;
	const interviewType = slots[0]?.interviewType;
	const isOnlineInterview = interviewType === INTERVIEW_TYPE.ONLINE;
	const interviewOnlineMeeting = details?.onlineMeeting[0];

	const timeZone = getInterviewTimeZone({
		timeZone: details?.timeZone,
		locale: locale as LanguagesAbbreviations
	});

	const rejectionReason = details?.response?.reason;
	const interviewLocation = details?.interviewLocation;
	const interviewAddress = interviewLocation?.address;
	const mapLocation = (interviewLocation as IInterviewLocation)?.mapLocation;
	const addressLocation =
		(interviewAddress as IInterviewLocation)?.mapLocation ||
		getInterviewAddress({
			address: (interviewLocation as IInterviewLocation)
				?.address as IInterviewAddress,
			locale: locale as LanguagesAbbreviations
		});

	const mapLocationLink = GOOGLE_MAP_ADDRESS_API({
		address: mapLocation as string
	});

	const addressLocationLink = GOOGLE_MAP_ADDRESS_API({
		address: addressLocation as string
	});

	const interviewDate = `${DATE_TIME_FORMAT({date: details.time, locale, isUTC: false, t})} (${timeZone})`;

	return {
		locale,
		interviewType,
		isOnlineInterview,
		timeZone,
		rejectionReason,
		interviewLocation,
		addressLocation,
		addressLocationLink,
		mapLocationLink,
		interviewOnlineMeeting,
		interviewDate
	};
};

export default useInterviewDetails;
