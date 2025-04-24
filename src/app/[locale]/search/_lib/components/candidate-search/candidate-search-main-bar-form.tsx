'use client';

import React, {useEffect} from 'react';
import {Flex, Box, Card} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider, useForm, FieldValues} from 'react-hook-form';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import {IconSearch, IconSparkles} from '@tabler/icons-react';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import classes from './styles/candidate-search.module.css';
import {IconSizeValues} from '@core/ui/theme/constants';
import useCandidateSearchButton from '@search/_lib/components/candidate-search/hooks/use-candidate-search-main-bar-form';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import CandidateSearchTooltip from './candidate-search-tooltip';

const CandidateSearchMainBarForm = (): React.ReactElement => {
	const t = useTranslations('candidate');
	const candidateSearchButtonSchema: IJbButton = {
		label: t('search'),
		fullWidth: true,
		type: 'submit',
		size: 'xl',
		disabled: true,
		rightSection: (
			<Box ms="xs">
				<IconSparkles size={IconSizeValues.lg} stroke={1} />
			</Box>
		)
	};
	const candidateSearchMainInput: InputSchema = {
		inputType: INPUT_TYPE.TEXT,
		size: 'xl',
		name: 'search',
		placeholder: t('What_are_you_looking_for'),
		leftSection: <IconSearch stroke={2} size={IconSizeValues.lg} />,
		rightSection: <CandidateSearchTooltip />
	};
	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({inputSchema: [candidateSearchMainInput]})
		)
	});

	const {
		candidateSearchButton,
		handleButtonDisabledStatus,
		handleCandidateSearchSubmit
	} = useCandidateSearchButton({candidateSearchButtonSchema});
	const inputValue = methods.watch(candidateSearchMainInput.name);

	useEffect(() => {
		methods?.setValue('search', inputValue?.trimStart());
		handleButtonDisabledStatus(inputValue);
	}, [inputValue, handleButtonDisabledStatus]);

	const onSubmit = (data: FieldValues) => {
		handleCandidateSearchSubmit(data.search);
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)} className="w-100">
				<Card
					radius="md"
					p="lg"
					mx={{base: 'sm'}}
					my="xl"
					className={classes.candidateSearchBg}
				>
					<Flex
						justify="space-between"
						wrap={{base: 'wrap', xs: 'nowrap'}}
						gap="md"
					>
						<Box w="100%">
							<JbInputsRenderer
								key={candidateSearchMainInput.name}
								inputSchema={candidateSearchMainInput}
							/>
						</Box>
						<Box w={{base: '100%', xs: 'auto'}}>
							<JbButton schema={candidateSearchButton} />
						</Box>
					</Flex>
				</Card>
			</form>
		</FormProvider>
	);
};

export default CandidateSearchMainBarForm;
