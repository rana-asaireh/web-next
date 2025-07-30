import {Box, Card, Divider, Stack} from '@mantine/core';
import RatingForm from './rating-form';
import RateItemDetails from './rate-item-details';
import RateItemProgressDetails from './rate-item-progress-details';
import RatingAverageDetails from './rating-average-details';
import {useRatings} from './hooks/use-rating';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {TranslationDetails} from '@bloovo/web-core/ui';

const Ratings = (): React.ReactNode => {
	const locale = useLocale().toUpperCase() as LanguagesAbbreviations;
	const {ratings} = useRatings();
	const {isJobseekerDeleted} = useInternalStages();
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const ratingsList = ratings?.ratings;
	const ratingsListLength = ratingsList?.length;

	return (
		<Card shadow="sm" radius="sm" px={0}>
			<Stack>
				<RatingAverageDetails />
				<RateItemProgressDetails />
				{!!ratingsListLength && <Divider mt="md" mb="sm" />}
				<Stack px="md">
					{ratingsList?.map((rating, index) => {
						const createdBy = rating?.createdBy || {};
						const {fullName} = createdBy || {};

						return (
							<Box key={index}>
								<RateItemDetails
									key={index}
									fullName={fullName}
									companyName={getFieldTranslation({
										locale,
										field: createdBy,
										translationKey:
											'companyName' as keyof TranslationDetails
									})}
									ratingValue={rating?.rating}
									review={rating?.comment}
								/>
								{index !==
									(ratingsListLength as number) - 1 && (
									<Divider mt="md" />
								)}
							</Box>
						);
					})}
				</Stack>
				{!isJobseekerDeleted &&
					(hasPermission({
						requiredPermissions: [USER_PERMISSIONS.ADD_RATING]
					}) ||
						isAllowedUserTypeToPerformAction({
							userTypes: [USER_TYPE.EMPLOYER]
						})) && (
					<>
						<Divider />
						<RatingForm />
					</>
				)}
			</Stack>
		</Card>
	);
};

export default Ratings;
