import {ReactNode} from 'react';
import SubmitJobFormCard from '../submit-job-form-card/submit-job-form-card';
import {useTranslations} from 'next-intl';
import {Box, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getBenefitsSchema} from '@jobs/_lib/schemas/job-submit-schema/job-submit-schema';
import {KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {useBenefitOptions} from '@jobs/_lib/components/submit-job/hooks/use-benefit-options';

const SubmitJobBenefits = (): ReactNode => {
	const t = useTranslations('jobs');
	const {options, error} = useBenefitOptions();
	const benefitsSchema = getBenefitsSchema({t, options});

	return (
		<>
			<SubmitJobFormCard
				submitJobFormCardClassName="radius-0"
				schema={benefitsSchema}
			></SubmitJobFormCard>

			{error && (
				<Box mt="lg">
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>
							{error?.message}
						</Text>
					</KbBlockquoteMessage>
				</Box>
			)}
		</>
	);
};

export default SubmitJobBenefits;
