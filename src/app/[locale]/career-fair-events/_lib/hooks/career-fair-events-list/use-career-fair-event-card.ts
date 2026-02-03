import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {CareerFairEventCardSchema} from '@career/_lib/utils/career-fair-events-schema';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {ICareerFairEvent, IUseCareerFairEventsCard} from '@career/_lib/models/career-fair-events.interface';
import {useLocale, useTranslations} from 'next-intl';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';

const useCareerFairEventCard = ({careerFairEvent}: {careerFairEvent: ICareerFairEvent}): IUseCareerFairEventsCard => {
	const t = useTranslations('career_fair_events');
	const locale = useLocale();

	const imageSrc = careerFairEvent.image
		? getStreamableFileUrl({
				id: careerFairEvent.image,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: true
			})
		: undefined;

	const careerFairEventCardSchema = CareerFairEventCardSchema({
		t,
		careerFairEvent,
		locale: locale as LanguagesAbbreviations
	});

	const requiredPermissions = {
		add: CAREER_FAIR_EVENTS_PERMISSIONS.canCreateCareerFairEvents().requiredPermissions ?? [],
		edit: CAREER_FAIR_EVENTS_PERMISSIONS.canUpdateCareerFairEvents().requiredPermissions ?? [],
		deleteRestore: CAREER_FAIR_EVENTS_PERMISSIONS.canDeleteCareerFairEvents().requiredPermissions ?? []
	};

	return {
		requiredPermissions,
		imageSrc,
		careerFairEventCardSchema
	};
};

export default useCareerFairEventCard;
