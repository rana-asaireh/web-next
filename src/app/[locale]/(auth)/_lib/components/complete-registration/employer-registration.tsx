import {FieldValues, FormProvider} from 'react-hook-form';
import {Grid, Skeleton} from '@mantine/core';
import {ReactNode, useEffect} from 'react';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {useLocale} from 'next-intl';
import {UserType} from '@users/_lib/models/user.type';
import {LOOKUP_TYPES} from '@bloovo/web-core/inputs';
import {
	InputSchema,
	IKbButton,
	KbInputsRenderer,
	KbButton
} from '@bloovo/web-core/ui';
import {formatFormDefaultValues} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const EmployerRegistration = ({
	inputsSchema,
	submitButtonSchema,
	backButtonSchema,
	activeStep,
	userData,
	shouldShowBackButton,
	showRegistrationForm,
	nextButtonClicked,
	backButtonClicked,
	onFileUploadStart,
	onFileUploadEnd
}: {
	inputsSchema: InputSchema[];
	submitButtonSchema: IKbButton;
	backButtonSchema: IKbButton;
	shouldShowBackButton: boolean;
	activeStep: number;
	userData?: IEmployer;
	showRegistrationForm: boolean;
	nextButtonClicked: ({
		data
	}: {
		data: {
			step: string;
			generalInformation?: FieldValues;
			contactInformation?: FieldValues;
			visualInformation?: FieldValues;
		};
	}) => void;
	backButtonClicked: () => void;
	onFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
}): ReactNode => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;

	const methods = useZodForm({
		inputSchema: inputsSchema
	});

	useEffect(() => {
		if (userData) {
			const parsedFormData = formatFormDefaultValues({
				inputSchemas: inputsSchema,
				formData: userData,
				locale,
				lookupType: LOOKUP_TYPES.EMPLOYER as UserType
			});

			methods.reset(parsedFormData);
		}
	}, [userData]);

	const steps = [
		'generalInformation',
		'contactInformation',
		'visualInformation'
	];
	const onSubmit = (fieldData: FieldValues): void => {
		nextButtonClicked({
			data: {
				step: `${activeStep + 1}`,
				[steps[activeStep]]: {...fieldData}
			}
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Grid pt="xl" gutter="lg">
					{inputsSchema.map((schema) => {
						return (
							<Grid.Col
								span={schema.columnsSpan}
								key={schema.name}
							>
								{!showRegistrationForm && (
									<>
										<Skeleton
											width={150}
											height={20}
											mb="xs"
										></Skeleton>
										<Skeleton
											height={40}
											width={400}
										></Skeleton>
									</>
								)}
								{showRegistrationForm && (
									<KbInputsRenderer
										inputSchema={{
											...schema,
											multiple: false
										}}
										onFileUploadStart={onFileUploadStart}
										onFileUploadEnd={onFileUploadEnd}
									></KbInputsRenderer>
								)}
							</Grid.Col>
						);
					})}
				</Grid>
				<Grid justify="center" align="center" pt="xl">
					{shouldShowBackButton && (
						<Grid.Col span={2}>
							<KbButton
								schema={backButtonSchema}
								onClick={backButtonClicked}
							></KbButton>
						</Grid.Col>
					)}
					<Grid.Col span={2}>
						<KbButton schema={submitButtonSchema}></KbButton>
					</Grid.Col>
				</Grid>
			</form>
		</FormProvider>
	);
};

export default EmployerRegistration;
