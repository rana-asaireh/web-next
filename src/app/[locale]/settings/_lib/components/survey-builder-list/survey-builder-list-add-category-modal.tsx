'use client';

import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {FormProvider} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {useSurveyBuilderListAddCategoryModalForm} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-add-category-modal-form';
import {ISurveyBuilderListAddCategoryModalProps} from '@settings/_lib/models/survey-builder-list.interface';
import {SurveyBuilderListAddCategoryModalLoading} from './survey-builder-list-add-category-modal-loading';

export const SurveyBuilderListAddCategoryModal = ({
	opened,
	onClose,
	onAddCategory
}: ISurveyBuilderListAddCategoryModalProps): React.ReactElement => {
	const {
		methods,
		inputSchemas,
		isSubmitting,
		isLoadingLanguages,
		modalSchema,
		onSubmit
	} = useSurveyBuilderListAddCategoryModalForm({onClose, onAddCategory});

	return (
		<KbModal
			allowedUserTypes={[]}
			modalSchema={modalSchema}
			onSubmitClick={methods.handleSubmit(onSubmit)}
			isModalFooterDisabled={isSubmitting || isLoadingLanguages}
			onCloseModal={onClose}
			setOpened={onClose}
			opened={opened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit)}>
					{isLoadingLanguages ? (
						<SurveyBuilderListAddCategoryModalLoading />
					) : (
						<Stack>
							{inputSchemas.map((schema) => (
								<KbInputsRenderer
									key={schema.name}
									inputSchema={schema}
								/>
							))}
						</Stack>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};
