import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

const OfferLetterForm = ({
	offerLetterEditorSchema
}: {
	offerLetterEditorSchema: InputSchema[];
}): React.ReactNode => {
	return (
		<>
			{offerLetterEditorSchema?.map((input) => {
				return (
					<JbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</>
	);
};

export default OfferLetterForm;
