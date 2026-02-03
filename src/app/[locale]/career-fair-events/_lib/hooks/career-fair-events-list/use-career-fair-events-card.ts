import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {CareerFairEventsCardSchema} from '@career/_lib/utils/career-fair-events-schema';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {ICareerFairEvents, IUseCareerFairEventsCard} from '@career/_lib/models/career-fair-events.interface';
import {useLocale, useTranslations} from 'next-intl';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';

const useCareerFairEventsCard = ({
	careerFairEvents
}: {
	careerFairEvents: ICareerFairEvents;
}): IUseCareerFairEventsCard => {
	const t = useTranslations('career_fair_events');
	const locale = useLocale();

	const imageSrc = careerFairEvents.image
		? getStreamableFileUrl({
				id: careerFairEvents.image,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: true
			})
		: undefined;

	const careerFairEventsCardSchema = CareerFairEventsCardSchema({
		t,
		careerFairEvents,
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
		careerFairEventsCardSchema
	};
};

export default useCareerFairEventsCard;
