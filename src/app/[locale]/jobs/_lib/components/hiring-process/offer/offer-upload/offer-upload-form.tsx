import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';

const OfferUploadForm = ({
	offerUploadSchema
}: {
	offerUploadSchema: InputSchema[];
}): React.ReactNode => {
	return (
		<Stack px={0}>
			{offerUploadSchema?.map((input) => {
				return (
					<KbInputsRenderer key={input.name} inputSchema={input} />
				);
			})}
		</Stack>
	);
};

export default OfferUploadForm;
