import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';

const OfferLetterForm = ({
	offerLetterEditorSchema
}: {
	offerLetterEditorSchema: InputSchema[];
}): React.ReactNode => {
	return (
		<>
			{offerLetterEditorSchema?.map((input) => {
				return (
					<KbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</>
	);
};

export default OfferLetterForm;
