import {Box, Card, Divider, Stack} from '@mantine/core';
import RatingForm from './rating-form';
import RateItemDetails from './rate-item-details';
import RateItemProgressDetails from './rate-item-progress-details';
import RatingAverageDetails from './rating-average-details';
import {useRatings} from './hooks/use-rating';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {formatReviwerRateName} from '@jobs/_lib/utils/hiring-process/hiring-process';

const Ratings = (): React.ReactNode => {
	const {ratings} = useRatings();
	const {isJobseekerDeleted} = useInternalStages();
	const ratingsList = ratings?.ratings;

	return (
		<Card shadow="sm" radius="sm" px={0}>
			<Stack>
				<RatingAverageDetails />
				<RateItemProgressDetails />
				<Divider mt="md" mb="sm" />
				<Stack px="md">
					{ratingsList?.map((rating, index) => {
						const {contactInfo, companyName, fullName} =
							rating?.createdBy || {};
						const ratingEmployerFullName = contactInfo
							? `${contactInfo?.firstNameOfContactPerson} ${contactInfo?.lastNameOfContactPerson}`
							: '';

						return (
							<Box key={index}>
								<RateItemDetails
									key={index}
									reviewerName={formatReviwerRateName({
										ratingEmployerFullName,
										fullName,
										companyName
									})}
									ratingValue={rating?.rating}
									review={rating?.comment}
								/>
								{index != ratingsList?.length - 1 && (
									<Divider mt="md" />
								)}
							</Box>
						);
					})}
				</Stack>
				{!isJobseekerDeleted && (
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
