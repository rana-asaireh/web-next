import useJbFetch from '@/core/hooks/use-jb-fetch';
import {LOOKUP_LINKS} from '@/core/ui/components/jb-inputs/jb-lookup/constants/api';
import {ReactNode, useEffect, useState} from 'react';
import {PaginatedResponse} from '@/core/models/api-response.interface';
import {IJbOption} from '@/core/ui/components/models/input-base.interface';
import SubmitJobFormCard from '../submit-job-form-card/submit-job-form-card';
import {useLocale, useTranslations} from 'next-intl';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {Box, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {LANGUAGES} from '@/core/models/core.type';
import {getBenefitsSchema} from '@jobs/_lib/schemas/job-submit-schema/job-submit-schema';

const SubmitJobBenefits = (): ReactNode => {
	const t = useTranslations('jobs');
	const {data, error} = useJbFetch<{docs: PaginatedResponse[]}>({
		url: `${LOOKUP_LINKS.BENEFITS}?type=Employer&limit=1000`
	});
	const [options, setOptions] = useState<IJbOption[]>([]);
	const benefitsSchema = getBenefitsSchema({t, options});
	const lang = useLocale().toUpperCase() as LANGUAGES;

	useEffect(() => {
		if (data?.docs?.length) {
			const options = data.docs.map(({_id, translations, name}) => ({
				id: _id,
				label: translations?.[lang]?.Employer || name,
				value: _id
			}));
			setOptions(options);
		}
	}, [data, lang]);

	return (
		<>
			<SubmitJobFormCard
				submitJobFormCardClassName="radius-0"
				schema={benefitsSchema}
			></SubmitJobFormCard>

			{error && (
				<Box mt="lg">
					<JbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>
							{error?.message}
						</Text>
					</JbBlockquoteMessage>
				</Box>
			)}
		</>
	);
};

export default SubmitJobBenefits;
